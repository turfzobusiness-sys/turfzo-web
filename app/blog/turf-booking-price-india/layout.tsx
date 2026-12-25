import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Turf Booking Price in India 2026: ₹400–₹2,500/Hour" },
  description:
    "Hourly turf booking prices in India for 2026: football ₹800–₹2,000, cricket ₹500–₹1,500, badminton ₹300–₹800, plus city-wise rates for 8 cities.",
  alternates: { canonical: "https://turfzo.app/blog/turf-booking-price-india" },
  openGraph: {
    title: "Turf Booking Price in India 2026: ₹400–₹2,500/Hour",
    description:
      "City-wise turf booking prices for football, cricket and badminton across India in 2026.",
    url: "https://turfzo.app/blog/turf-booking-price-india",
    images: [
      {
        url: "https://turfzo.app/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Turfzo",
      },
    ],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
