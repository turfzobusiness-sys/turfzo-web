import Link from "next/link";
import { Search, Calendar, CreditCard, QrCode, ArrowRight } from "lucide-react";

const STEPS = [
  {
    num: "01",
    tag: "Discover",
    title: "Search Verified Arenas",
    desc: "Filter grounds by sport, city, operating hours, floodlights, parking, and verified player ratings.",
    icon: Search,
  },
  {
    num: "02",
    tag: "Live Calendar",
    title: "Pick 1–4h Slots or Waitlist",
    desc: "Check live hourly availability up to 7 days ahead or join an auto-waitlist for 10-min cancellation holds.",
    icon: Calendar,
  },
  {
    num: "03",
    tag: "Secure Pay",
    title: "Lock Slot for 7 Minutes",
    desc: "Apply venue promo codes, review the flat 5% service fee upfront, and pay via UPI, Card, or Pay-at-Venue.",
    icon: CreditCard,
  },
  {
    num: "04",
    tag: "Game Day",
    title: "Scan QR Gate Pass",
    desc: "Get automated 24h and 2h reminders, check in with your digital QR pass, or reschedule anytime.",
    icon: QrCode,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 bg-bg border-t border-border-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-wider uppercase text-brand-text">
              How It Works
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main mt-2">
              From search to kickoff in 4 linear steps
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-text-muted font-sans">
              Live hourly inventory across web and mobile—no phone calls or manual registers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-5 py-2.5 rounded-xl transition-colors text-sm shadow-sm"
            >
              Explore Booking Flow
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 border border-border-default hover:border-border-strong text-text-main font-sans font-semibold px-4 py-2.5 rounded-xl text-sm transition-colors"
            >
              Read Guide
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-xl border border-border-default bg-surface p-5 sm:p-6 transition-colors hover:border-border-strong"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-bg border border-border-default text-brand-text flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-brand-text tracking-wider">
                      {step.num} · {step.tag.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-sans text-base font-bold text-text-main">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans mt-2">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
