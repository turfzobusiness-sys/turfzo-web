import type { Metadata } from "next";
import { buildOpenGraph } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: { absolute: "Turfzo | Turf Booking & Sports Venue Platform in India" },
  description:
    "Book football turfs, cricket grounds, badminton courts and tennis venues online. Live hourly calendars, waitlists, promo codes and owner software on Turfzo.",
  alternates: { canonical: "https://turfzo.app" },
  openGraph: buildOpenGraph({
    title: "Turfzo | Turf Booking & Sports Venue Platform in India",
    description:
      "Book football turfs, cricket grounds, badminton courts and tennis venues online. Live hourly calendars, waitlists, promo codes and owner software on Turfzo.",
    url: "https://turfzo.app",
  }),
};

import { Header } from "@/components/ui/header-2";
import Hero from "@/components/Hero";
import PopularTurfs, { type PopularTurfItem } from "@/components/PopularTurfs";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import TournamentsSpotlight from "@/components/TournamentsSpotlight";
import OwnerTeaser from "@/components/OwnerTeaser";
import CTABanner from "@/components/CTABanner";
import HomeSeoContent, { HOME_FAQ_ITEMS } from "@/components/HomeSeoContent";
import Footer from "@/components/Footer";
import { FAQPageSchema } from "@/lib/schema";
import { convexClient } from "@/lib/convex";
import { getLocalTurfImage } from "@/lib/turf-images";
import { isTestVenue } from "@/lib/venue-utils";
import type { Turf } from "@/lib/types";

const SUPPORTED_SPORTS = [
  "Football",
  "Cricket",
  "Badminton",
  "Tennis",
  "Multipurpose",
];

async function loadHomeMarketData(): Promise<{
  venues: PopularTurfItem[];
  liveVenueCount: number;
  openTournamentCount: number;
}> {
  let turfs: Turf[] = [];
  let openTournamentCount = 0;

  try {
    turfs = (await convexClient.query<Turf[]>("turfs:getAvailable", {})) ?? [];
  } catch (err) {
    console.error("Home: failed to load venues:", err);
  }

  try {
    const tournaments =
      (await convexClient.query<unknown[]>("tournaments:getOpen", {})) ?? [];
    openTournamentCount = Array.isArray(tournaments) ? tournaments.length : 0;
  } catch {
    openTournamentCount = 0;
  }

  const supported = turfs.filter(
    (t) =>
      !isTestVenue(t) && SUPPORTED_SPORTS.includes(t.sport_type ?? ""),
  );

  const venues = [...supported]
    .sort((a, b) => (b.review_count ?? 0) - (a.review_count ?? 0))
    .slice(0, 4)
    .map((t) => ({
      id: t._id,
      name: t.name,
      sport: t.sport_type ?? "Multipurpose",
      city: t.city ?? "",
      rating: typeof t.rating === "number" && t.rating > 0 ? t.rating : null,
      reviews:
        typeof t.review_count === "number" && t.review_count > 0
          ? t.review_count
          : null,
      pricePerHour: t.price_per_hour,
      image: getLocalTurfImage(t),
      sportFilter: t.sport_type ?? "Multipurpose",
    }));

  return {
    venues,
    liveVenueCount: supported.length,
    openTournamentCount,
  };
}

export default async function Home() {
  const { venues, liveVenueCount, openTournamentCount } =
    await loadHomeMarketData();

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-main">
      <Header />
      <main className="flex-grow">
        <Hero liveVenueCount={liveVenueCount} />
        <PopularTurfs venues={venues} />
        <HowItWorks />
        <Features />
        <TournamentsSpotlight openTournamentCount={openTournamentCount} />
        <OwnerTeaser />
        <HomeSeoContent />
        <FAQPageSchema items={HOME_FAQ_ITEMS} />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
