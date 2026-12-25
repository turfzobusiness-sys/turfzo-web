import type { NextConfig } from "next";
import path from "path";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

// Opt-in only. OpenNext's dev integration starts a workerd sidecar, and with
// wrangler.jsonc's WORKER_SELF_REFERENCE binding pointing at `turfzo-web` the
// sidecar resolves it back to the stale .open-next/worker.js build. Every
// revalidation HEAD then re-enters the same worker, doubling sockets + RSS
// (~6 GB and 50k fds within 15 min — enough to freeze this 16 GB machine).
// Nothing under app/ calls getCloudflareContext, so plain `next dev` is fine.
// Enable when you actually need local bindings:  OPEN_NEXT_DEV=1 npm run dev
if (process.env.OPEN_NEXT_DEV === "1") {
  initOpenNextCloudflareForDev();
}

const isProd = process.env.NODE_ENV === "production";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(self), interest-cohort=()",
  },
  // Served over https only (Workers) — HSTS in every env so staging
  // previews get the same transport guarantee as production.
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

// Strict CSP: no 'unsafe-eval' — SDK lazy-loaders (PostHog, Sentry) use
// real dynamic imports, not `new Function`, so eval is never required.
const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  !isProd ? "'unsafe-eval'" : "",
  "https://sdk.cashfree.com",
  "https://www.googletagmanager.com",
  "https://*.cashfree.com",
  "https://*.convex.cloud",
  "https://apis.google.com",
  "https://challenges.cloudflare.com",
]
  .filter(Boolean)
  .join(" ");

const posthogOrigin = (() => {
  const raw = (process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com").trim();
  try {
    return new URL(raw).origin;
  } catch {
    return "https://us.i.posthog.com";
  }
})();

const csp = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,
  "frame-src 'self' https://challenges.cloudflare.com https://api.cashfree.com https://sandbox.cashfree.com https://*.cashfree.com https://*.firebaseapp.com https://*.firebaseauth.com",
  `connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://region1.google-analytics.com https://*.analytics.google.com https://*.cashfree.com https://api.cashfree.com https://sandbox.cashfree.com https://*.convex.cloud https://*.convex.site wss://*.convex.cloud https://*.googleapis.com https://*.firebaseio.com wss://*.firebaseio.com https://*.firebaseapp.com https://*.firebaseauth.com https://*.datadoghq.com https://browser-intake-us5-datadoghq.com ${posthogOrigin}`,
  // Scoped to self + the known Convex deployments' storage/API hosts plus
  // Google avatars — no blanket https: (that would let any third-party host
  // track pixels).
  // Mirrors images.remotePatterns below — keep the two lists identical.
  // lh3.googleusercontent.com serves Google sign-in avatars (Firebase
  // photoURL), which were blocked, so every Google account rendered a broken
  // profile picture.
  "img-src 'self' data: blob: https://dependable-donkey-330.eu-west-1.convex.cloud https://dependable-donkey-330.eu-west-1.convex.site https://healthy-panther-67.eu-west-1.convex.cloud https://healthy-panther-67.eu-west-1.convex.site https://woozy-husky-516.eu-west-1.convex.cloud https://woozy-husky-516.eu-west-1.convex.site https://lh3.googleusercontent.com",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "object-src 'none'",
  "base-uri 'self'",
  // Matches X-Frame-Options: DENY above (frame-ancestors overrides XFO in
  // modern browsers — keep both deny so behavior is identical everywhere).
  "frame-ancestors 'none'",
  // Workers serve https only — upgrade any stray http subresource.
  "upgrade-insecure-requests",
  // FCM service worker is same-origin; blob: covers Next chunk workers.
  "worker-src 'self' blob:",
  "form-action 'self' https://*.firebaseapp.com https://*.firebaseauth.com https://*.cashfree.com https://api.cashfree.com https://sandbox.cashfree.com",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Scoped to the known Convex deployments (PROD dependable-donkey-330,
    // STAGING healthy-panther-67, DEV woozy-husky-516), both API host (.cloud)
    // and storage host (.site — turf image_url values resolve to storage URLs),
    // and Google's avatar host. No wildcards.
    //
    // The backend's assertSafeHttpUrl accepts any http(s) image URL, so an
    // owner-typed host outside this list would 400 through the optimizer. The
    // client side agrees with this list on purpose: lib/turf-images.ts
    // substitutes a local placeholder for any remote URL whose host is not
    // here, so a new host degrades to a generic venue photo instead of a
    // broken image — without opening the optimizer (and the CSP) up to
    // arbitrary third-party hosts.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dependable-donkey-330.eu-west-1.convex.cloud",
      },
      {
        protocol: "https",
        hostname: "dependable-donkey-330.eu-west-1.convex.site",
      },
      {
        protocol: "https",
        hostname: "healthy-panther-67.eu-west-1.convex.cloud",
      },
      {
        protocol: "https",
        hostname: "healthy-panther-67.eu-west-1.convex.site",
      },
      {
        protocol: "https",
        hostname: "woozy-husky-516.eu-west-1.convex.cloud",
      },
      {
        protocol: "https",
        hostname: "woozy-husky-516.eu-west-1.convex.site",
      },
      // Google sign-in avatars (Firebase photoURL -> lh3.googleusercontent.com).
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      // Legacy top-level paths that do not have a page of their own. They
      // showed up in Search Console as 404s; send them to the listing page
      // instead of a dead end.
      {
        source: "/turfs",
        destination: "/explore",
        permanent: true,
      },
      {
        source: "/venues",
        destination: "/explore",
        permanent: true,
      },
      {
        source: "/cities",
        destination: "/explore",
        permanent: true,
      },
      {
        source: "/cities/csn",
        destination: "/cities/aurangabad",
        permanent: true,
      },
      {
        source: "/cities/csn/:sport",
        destination: "/cities/aurangabad/:sport",
        permanent: true,
      },
      {
        source: "/cities/chhatrapati-sambhajinagar",
        destination: "/cities/aurangabad",
        permanent: true,
      },
      {
        source: "/cities/chhatrapati-sambhajinagar/:sport",
        destination: "/cities/aurangabad/:sport",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:all*(webp|jpg|jpeg|png|svg|ico)",
        headers: [
          {
            // Public asset filenames are unhashed; avoid `immutable` so
            // in-place replacements propagate instead of sticking for a year.
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
          {
            key: "CDN-Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        // /setup is the admin bootstrap page. Defence in depth alongside the
        // robots.txt disallow and the page's own noindex meta tag.
        source: "/setup",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          ...securityHeaders,
        ],
      },
    ];
  },
};

export default nextConfig;
