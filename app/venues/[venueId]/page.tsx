import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cache } from "react";
import { MapPin, Star, ChevronRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/ui/header-2";
import Footer from "@/components/Footer";
import { BreadcrumbListSchema, SportsActivityLocationSchema } from "@/lib/schema";
import { convexClient } from "@/lib/convex";
import {
  VENUE_PAGES_INDEXABLE,
  buildOpenGraph,
  isTestVenue,
  normalizeCityToSlug,
} from "@/lib/seo";
import { FavoriteButton } from "@/components/ui/favorite-button";
import type { Turf } from "@/lib/types";
import { getLocalTurfImage } from "@/lib/turf-images";

type Props = {
  params: Promise<{ venueId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const VENUE_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

// React.cache dedupes this per request, so generateMetadata and the page
// body share one backend call instead of two.
const getTurf = cache((turfId: string) =>
  convexClient.query<Turf | null>("turfs:getById", { turfId }),
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { venueId } = await params;
  let turf: Turf | null = null;
  try {
    turf = await getTurf(venueId);
  } catch {
    turf = null;
  }
  if (!turf) notFound();

  const sport = turf.sport_type || "Sports";
  const city = turf.city || "India";
  const title = `${turf.name} — ${sport} Turf in ${city}`;
  const description = `Book ${turf.name} for ${sport} in ${city}. See hourly rates, amenities and live slot availability. Starts at ₹${turf.price_per_hour}/hr.`;
  // Testing phase: no real partner venues yet. Keep venue pages out of the
  // index, and never index a seed venue even after the flag flips.
  const indexable = VENUE_PAGES_INDEXABLE && !isTestVenue(turf);

  return {
    title,
    description,
    keywords: [`${turf.name}`, `${sport} turf ${city}`, `book ${turf.name}`, `turf booking near me`],
    alternates: { canonical: `https://turfzo.app/venues/${venueId}` },
    robots: indexable ? undefined : { index: false, follow: true },
    openGraph: buildOpenGraph({
      title,
      description,
      url: `https://turfzo.app/venues/${venueId}`,
      image: getLocalTurfImage(turf),
      alt: `${turf.name} — ${sport} turf in ${city}`,
    }),
  };
}

export default async function VenuePage({ params, searchParams }: Props) {
  const { venueId } = await params;
  // Owner slot posters link here with ?date=YYYY-MM-DD&start=<ISO instant>.
  // Forward only validated values into the booking view, which re-fetches
  // live availability and preselects the slot only if it still exists.
  const { date: dateRaw, start: startRaw } = await searchParams;
  const dateParam =
    typeof dateRaw === "string" && VENUE_DATE_RE.test(dateRaw.trim())
      ? dateRaw.trim()
      : null;
  const startParam =
    typeof startRaw === "string" &&
    startRaw.trim() !== "" &&
    Number.isFinite(Date.parse(startRaw))
      ? startRaw.trim()
      : null;

  const bookingQuery = new URLSearchParams({ turfId: venueId });
  if (dateParam) bookingQuery.set("date", dateParam);
  if (startParam) bookingQuery.set("start", startParam);
  const bookingHref = `/explore?${bookingQuery.toString()}`;
  
  let turf: Turf | null = null;
  try {
    turf = await getTurf(venueId);
  } catch (err) {
    console.error("Failed to fetch venue:", err);
  }

  if (!turf) notFound();

  const sport = turf.sport_type || "Sports";
  const city = turf.city || "India";
  const venueImage = getLocalTurfImage(turf);

  type OperatingHoursMap = {
    open?: string;
    close?: string;
    [day: string]: { open?: string; close?: string } | string | undefined;
  };
  const opHours = turf.operating_hours as OperatingHoursMap | undefined;
  const monday = typeof opHours?.monday === "object" ? opHours.monday : undefined;
  const openTime = opHours?.open ?? monday?.open ?? "06:00";
  const closeTime = opHours?.close ?? monday?.close ?? "23:00";
  const venueOpeningHours = `Mo-Su ${openTime}-${closeTime}`;

  const citySlug = normalizeCityToSlug(turf.city);

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-main">
      <BreadcrumbListSchema items={[
        { name: "Home", url: "https://turfzo.app" },
        { name: "Explore", url: "https://turfzo.app/explore" },
        ...(citySlug ? [{ name: city, url: `https://turfzo.app/cities/${citySlug}` }] : []),
        { name: turf.name, url: `https://turfzo.app/venues/${venueId}` },
      ]} />
      <SportsActivityLocationSchema
        name={turf.name}
        description={turf.description?.trim() || `Online booking for ${turf.name}. Play ${sport} in ${city}.`}
        address={{ streetAddress: turf.address || "", addressLocality: city, addressRegion: turf.state || "", postalCode: turf.zip_code || "" }}
        geo={
          typeof turf.latitude === "number" && typeof turf.longitude === "number"
            ? { latitude: turf.latitude, longitude: turf.longitude }
            : undefined
        }
        sportType={sport}
        pricePerHour={turf.price_per_hour || 1000}
        rating={typeof turf.rating === "number" && turf.rating > 0 ? turf.rating : undefined}
        reviewCount={
          typeof turf.review_count === "number" && turf.review_count > 0
            ? turf.review_count
            : undefined
        }
        image={venueImage}
        openingHours={venueOpeningHours}
      />
      <Header />

      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6 md:px-8 w-full">
          <div className="relative rounded-xl overflow-hidden border border-border-default shadow-sm mb-8 min-h-[350px]">
            <div className="absolute inset-0 bg-cover bg-center opacity-25 dark:opacity-40" style={{ backgroundImage: `url(${encodeURI(venueImage)})` }} />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/40 dark:from-bg dark:via-bg/60 dark:to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-border-default text-xs font-bold text-brand-text mb-4">
                <MapPin className="w-3.5 h-3.5" /> {city}
              </span>
              <h1 className="font-sans text-4xl font-extrabold text-text-main tracking-tight mb-2">
                {turf.name}
              </h1>
              <p className="text-text-muted text-sm max-w-2xl">
                {turf.address || "Location unavailable"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 flex flex-col gap-8">
              <div className="bg-surface border border-border-default rounded-xl p-6 shadow-sm">
                <h2 className="font-sans font-bold text-xl text-text-main tracking-tight mb-4">About Venue</h2>
                {turf.description && (
                  <p className="text-text-muted text-sm leading-relaxed mb-6">
                    {turf.description}
                  </p>
                )}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mb-6">
                  <div>
                    <span className="text-text-muted text-xs block mb-1">Sport</span>
                    <span className="font-semibold text-text-main">{sport}</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-xs block mb-1">Rating</span>
                    <span className="font-semibold text-text-main flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-brand-lime fill-brand-lime" />
                      {turf.rating || "New"}
                    </span>
                  </div>
                  <div>
                    <span className="text-text-muted text-xs block mb-1">Price</span>
                    <span className="font-semibold text-text-main tabular-nums">₹{turf.price_per_hour}/hr</span>
                  </div>
                  <div>
                    <span className="text-text-muted text-xs block mb-1">Size</span>
                    <span className="font-semibold text-text-main">{turf.format || "Standard"}</span>
                  </div>
                </div>

                <h3 className="font-sans font-bold text-base text-text-main tracking-tight mb-3">Facilities</h3>
                <div className="flex flex-wrap gap-2">
                  {turf.amenities?.map((amenity, idx) => (
                    <span key={idx} className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> {amenity}
                    </span>
                  ))}
                  {turf.has_floodlights && (
                    <span key="floodlights" className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> Floodlights
                    </span>
                  )}
                  {turf.has_free_parking && (
                    <span key="parking" className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> Free Parking
                    </span>
                  )}
                  {turf.has_changing_room && (
                    <span key="changing-room" className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> Changing Rooms
                    </span>
                  )}
                  {turf.has_drinking_water && (
                    <span key="water" className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> Drinking Water
                    </span>
                  )}
                  {turf.has_first_aid && (
                    <span key="first-aid" className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> First Aid
                    </span>
                  )}
                  {turf.is_indoor && (
                    <span key="indoor" className="bg-elevated px-3 py-1.5 rounded-md text-xs text-text-main font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-brand-lime" /> Indoor Arena
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-surface border border-border-default rounded-xl p-6 shadow-sm sticky top-24">
                <div className="text-center mb-6">
                  <span className="text-3xl font-extrabold text-text-main tabular-nums">₹{turf.price_per_hour}</span>
                  <span className="text-text-muted text-sm"> / hour</span>
                </div>
                <Link href={bookingHref} rel="nofollow" className="w-full bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold text-sm py-4 px-6 rounded-md flex justify-center items-center gap-2 transition-all">
                  Check Availability & Book
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </Link>
                <FavoriteButton
                  turfId={venueId}
                  className="w-full py-3 px-6 mt-3"
                />
                <p className="text-center text-xs text-text-muted mt-4">
                  Full refund up to 24 hrs, 50% refund up to 6 hrs before slot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
