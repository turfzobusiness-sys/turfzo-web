import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Users,
  ScanLine,
  MapPin,
  Calendar,
  BarChart3,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { Header } from "@/components/ui/header-2";
import Footer from "@/components/Footer";
import {
  HowToSchema,
  FAQPageSchema,
  BreadcrumbListSchema,
} from "@/lib/schema";

const howToSteps = [
  {
    name: "Search & Discover",
    text: "Find verified pitches near you that support your sport, format, and timing. Filter by floodlights, parking, and amenities.",
  },
  {
    name: "Select Date & Time Slot",
    text: "Choose your preferred date and available time slot from live facility calendars—or join an auto-waitlist (10-minute priority window) when prime hours are full.",
  },
  {
    name: "Apply Promo & Pay Online",
    text: "Apply eligible promo codes, lock your slot with a 7-minute checkout hold, and pay via Cashfree (UPI, cards, net banking) or Cash at Venue where enabled.",
  },
  {
    name: "Show Up, Play & Stay Notified",
    text: "Receive automated 24-hour and 2-hour reminders, scan your instant booking QR pass at the gate, or self-reschedule eligible bookings before play.",
  },
];

const faqItems = [
  {
    question: "How do I book a turf on Turfzo?",
    answer:
      "Visit turfzo.app/explore, select your city, browse available turfs, choose your date and time slot, and complete payment online. Your booking is confirmed instantly with a QR code ticket pass.",
  },
  {
    question: "How much does turf booking cost?",
    answer:
      "Turf booking prices in India typically range from ₹500 to ₹2,000 per hour depending on the city, sport, and facilities. Each venue sets its own hourly rate shown upfront on its listing.",
  },
  {
    question: "Can I cancel my booking?",
    answer:
      "Yes. Cancel 24+ hours before the slot for a full refund of the slot price, 6–24 hours before for a 50% refund. Cancellations under 6 hours are non-refundable. The service fee is retained in every case.",
  },
  {
    question: "How do promo codes, checkout holds, and waitlists work?",
    answer:
      "At checkout, you can apply valid promo codes and hold your slot for 7 minutes while paying via Cashfree (UPI, card, or net banking) or Cash at Venue where enabled. A transparent 5% platform service fee applies to cover checkout security and instant confirmations. If a prime slot is full, join the auto-waitlist to get a 10-minute priority claim alert if it opens up.",
  },
  {
    question: "What sports and launch cities are supported on Turfzo?",
    answer:
      "Turfzo supports football, cricket, badminton, tennis, and multipurpose sports venues across our 9 pre-launch cities: Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, and Chhatrapati Sambhajinagar (Aurangabad).",
  },
  {
    question: "Is online payment safe on Turfzo?",
    answer:
      "Yes, Turfzo uses Cashfree for payment processing, supporting UPI, credit cards, debit cards, and net banking.",
  },
  {
    question: "Do I need to download the app to book?",
    answer:
      "You can browse all verified venues, live hourly calendars, and upfront pricing directly on turfzo.app in any browser, and complete slot bookings cleanly in the Turfzo Android app.",
  },
  {
    question: "What happens if it rains on my booking day?",
    answer:
      "For outdoor turfs where weather prevents play, the venue may approve a reschedule from My Bookings, or you can cancel under the standard policy: full refund of the slot price (service fee is non-refundable) 24+ hours before the slot, 50% up to 6 hours before, and no refund within 6 hours. Indoor turfs are not affected by weather.",
  },
];

