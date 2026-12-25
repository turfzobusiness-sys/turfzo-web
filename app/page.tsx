import type { Metadata } from "next";
import { buildOpenGraph } from "@/lib/seo";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: "Turf Booking Online | Cricket Turf, Football Ground & Badminton",
  },
  description:
    "Book cricket turf, football grounds, badminton courts and tennis venues near you. Compare live hourly rates and slots, and book online in minutes on Turfzo.",
  alternates: { canonical: "https://turfzo.app" },
  openGraph: buildOpenGraph({
    title: "Turf Booking Online | Cricket Turf, Football Ground & Badminton",
    description:
      "Book cricket turf, football grounds, badminton courts and tennis venues near you. Compare live hourly rates and slots, and book online in minutes on Turfzo.",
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
import { getFallbackTurfImage, getLocalTurfImage } from "@/lib/turf-images";
import { isTestVenue } from "@/lib/venue-utils";
import type { Turf } from "@/lib/types";

const SUPPORTED_SPORTS = new Set([
  "football",
  "cricket",
  "badminton",
  "tennis",
  "multipurpose",
]);

async function loadHomeMarketData(): Promise<{
  venues: PopularTurfItem[];
  liveVenueCount: number;
  openTournamentCount: number;
}> {
  let turfs: Turf[] = [];
  let openTournamentCount = 0;

  const [turfsResult, tournamentsResult] = await Promise.allSettled([
    convexClient.query<Turf[]>("turfs:getAvailable", {}),
    convexClient.query<unknown[]>("tournaments:getOpen", {}),
  ]);

  if (turfsResult.status === "fulfilled") {
    turfs = turfsResult.value ?? [];
  } else {
    console.error("Home: failed to load venues:", turfsResult.reason);
  }

  if (tournamentsResult.status === "fulfilled" && Array.isArray(tournamentsResult.value)) {
    openTournamentCount = tournamentsResult.value.length;
  }

  const supported = turfs.filter(
    (t) =>
      !isTestVenue(t) &&
      SUPPORTED_SPORTS.has((t.sport_type ?? "").trim().toLowerCase()),
  );

  const formatSportLabel = (raw?: string): string => {
    const trimmed = (raw ?? "").trim();
    if (!trimmed) return "Multipurpose";
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
  };

  const venues = [...supported]
    .sort((a, b) => (b.review_count ?? 0) - (a.review_count ?? 0))
    .slice(0, 4)
    .map((t) => {
      const sportLabel = formatSportLabel(t.sport_type);
      return {
        id: t._id,
        name: t.name,
        sport: sportLabel,
        city: t.city ?? "",
        rating: typeof t.rating === "number" && t.rating > 0 ? t.rating : null,
        reviews:
          typeof t.review_count === "number" && t.review_count > 0
            ? t.review_count
            : null,
        pricePerHour: t.price_per_hour,
        image: getLocalTurfImage(t),
        fallbackImage: getFallbackTurfImage(t),
        sportFilter: sportLabel,
      };
    });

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
