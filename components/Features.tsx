"use client";

import * as React from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  Lock,
  BellRing,
  CalendarClock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const FEATURES = [
  {
    num: "01",
    title: "Verified Arenas & Authentic Reviews",
    desc: "Every turf passes manual location, pricing, and facility checks before going live. Only players with completed bookings can publish venue ratings.",
    tag: "Verified Only",
    icon: ShieldCheck,
    screen: "/images/app-screens/player/03_player_turf_details.webp",
    screenAlt: "Turfzo app venue details showing verified amenities, pricing, and player reviews",
  },
  {
    num: "02",
    title: "Atomic 7-Minute Checkout Lock",
    desc: "When you proceed to Cashfree checkout, your 1–4 hour slot locks server-side for 7 minutes so nobody else can book that hour mid-payment.",
    tag: "Zero Double Bookings",
    icon: Lock,
    screen: "/images/app-screens/player/06_player_checkout_summary.webp",
    screenAlt: "Turfzo checkout summary with upfront price breakdown and promo code input",
  },
  {
    num: "03",
    title: "Upfront 5% Fee & Promo Codes",
    desc: "See the exact base rate, venue promo discount, and transparent 5% customer service fee upfront before paying via UPI, Card, Netbanking, or Venue Cash.",
    tag: "Transparent 5% Fee",
    icon: CalendarClock,
    screen: "/images/app-screens/player/04_player_slot_calendar.webp",
    screenAlt: "Turfzo live 7-day slot calendar showing hourly availability and pricing",
  },
  {
    num: "04",
    title: "Auto-Waitlists, Reschedule & Refunds",
    desc: "Full slot? Join the waitlist for a 10-minute priority offer on cancellations. Need to move? Self-reschedule future bookings or preview exact refunds (100% 24h+, 50% 6–24h).",
    tag: "Player Control",
    icon: BellRing,
    screen: "/images/app-screens/player/08_player_ticket_details.webp",
    screenAlt: "Turfzo booking ticket details with QR pass, reschedule, and refund options",
  },
];

const SAFEGUARDS = [
  { value: "7 Min", label: "Checkout slot lock" },
  { value: "10 Min", label: "Waitlist offer window" },
  { value: "24h+", label: "Full slot refund cutoff" },
  { value: "5%", label: "Flat upfront service fee" },
];

export default function Features() {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const activeFeature = FEATURES[selectedIdx];

  return (
    <section
      id="why-choose"
      className="py-24 sm:py-32 bg-bg border-t border-border-default relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-14 lg:gap-20 items-start">
          {/* LEFT COLUMN: Context, real app screen frame & platform safeguards */}
          <div className="lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-wider uppercase text-brand-lime">
                Engineered for Players
              </span>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main leading-[1.1]">
                Built for seamless matchdays. <br />
                <span className="text-text-muted">No hidden surprises.</span>
              </h2>
              <p className="max-w-md font-sans text-sm sm:text-base text-text-muted leading-relaxed">
                Every workflow from discovery to gate check-in runs on live inventory, automated alerts, and server-verified pricing.
              </p>
            </div>

            {/* Real Mobile App Screen Preview */}
            <div className="relative rounded-2xl border border-border-default bg-surface p-6 flex flex-col items-center justify-center overflow-hidden">
              <div className="w-[210px] sm:w-[235px] aspect-[9/20] rounded-[2rem] bg-black p-1.5 border border-white/15 shadow-2xl overflow-hidden relative">
                {FEATURES.map((feat, idx) => (
                  <div
                    key={feat.num}
                    className={cn(
                      "absolute inset-1.5 rounded-[1.6rem] overflow-hidden transition-all duration-300",
                      selectedIdx === idx
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-[0.98] z-0 pointer-events-none",
                    )}
                  >
                    <Image
                      src={feat.screen}
                      alt={feat.screenAlt}
                      fill
                      sizes="240px"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs font-mono text-text-muted text-center">
                {activeFeature.num} · {activeFeature.title}
              </p>
            </div>

            {/* Verified Platform Rules */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-border-default">
              {SAFEGUARDS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="font-sans text-2xl sm:text-3xl font-bold text-text-main tabular-nums">
                    {item.value}
                  </div>
                  <div className="font-sans text-[11px] text-text-muted font-medium tracking-wide uppercase">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Selectable Feature Cards */}
          <div className="flex flex-col gap-5">
            {FEATURES.map((feature, idx) => {
              const isSelected = selectedIdx === idx;
              const Icon = feature.icon;

              return (
                <button
                  key={feature.num}
                  type="button"
                  onMouseEnter={() => setSelectedIdx(idx)}
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "w-full text-left relative p-5 sm:p-6 rounded-xl cursor-pointer transition-all duration-200 ease-out border",
                    isSelected
                      ? "bg-elevated border-brand-lime/60 shadow-sm"
                      : "bg-surface border-border-default hover:border-border-strong hover:bg-elevated/60",
                  )}
                >
                  <div className="flex gap-4 sm:gap-5 items-start">
                    <div
                      className={cn(
                        "mt-1 shrink-0 transition-colors duration-200",
                        isSelected ? "text-brand-lime" : "text-text-secondary",
                      )}
                    >
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>

                    <div className="flex-grow space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <h3 className="font-sans text-base sm:text-lg font-semibold text-text-main tracking-tight">
                          {feature.title}
                        </h3>
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-bg text-text-secondary font-semibold border border-border-default">
                          {feature.tag}
                        </span>
                      </div>

                      <p className="font-sans text-xs sm:text-sm text-text-muted leading-relaxed max-w-xl">
                        {feature.desc}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "self-start pt-1.5 transition-opacity duration-200",
                        isSelected ? "opacity-100 text-brand-lime" : "opacity-0",
                      )}
                    >
                      <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
