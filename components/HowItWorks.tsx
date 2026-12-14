"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Calendar, CreditCard, QrCode, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    num: "01",
    tag: "Discover",
    title: "Search Verified Arenas Nearby",
    desc: "Filter grounds by sport, city, operating hours (including late-night venues), floodlights, parking, and player ratings.",
    icon: Search,
    mockup: "/images/app-screens/mockups/mockup_player_explore.webp",
    mockupAlt: "Turfzo explore screen for filtering verified local sports venues",
  },
  {
    num: "02",
    tag: "Live Calendar",
    title: "Pick 1–4h Slots or Join Waitlist",
    desc: "View real-time hourly availability up to 7 days ahead with dynamic peak/off-peak rates. If a slot is taken, join the auto-waitlist for a 10-minute priority alert when someone cancels.",
    icon: Calendar,
    mockup: "/images/app-screens/mockups/mockup_player_slot_selected.webp",
    mockupAlt: "Turfzo real-time slot picker across morning, evening, and night hours",
  },
  {
    num: "03",
    tag: "Secure Pay",
    title: "Apply Promo Codes & Lock for 7 Minutes",
    desc: "Apply valid venue promo codes, review the base rate plus 5% service fee upfront, and reserve with a 7-minute checkout lock via Cashfree UPI, Card, Netbanking, or Pay-at-Venue.",
    icon: CreditCard,
    mockup: "/images/app-screens/mockups/mockup_player_turf_details.webp",
    mockupAlt: "Turfzo venue pricing and transparent checkout summary",
  },
  {
    num: "04",
    tag: "Game Day",
    title: "Scan QR Gate Pass & Manage Anytime",
    desc: "Get automated 24h and 2h pre-match reminders and check in with your digital QR ticket. Plans shift? Reschedule future slots or cancel with an instant refund preview.",
    icon: QrCode,
    mockup: "/images/app-screens/mockups/mockup_player_booking_pass_qr.webp",
    mockupAlt: "Turfzo digital QR entry gate pass for confirmed bookings",
  },
];

export default function HowItWorks() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STEPS[activeIdx];

  return (
    <section
      id="how-it-works"
      className="py-20 sm:py-28 bg-surface border-t border-border-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-2xl mb-12 sm:mb-14">
          <span className="text-xs font-semibold tracking-wider uppercase text-brand-lime">
            How It Works
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main mt-2">
            From search to kickoff in 4 linear steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted font-sans">
            The same live booking flow on both the web platform and mobile app — zero phone calls or manual registers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Interactive 4-Step Stack */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeIdx === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "w-full text-left flex items-start gap-4 sm:gap-5 p-4 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-bg border-brand-lime shadow-sm"
                      : "bg-bg/50 border-border-default hover:border-border-strong",
                  )}
                >
                  <div
                    className={cn(
                      "w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-colors",
                      isActive
                        ? "bg-brand-lime text-white dark:text-black border-brand-lime"
                        : "bg-surface text-brand-lime border-border-default",
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-brand-lime font-bold">
                        {step.num}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-elevated text-text-muted border border-border-subtle">
                        {step.tag}
                      </span>
                    </div>
                    <h3 className="font-sans text-base sm:text-lg font-bold text-text-main">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans mt-1">
                      {step.desc}
                    </p>
                  </div>
                </button>
              );
            })}

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-6 py-3 rounded-xl transition-all duration-200 text-sm shadow-sm cursor-pointer"
              >
                Explore Booking Flow
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 border border-border-default hover:border-border-strong text-text-main font-sans font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                Read Detailed Guide
              </Link>
            </div>
          </div>

          {/* Right: Device Mockup Matching Selected Step */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-[260px] sm:w-[295px] aspect-[600/1220] select-none">
              <Image
                src={current.mockup}
                alt={current.mockupAlt}
                width={600}
                height={1220}
                className="w-full h-auto drop-shadow-2xl rounded-[2rem]"
              />
            </div>
            <span className="mt-3 text-xs font-mono text-text-muted text-center">
              Step {current.num} · {current.tag}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