const playerFlow = [
  {
    num: "01",
    icon: Compass,
    title: "Search & Discover",
    desc: "Find verified pitches near you that support your sport, match format, and timing. Filter by floodlights, parking, indoor courts, and amenities.",
    tag: "Discover",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_player_explore.webp"
          alt="Turfzo app Explore screen — search and discover verified turfs near you"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
  {
    num: "02",
    icon: Calendar,
    title: "Select Date & Time Slot",
    desc: "Choose your preferred date and available hour from real-time availability. Check live slot pricing, evening peak hours, and lock your spot instantly.",
    tag: "Slot Select",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_player_slot_selected.webp"
          alt="Turfzo app Slot Selection screen — live availability grid with time slot picker"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
  {
    num: "03",
    icon: Users,
    title: "Lock Slot & Pay Securely",
    desc: "Apply eligible promo codes, hold the slot for 7 minutes, and complete checkout via Cashfree UPI, cards, net banking, or Cash at Venue—backed by a transparent 5% service fee.",
    tag: "7-Min Hold",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_player_turf_details.webp"
          alt="Turfzo app Turf Details screen — venue info, pricing, and booking summary"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
  {
    num: "04",
    icon: ScanLine,
    title: "Show Up & Play",
    desc: "Access the pitch by showing your digital QR booking pass at the ground entrance. Your slot is reserved under your name with zero overlap.",
    tag: "Access Pass",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_player_booking_pass_qr.webp"
          alt="Turfzo app Booking Pass — QR code gate entry pass for the reserved slot"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
];

const ownerFlow = [
  {
    num: "01",
    icon: MapPin,
    title: "List Venue Showcase",
    desc: "List your venue with photographs, turf surface specifications, location pin, amenities, and available sports courts in minutes.",
    tag: "Setup",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_owner_my_turfs.webp"
          alt="Turfzo Owner App — Venue management showcase"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
  {
    num: "02",
    icon: Calendar,
    title: "Manage Slots & Rates",
    desc: "Set operating hours, peak evening or weekend rates, and block recurring coaching or walk-in hours to eliminate double bookings.",
    tag: "Controls",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_owner_slot_calendar.webp"
          alt="Turfzo Owner App — Live Slot Calendar and schedule locks"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
  {
    num: "03",
    icon: BarChart3,
    title: "Track Payouts & Occupancy",
    desc: "Track completed bookings, utilization trends, and settlements from your owner dashboard. Owners keep 95% of every slot booking.",
    tag: "Analytics",
    visual: (
      <div className="relative w-[260px] sm:w-[285px] mx-auto select-none group">
        <div className="absolute -inset-4 bg-brand-lime/[0.04] rounded-[3rem] blur-2xl pointer-events-none group-hover:bg-brand-lime/[0.08] transition-colors duration-500" />
        <Image
          src="/images/app-screens/mockups/mockup_owner_earnings.webp"
          alt="Turfzo Owner App — Earnings ledger and direct 24h settlements"
          width={600}
          height={1220}
          className="w-full h-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] rounded-[2.2rem] transition-transform duration-500 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 260px, 285px"
        />
      </div>
    ),
  },
];

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-main">
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://turfzo.app" },
          { name: "How It Works", url: "https://turfzo.app/how-it-works" },
        ]}
      />
      <HowToSchema
        name="How to Book a Turf on Turfzo"
        description="Book a football turf, cricket ground, or sports venue in 2 minutes on Turfzo. Search, select your slot, pay online, and show up to play."
        totalTime="PT2M"
        steps={howToSteps}
      />
      <FAQPageSchema items={faqItems} />

      <Header />

      <main className="flex-grow pt-24 pb-20 relative">
        <div className="max-w-7xl mx-auto px-6 md:px-8 w-full relative z-10">
          {/* Page Hero Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-text-main mt-4 leading-tight tracking-tight">
              Discover How <span className="text-brand-lime">Turfzo Works</span>
            </h1>
            <p className="mt-4 text-text-muted text-sm sm:text-base font-sans max-w-xl mx-auto leading-relaxed">
              Book a turf in 2 minutes. Search for available venues near you,
              select your time slot, pay online, and show up to play. No phone
              calls, no hassle.
            </p>

            {/* Anchor Pills — both sections remain SSR-visible */}
            <div className="mt-8 inline-flex justify-center bg-elevated border border-border-default p-1 rounded-lg gap-1">
              <a
                href="#for-players"
                className="font-sans font-semibold text-xs px-5 py-2.5 rounded-md bg-surface text-brand-lime shadow-sm border border-border-subtle transition-all"
              >
                For Players
              </a>
              <a
                href="#for-owners"
                className="font-sans font-semibold text-xs px-5 py-2.5 rounded-md text-text-main hover:text-brand-lime transition-all"
              >
                For Turf Owners
              </a>
            </div>
          </div>

          {/* SECTION 1: PLAYER FLOW */}
          <section id="for-players" className="max-w-5xl mx-auto mb-24 scroll-mt-24">
            <div className="mb-12 text-center sm:text-left">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-lime">
                For Players
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight mt-1">
                From search to kickoff in 4 steps
              </h2>
            </div>

            <div className="space-y-20">
              {playerFlow.map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={step.num}
                    className={`flex flex-col gap-10 lg:gap-16 items-center justify-between ${
                      isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className="w-full lg:w-[50%] space-y-4 text-left">
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-sm font-bold text-brand-lime tracking-wide">
                          {step.num}
                        </span>
                        <span className="text-[9px] font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded bg-elevated text-text-muted border border-border-subtle">
                          {step.tag}
                        </span>
                      </div>
                      <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight leading-tight">
                        {step.title}
                      </h3>
                      <p className="font-sans text-sm sm:text-base text-text-muted leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                    <div className="w-full lg:w-[40%] flex items-center justify-center">
                      {step.visual}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex flex-wrap gap-3 justify-center sm:justify-start">
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold text-sm px-6 py-3 rounded-xl transition-all"
              >
                Explore Live Turfs <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/sports/football"
                className="inline-flex items-center gap-2 bg-surface border border-border-default hover:border-border-strong text-text-main font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                Football Turfs
              </Link>
              <Link
                href="/sports/cricket"
                className="inline-flex items-center gap-2 bg-surface border border-border-default hover:border-border-strong text-text-main font-sans font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                Box Cricket
              </Link>
            </div>
          </section>

          {/* SECTION 2: OWNER FLOW */}
          <section
            id="for-owners"
            className="max-w-5xl mx-auto mb-24 pt-16 border-t border-border-default scroll-mt-24"
          >
            <div className="mb-12 text-center sm:text-left">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-lime">
                For Turf Owners
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight mt-1">
                List your turf and automate bookings in 3 steps
              </h2>
            </div>

            <div className="space-y-20">
              {ownerFlow.map((step, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={step.num}
                    className={`flex flex-col gap-10 lg:gap-16 items-center justify-between ${
                      isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className="w-full lg:w-[50%] space-y-4 text-left">
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-sm font-bold text-brand-lime tracking-wide">
                          {step.num}
                        </span>
                        <span className="text-[9px] font-sans font-semibold tracking-wider uppercase px-2 py-0.5 rounded bg-elevated text-text-muted border border-border-subtle">
                          {step.tag}
                        </span>
                      </div>
                      <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight leading-tight">
                        {step.title}
                      </h3>
                      <p className="font-sans text-sm sm:text-base text-text-muted leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                    <div className="w-full lg:w-[40%] flex items-center justify-center">
                      {step.visual}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex flex-wrap gap-3 justify-center sm:justify-start">
              <Link
                href="/owners"
                className="inline-flex items-center gap-2 bg-text-main hover:bg-text-main/90 text-bg font-sans font-bold text-sm px-6 py-3 rounded-xl transition-all"
              >
                For Turf Owners <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto px-6 md:px-8 mt-20 border-t border-border-default pt-20">
            <h2 className="font-sans font-extrabold text-3xl text-text-main tracking-tight mb-10 text-center">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-border-default">
              {faqItems.map((item) => (
                <details
                  key={item.question}
                  className="py-5 group cursor-pointer"
                >
                  <summary className="font-sans font-bold text-sm sm:text-base text-text-main cursor-pointer list-none flex items-center justify-between focus:outline-none select-none">
                    <span>{item.question}</span>
                    <ChevronDown className="w-4 h-4 text-text-muted group-open:rotate-180 transition-transform duration-300" />
                  </summary>
                  <p className="mt-3 text-xs sm:text-sm text-text-muted font-sans leading-relaxed max-w-2xl pr-4">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
