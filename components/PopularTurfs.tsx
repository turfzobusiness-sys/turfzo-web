import Link from "next/link";
import { Star, MapPin, ArrowRight, Building2 } from "lucide-react";
import DiscoveryGrid from "@/components/marketing/discovery-grid";
import { ResilientImage } from "@/components/ui/resilient-image";
import { LAUNCH_CITIES } from "@/lib/launch-cities";

export interface PopularTurfItem {
  id: string;
  name: string;
  sport: string;
  city: string;
  /** Null when the venue has no reviews yet — never substituted. */
  rating: number | null;
  reviews: number | null;
  pricePerHour: number;
  image: string;
  fallbackImage: string;
  sportFilter: string;
}

interface PopularTurfsProps {
  venues: PopularTurfItem[];
}

export default function PopularTurfs({ venues }: PopularTurfsProps) {
  if (venues.length === 0) {
    return (
      <section
        id="popular-turfs"
        className="py-16 sm:py-20 bg-surface border-t border-border-default"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-brand-text">
                Pre-Launch Rollout
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main mt-2">
                Sports &amp; launch cities opening soon
              </h2>
              <p className="mt-2 text-sm sm:text-base text-text-muted max-w-2xl font-sans">
                We are onboarding verified founding venues city by city before public launch. Explore our supported sports or register your arena early with zero listing fee.
              </p>
            </div>
            <Link
              href="/owners/register"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold text-sm px-5 py-3 transition-colors shrink-0 w-fit"
            >
              <Building2 className="w-4 h-4" />
              Become a Founding Venue
            </Link>
          </div>

          <DiscoveryGrid />

          <div className="pt-4 border-t border-border-default flex flex-wrap items-center gap-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-text-muted mr-1">
              {LAUNCH_CITIES.length} Launch Cities:
            </span>
            {LAUNCH_CITIES.map((city) => (
              <Link
                key={city.query}
                href={`/explore?city=${encodeURIComponent(city.query)}`}
                rel="nofollow"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-bg border border-border-default hover:border-brand-lime text-xs font-medium text-text-main transition-colors"
              >
                <MapPin className="w-3 h-3 text-brand-text" />
                {city.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="popular-turfs" className="py-16 sm:py-20 bg-surface border-t border-border-default">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-brand-text">
              Live Marketplace
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main mt-2">
              Featured verified turfs
            </h2>
            <p className="mt-2 text-sm sm:text-base text-text-muted max-w-xl font-sans">
              Verified partner arenas on Turfzo with real-time slot calendars and upfront hourly pricing.
            </p>
          </div>
          <Link
            href="/explore"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-main hover:text-brand-text transition-colors group"
          >
            Browse all venues
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {venues.map((venue) => {
            const bookHref = `/explore?sport=${encodeURIComponent(venue.sportFilter)}&turfId=${encodeURIComponent(venue.id)}`;
            return (
              <div
                key={venue.id}
                className="group bg-bg border border-border-default hover:border-brand-lime/50 rounded-xl overflow-hidden transition-all duration-200 flex flex-col shadow-sm hover:shadow-md"
              >
                <Link
                  href={bookHref}
                  rel="nofollow"
                  className="relative w-full aspect-[4/3] overflow-hidden bg-elevated block"
                >
                  <ResilientImage
                    src={venue.image}
                    fallbackSrc={venue.fallbackImage}
                    alt={`${venue.name}${venue.city ? ` in ${venue.city}` : ""}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-black/75 text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                    {venue.sport}
                  </span>
                </Link>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1 text-xs text-text-muted min-w-0">
                        <MapPin className="w-3.5 h-3.5 text-brand-text shrink-0" />
                        <span className="truncate">{venue.city}</span>
                      </span>
                      {venue.rating != null && venue.rating > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-text-main shrink-0">
                          <Star className="w-3.5 h-3.5 fill-star text-star" />
                          {venue.rating.toFixed(1)}
                          {venue.reviews != null && venue.reviews > 0 && (
                            <span className="text-text-muted font-normal">
                              ({venue.reviews})
                            </span>
                          )}
                        </span>
                      )}
                    </div>

                    <Link href={bookHref} rel="nofollow">
                      <h3 className="font-sans text-base font-bold text-text-main group-hover:text-brand-text transition-colors line-clamp-1">
                        {venue.name}
                      </h3>
                    </Link>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border-default flex items-center justify-between gap-2">
                    <Link
                      href={`/venues/${venue.id}`}
                      className="text-xs font-semibold text-brand-text hover:underline"
                    >
                      Venue details
                    </Link>
                    <div className="text-right">
                      <span className="text-sm font-bold text-text-main tabular-nums">
                        ₹{venue.pricePerHour.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[11px] text-text-muted">/hr</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
