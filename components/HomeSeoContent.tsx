import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  MapPin,
  Wallet,
} from "lucide-react";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { LAUNCH_CITIES } from "@/lib/launch-cities";

export const HOME_FAQ_ITEMS = [
  {
    question: "How do I book a turf online?",
    answer:
      "Open the explore page, select your city and sport, pick a 1 to 4 hour slot from the live 7-day calendar, apply any promo code, and pay via Cashfree UPI, cards, net banking, or Pay at Venue. Confirmed bookings issue an instant QR gate pass.",
  },
  {
    question: "What fee does Turfzo charge players at checkout?",
    answer:
      "Each venue sets its own hourly slot rate (with dynamic off-peak or peak rules). Turfzo adds a single flat 5% service fee shown upfront before you pay — no surprise charges at the ground.",
  },
  {
    question: "What if my preferred slot is full or plans change?",
    answer:
      "On sold-out slots you can join the waitlist and get a 10-minute priority checkout offer automatically if a booking cancels. You can also self-reschedule future bookings from My Bookings or cancel for a 100% slot refund 24+ hours ahead (50% between 6–24 hours; the 5% service fee is retained).",
  },
  {
    question: "Which cities is Turfzo launching in?",
    answer: `Turfzo is launching city by city across ${LAUNCH_CITIES.length} Indian hubs: ${LAUNCH_CITIES.map((c) => c.label).join(", ")}. Founding venue onboarding is open right now — check Explore for approved venues or contact us to bring Turfzo to your locality.`,
  },
  {
    question: "How do venue owners list their turf before launch?",
    answer:
      "Register free at turfzo.app/owners, finish the 4-step setup (Business Profile, Venue Gallery & Hours, Bank/UPI Payout, and Submit), and get ready for launch day. Listing costs ₹0 per month; owners keep 95% of online bookings and pay ₹0 fee on walk-in cash bookings.",
  },
];

const BENEFITS = [
  {
    icon: MapPin,
    title: "Built for local discovery",
    description:
      "Filter grounds across 9 launch cities by sport, floodlights, indoor surface, parking, and open hours.",
  },
  {
    icon: Wallet,
    title: "Clear upfront breakdown",
    description:
      "See the hourly rate, venue promo code savings, and flat 5% platform fee before you confirm.",
  },
  {
    icon: CalendarCheck,
    title: "Atomic holds & auto-waitlists",
    description:
      "7-minute checkout slot lock prevents double bookings, plus 10-minute priority waitlist offers on cancellations.",
  },
  {
    icon: Building2,
    title: "Built for arena owners",
    description:
      "Full Web Console + Android App: slot calendar, dynamic pricing, bulk blocks, Story Slot Posters, and 24h payouts.",
  },
];

export default function HomeSeoContent() {
  return (
    <section
      id="turf-booking"
      className="py-20 sm:py-24 bg-bg border-t border-border-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold tracking-wider uppercase text-brand-lime">
            Platform Overview
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main mt-2">
            Real-time turf booking &amp; venue software across India
          </h2>
          <p className="mt-4 text-sm sm:text-base text-text-muted font-sans leading-relaxed">
            Turfzo connects players and verified sports venues across football, cricket, badminton, tennis, and multipurpose arenas. As we prepare for city-by-city public launch, founding facility owners can onboard early at ₹0 monthly cost and players can preview live booking flows right on the web.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {BENEFITS.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="rounded-xl border border-border-default bg-surface p-5"
              >
                <div className="w-10 h-10 rounded-lg bg-bg border border-border-default flex items-center justify-center">
                  <Icon className="w-4 h-4 text-brand-lime" />
                </div>
                <h3 className="font-sans font-bold text-sm text-text-main mt-4">
                  {benefit.title}
                </h3>
                <p className="font-sans text-xs text-text-muted leading-relaxed mt-2">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Link
            href="/explore"
            className="inline-flex items-center justify-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            Explore Booking Flow
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/owners"
            className="inline-flex items-center justify-center gap-2 border border-border-default hover:border-border-strong text-text-main font-sans font-semibold px-6 py-3 rounded-xl text-sm transition-colors"
          >
            Partner With Turfzo
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 mt-20">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-brand-lime">
              Booking &amp; Partner FAQs
            </span>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-text-main mt-2">
              Questions before launch?
            </h2>
            <p className="mt-3 text-sm text-text-muted font-sans leading-relaxed">
              Clear answers on how hourly booking, refunds, waitlists, rescheduling, and venue onboarding work on Turfzo.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href="/how-it-works"
                className="text-sm font-sans font-semibold text-text-main hover:text-brand-lime transition-colors"
              >
                How booking works (Player &amp; Owner guide)
              </Link>
              <Link
                href="/owners"
                className="text-sm font-sans font-semibold text-text-main hover:text-brand-lime transition-colors"
              >
                Turfzo Partner OS for Facility Owners
              </Link>
              <Link
                href="/refund-policy"
                className="text-sm font-sans font-semibold text-text-main hover:text-brand-lime transition-colors"
              >
                Refund &amp; cancellation policy
              </Link>
            </div>
          </div>
          <FaqAccordion items={HOME_FAQ_ITEMS} />
        </div>
      </div>
    </section>
  );
}
