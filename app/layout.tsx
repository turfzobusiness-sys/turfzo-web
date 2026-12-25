import type { Metadata } from "next";
import { Nunito, Anton } from "next/font/google";
import "./globals.css";
import "@/lib/env-init";
import { AuthProvider } from "@/lib/auth-context";
import { AuthModalProvider } from "@/lib/auth-modal-context";
import { ThemeProvider } from "@/lib/theme-context";
import { OrganizationSchema, WebSiteSchema, SiteNavigationSchema } from "@/lib/schema";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";
import { AuthModal } from "@/components/ui/auth-modal";
import { Toaster } from "@/components/ui/toaster";
import { DatadogAppRouter } from "@datadog/browser-rum-nextjs";
import { GoogleAnalytics } from "@next/third-parties/google";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
});

const SITE_URL = "https://turfzo.app";

export const metadata: Metadata = {
  title: {
    default: "Turfzo | Turf Booking Online — Cricket Turf, Football & Badminton",
    template: "%s | Turfzo",
  },
  description:
    "Book cricket turf, football grounds, badminton courts and tennis venues near you. Compare live hourly rates and slots, and book online in minutes on Turfzo.",
  keywords: [
    "turf booking",
    "football turf near me",
    "cricket ground booking",
    "sports venue booking",
    "turf booking app",
    "book turf online",
    "football ground near me",
    "badminton court booking",
    "turf rental",
    "sports ground booking India",
  ],
  authors: [{ name: "Turfzo" }],
  creator: "Turfzo",
  publisher: "Turfzo",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Turfzo",
    title: "Turf Booking Online | Cricket Turf, Football Ground & Badminton",
    description:
      "Book cricket turf, football grounds, badminton courts and tennis venues near you. Compare live hourly rates and slots, and book online in minutes on Turfzo.",
    images: [
      {
        // 1200x630 raster JPG generated from the stadium artwork. Crawlers
        // reject SVG OG images and require an absolute URL.
        url: `${SITE_URL}/og-cover.jpg`,
        width: 1200,
        height: 630,
        alt: "Turfzo - Premium Turf Booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Turf Booking Online | Cricket Turf, Football Ground & Badminton",
    description:
      "Book cricket turf, football grounds, badminton courts and tennis venues near you. Compare live hourly rates and slots, and book online in minutes on Turfzo.",
    images: [`${SITE_URL}/og-cover.jpg`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${anton.variable} h-full antialiased scroll-smooth dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <OrganizationSchema
          name="Turfzo"
          url={SITE_URL}
          logo={`${SITE_URL}/turfzo_mascot.svg`}
          description="India's turf and sports venue booking platform. Find football turfs, cricket grounds, badminton courts and tennis venues with per-hour pricing and live availability."
          sameAs={[
            "https://instagram.com/turfzo",
            "https://twitter.com/turfzo",
            "https://youtube.com/@turfzo",
            "https://linkedin.com/company/turfzo",
          ]}
          contactPoint={{
            email: "support@turfzo.app",
            url: `${SITE_URL}/contact`,
            contactType: "customer service",
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          }}
        />
        <WebSiteSchema
          name="Turfzo"
          url={SITE_URL}
          potentialAction={{
            target: `${SITE_URL}/explore?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          }}
          description="Book sports venues instantly across India"
        />
        <SiteNavigationSchema
          items={[
            { name: "Book Turfs", url: `${SITE_URL}/explore` },
            { name: "How It Works", url: `${SITE_URL}/how-it-works` },
            { name: "Tournaments", url: `${SITE_URL}/tournaments` },
            { name: "List Your Turf", url: `${SITE_URL}/owners` },
            { name: "Contact Support", url: `${SITE_URL}/contact` },
            { name: "Terms of Service", url: `${SITE_URL}/terms` },
            { name: "Privacy Policy", url: `${SITE_URL}/privacy` },
            { name: "Refund Policy", url: `${SITE_URL}/refund-policy` },
          ]}
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-bg text-text-main selection:bg-brand-lime/30 selection:text-text-main">
        {process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID ? (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID} />
        ) : null}
        <DatadogAppRouter />
        <ThemeProvider>
          <AuthProvider>
            <AuthModalProvider>
              <AnalyticsProvider>{children}</AnalyticsProvider>
              <Toaster position="top-right" richColors />
              <AuthModal />
            </AuthModalProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
