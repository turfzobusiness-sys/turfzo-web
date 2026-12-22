/**
 * Centralized error handling for Turfzo website.
 *
 * Three-layer architecture:
 *   1. AppError — classified error with user-safe message
 *   2. classifyError() — maps raw errors to AppError
 *   3. getErrorMessage() — extracts safe user-facing string from any error
 *
 * RULE: Users see outcomes. Engineers see details.
 */

// =============================================================================
// AppError — the only error type that should reach UI
// =============================================================================

export type ErrorSeverity = "info" | "warning" | "critical";

export class ConvexTransportError extends Error {
  convexCode?: string;

  constructor(message: string, convexCode?: string) {
    super(message);
    this.name = "ConvexTransportError";
    this.convexCode = convexCode;
  }
}

export class AppError extends Error {
  code: string;
  severity: ErrorSeverity;
  reportable: boolean;

  constructor(
    code: string,
    userMessage: string,
    opts?: { severity?: ErrorSeverity; reportable?: boolean; cause?: unknown },
  ) {
    super(userMessage);
    this.name = "AppError";
    this.code = code;
    this.severity = opts?.severity ?? "warning";
    this.reportable = opts?.reportable ?? false;
    if (opts?.cause !== undefined) {
      this.cause = opts.cause;
    }
  }
}

// =============================================================================
// Firebase Auth error code → user-safe message
// =============================================================================

const FIREBASE_AUTH_MESSAGES: Record<string, string> = {
  // W5: enumeration-resistant — failed sign-in and duplicate sign-up
  // produce the same generic outcome on the sign-in side, and sign-up
  // duplicates are not distinguished either.
  "auth/user-not-found": "Invalid email or password.",
  "auth/wrong-password": "Invalid email or password.",
  "auth/invalid-credential": "Invalid email or password.",
  "auth/email-already-in-use": "Unable to create account. Please try again.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/invalid-email": "Please enter a valid email address.",
  "auth/too-many-requests":
    "Too many attempts. Please try again later.",
  "auth/network-request-failed":
    "Network error. Please check your connection.",
  "auth/popup-closed-by-user": "Sign-in popup was closed. Try again.",
  "auth/popup-blocked":
    "Pop-up was blocked by your browser. Allow pop-ups for this site.",
  "auth/user-disabled": "This account has been disabled. Contact support.",
  "auth/operation-not-allowed":
    "This sign-in method is not enabled. Contact support.",
  "auth/expired-action-code": "This link has expired. Request a new one.",
  "auth/invalid-action-code": "This link is invalid. Request a new one.",
  "auth/missing-android-pkg-name":
    "An Android package name is required.",
  "auth/missing-ios-bundle-id": "An iOS bundle ID is required.",
  "auth/unauthorized-continue-uri":
    "This domain is not authorized. Contact support.",
  "auth/invalid-continue-uri": "The continue URL is invalid.",
  "auth/invalid-verification-code":
    "Invalid OTP. Please try again.",
  "auth/invalid-phone-number":
    "Please enter a valid phone number.",
  "auth/code-expired":
    "This OTP has expired. Please request a new one.",
  "auth/missing-verification-code":
    "Please enter the OTP sent to your phone.",
  "auth/quota-exceeded":
    "OTP limit reached. Please try again later.",
};

// =============================================================================
// Convex error code → user-safe message
// =============================================================================

const CONVEX_ERROR_MESSAGES: Record<string, string> = {
  CONFLICT: "This slot was just booked. Please pick another time.",
  UNAUTHORIZED: "Please sign in to continue.",
  FORBIDDEN: "You don't have permission to do this.",
  NOT_FOUND: "The requested resource was not found.",
  VALIDATION: "Please check your input and try again.",
  RATE_LIMITED: "Too many requests. Please wait a moment.",
};

function extractConvexDomainMessage(rawMsg: string): string {
  const uncaughtMatch = rawMsg.match(/Uncaught (?:Convex)?Error:\s*([^\r\n]+)/);
  if (uncaughtMatch?.[1]) {
    return uncaughtMatch[1].trim();
  }
  const withoutHeader = rawMsg
    .replace(/^\[CONVEX [^\]]+\]\s*(?:\[Request ID: [^\]]+\]\s*)?(?:Server Error\s*)?/i, "")
    .trim();
  const firstLine = withoutHeader.split(/\r?\n/)[0]?.trim() ?? "";
  return firstLine;
}

function isSafeDomainMessage(msg: string): boolean {
  if (!msg || msg.length > 220) return false;
  return !/\b(TypeError|ReferenceError|SyntaxError|RangeError|Cannot read propert|is not a function|is not defined|Called by client|Request ID:|convex\/|node_modules)\b/i.test(
    msg,
  ) && !/\.(?:ts|js):\d+/i.test(msg) && !/https?:\/\//i.test(msg);
}

// =============================================================================
// classifyError — the core function
// =============================================================================

