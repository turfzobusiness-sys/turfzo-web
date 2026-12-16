import Link from "next/link";
import { ArrowRight } from "lucide-react";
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

export default function HomeSeoContent() {
  return (
    <section
      id="turf-booking"
      className="py-16 sm:py-20 bg-bg border-t border-border-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-brand-text">
              Booking &amp; Partner FAQs
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main mt-2">
              Questions before kickoff?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-muted font-sans leading-relaxed max-w-md">
              Clear answers on how hourly booking, transparent 5% checkout fees, waitlists, rescheduling, refunds, and ₹0/month venue onboarding work on Turfzo.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/explore"
                className="inline-flex items-center justify-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
              >
                Explore Booking Flow
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/owners"
                className="inline-flex items-center justify-center gap-2 border border-border-default hover:border-border-strong text-text-main font-sans font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
              >
                Partner With Turfzo
              </Link>
            </div>

            <div className="mt-7 pt-6 border-t border-border-default flex flex-col gap-2.5">
              <Link
                href="/how-it-works"
                className="text-sm font-sans font-semibold text-text-main hover:text-brand-text transition-colors w-fit"
              >
                How booking works (Player &amp; Owner guide)
              </Link>
              <Link
                href="/refund-policy"
                className="text-sm font-sans font-semibold text-text-main hover:text-brand-text transition-colors w-fit"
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
