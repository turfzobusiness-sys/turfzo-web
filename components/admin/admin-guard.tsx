"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

// Client-side UX gate only — it hides the admin panel from non-admins.
// The security boundary is server-side: every admin Convex function
// re-checks assertRole(user, "admin"). (A previous version also minted a
// tz_admin_verified cookie that nothing consumed; that machinery was
// removed so nobody mistakes it for enforcement.)
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const { convexUser, status } = useAuth();
  const router = useRouter();

  // Authorization is derived from auth state during render (not stored in
  // state), so there is no setState-in-effect. Side effects (redirects)
  // remain in the effect.
  const isAuthorized =
    status === "authenticated" &&
    !!convexUser &&
    convexUser.role === "admin";

  useEffect(() => {
    if (status === "initial" || status === "loading") return;

    if (status === "unauthenticated") {
      router.push("/auth/login?redirect=/admin");
      return;
    }

    if (status === "authenticated" && (!convexUser || convexUser.role !== "admin")) {
      router.push("/");
      return;
    }
  }, [status, convexUser, router]);

  if (status === "error") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg p-6">
        <div className="max-w-md w-full rounded-md border border-border-default bg-surface p-8 text-center space-y-4">
          <p className="font-sans text-base font-bold text-text-main">
            Could not verify admin session
          </p>
          <p className="font-sans text-sm text-text-muted">
            Please sign in again to access the admin dashboard.
          </p>
          <button
            type="button"
            onClick={() => router.push("/auth/login?redirect=/admin")}
            className="inline-flex items-center justify-center rounded-md bg-brand-lime px-5 py-2.5 text-sm font-bold text-white dark:text-black hover:bg-brand-lime-hover"
          >
            Sign in again
          </button>
        </div>
      </div>
    );
  }

  if (status === "initial" || status === "loading" || !isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-lime mx-auto mb-4"></div>
          <p className="text-text-muted">Verifying admin access...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