export function classifyError(err: unknown): AppError {
  // Already classified
  if (err instanceof AppError) return err;

  const raw = err instanceof Error ? err : new Error(String(err));
  const msg = raw.message ?? "";

  // --- Firebase Auth errors ---
  // Firebase wraps its errors as: "Firebase: Error (auth/code)." or "Firebase: some message (auth/code)."
  const firebaseMatch = msg.match(/\(auth\/([\w-]+)\)/);
  if (firebaseMatch) {
    const code = firebaseMatch[1];
    const userMessage =
      FIREBASE_AUTH_MESSAGES[`auth/${code}`] ??
      "Something went wrong. Please try again.";
    return new AppError(`AUTH_${code.toUpperCase().replace(/-/g, "_")}`, userMessage, {
      severity: "warning",
      reportable: true,
      cause: raw,
    });
  }

  // --- Convex API misuse errors ---
  // "Trying to execute X as Mutation, but it is defined as Action" (or vice versa)
  if (msg.includes("Trying to execute") && msg.includes("defined as")) {
    return new AppError("CONVEX_API_MISUSE", "Something went wrong. Please try again.", {
      severity: "critical",
      reportable: true,
      cause: raw,
    });
  }

  // --- Convex API errors ---
  // Includes both ConvexTransportError thrown by lib/convex.ts and SDK strings
  // such as 'Convex mutation "module:function" failed'.
  const isConvexError =
    err instanceof ConvexTransportError ||
    (msg.includes("Convex ") && msg.includes("failed"));
  if (isConvexError) {
    const code =
      (err instanceof ConvexTransportError ? err.convexCode : undefined) ??
      msg.match(/code["\s:]+(\w+)/i)?.[1];

    if (code && CONVEX_ERROR_MESSAGES[code]) {
      return new AppError(`CONVEX_${code}`, CONVEX_ERROR_MESSAGES[code], {
        severity: "warning",
        reportable: false,
        cause: raw,
      });
    }

    const clean = extractConvexDomainMessage(msg);
    const lower = clean.toLowerCase();

    if (
      lower.includes("not authenticated") ||
      lower.includes("authentication required") ||
      lower.includes("invalid or expired authentication token") ||
      lower.includes("token expired") ||
      lower.includes("session expired") ||
      lower.includes("must be signed in")
    ) {
      return new AppError("CONVEX_UNAUTHORIZED", "Please sign in to continue.", {
        severity: "warning",
        cause: raw,
      });
    }
    if (
      lower.includes("rate limit") ||
      lower.includes("too many requests") ||
      lower.includes("too many attempts") ||
      lower.includes("limit reached")
    ) {
      return new AppError(
        "CONVEX_RATE_LIMITED",
        isSafeDomainMessage(clean)
          ? clean
          : "Too many requests. Please wait a moment.",
        { severity: "info", cause: raw },
      );
    }
    if (
      lower.includes("permission") ||
      lower.includes("not authorized") ||
      lower.includes("unauthorized") ||
      lower.includes("forbidden")
    ) {
      return new AppError(
        "CONVEX_FORBIDDEN",
        isSafeDomainMessage(clean)
          ? clean
          : "You don't have permission to do this.",
        { severity: "warning", cause: raw },
      );
    }
    if (
      lower.includes("already booked") ||
      lower.includes("overlaps") ||
      lower.includes("overlap") ||
      lower.includes("slot conflict")
    ) {
      return new AppError(
        "CONVEX_CONFLICT",
        "This slot was just booked. Please pick another time.",
        { severity: "warning", cause: raw },
      );
    }
    if (lower.includes("slot is blocked") || lower.includes("blocked by")) {
      return new AppError(
        "CONVEX_BLOCKED",
        "This time slot is blocked by the turf owner.",
        { severity: "warning", cause: raw },
      );
    }
    if (lower.includes("not found")) {
      return new AppError(
        "CONVEX_NOT_FOUND",
        isSafeDomainMessage(clean)
          ? clean
          : "The requested resource was not found.",
        { severity: "warning", cause: raw },
      );
    }
    if (isSafeDomainMessage(clean)) {
      return new AppError("CONVEX_VALIDATION", clean, {
        severity: "warning",
        reportable: false,
        cause: raw,
      });
    }

    // Unexpected server crash — don't expose internals
    return new AppError("CONVEX_ERROR", "Something went wrong. Please try again.", {
      severity: "warning",
      reportable: true,
      cause: raw,
    });
  }

  // --- Cancelled / timed-out requests ---
  // The Convex client aborts on a 20s timeout or when the caller unmounts.
  // Without this, both surfaced as UNKNOWN, so a slow backend looked like a
  // random bug and the timeout branch never retried.
  if (
    raw.name === "AbortError" ||
    raw.name === "TimeoutError" ||
    msg.includes("aborted") ||
    msg.includes("The operation was aborted")
  ) {
    return new AppError(
      "CONVEX_TIMEOUT",
      "The request took too long. Please try again.",
      { severity: "warning", cause: raw },
    );
  }

  // --- Network errors ---
  if (
    msg.includes("Failed to fetch") ||
    msg.includes("NetworkError") ||
    msg.includes("network") ||
    msg.includes("ECONNREFUSED") ||
    msg.includes("ETIMEDOUT")
  ) {
    return new AppError("NETWORK_ERROR", "Network error. Please check your connection.", {
      severity: "warning",
      cause: raw,
    });
  }

  // --- Cashfree payment errors ---
  if ((msg.includes("cashfree") || msg.includes("Cashfree") || msg.includes("payment")) && !msg.includes("Could not find")) {
    return new AppError("PAYMENT_ERROR", "Payment failed. Please try again.", {
      severity: "warning",
      reportable: true,
      cause: raw,
    });
  }

  // --- Fallback — never expose raw error ---
  return new AppError("UNKNOWN", "Something went wrong. Please try again.", {
    severity: "warning",
    reportable: true,
    cause: raw,
  });
}

// =============================================================================
// getErrorMessage — quick helper to extract safe message from any error
// =============================================================================

export function getErrorMessage(err: unknown, fallback = "Something went wrong. Please try again."): string {
  if (err instanceof AppError) return err.message;
  if (err instanceof Error) {
    const classified = classifyError(err);
    return classified.message;
  }
  return fallback;
}
