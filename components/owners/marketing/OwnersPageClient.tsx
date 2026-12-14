"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Calendar,
  TrendingUp,
  Trophy,
  Users,
  Building2,
  Tag,
  Wallet,
  Clock,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  MapPin,
  X,
  Zap,
  CreditCard,
  Share2,
  BellRing,
  Smartphone,
  Monitor,
  Loader2,
  Send,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Header } from "@/components/ui/header-2";
import Footer from "@/components/Footer";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { isTurnstileConfigured } from "@/lib/turnstile";
import { LAUNCH_CITIES } from "@/lib/launch-cities";
import { convexClient } from "@/lib/convex";
import { useAuth } from "@/lib/auth-context";
import { getErrorMessage } from "@/lib/errors";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { OWNER_FAQS } from "./owner-data";

const PLATFORM_OWNER_RATE = 0.95;

function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    const startVal = prevValueRef.current;
    const endVal = value;
    if (startVal === endVal) return;

    const duration = 350;
    const startTime = performance.now();
    let frameId = 0;

    function step(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startVal + (endVal - startVal) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        prevValueRef.current = endVal;
      }
    }
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <span className={className}>
      {prefix}
      {displayValue.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

const ONBOARDING_STEPS = [
  {
    step: "01",
    tag: "Step 1 of 4",
    title: "Business Profile & Tax Credentials",
    desc: "Enter your legal business name, phone number, city, and optional GST/PAN details. Your draft auto-saves at every step so you can finish anytime.",
    icon: Building2,
  },
  {
    step: "02",
    tag: "Step 2 of 4",
    title: "Venue Setup, Amenities & Hours",
    desc: "Upload venue photos, drop your GPS map pin, select sports & amenities, and configure daytime, overnight (e.g. 6 PM–2 AM), or 24-hour operating schedules.",
    icon: MapPin,
  },
  {
    step: "03",
    tag: "Step 3 of 4",
    title: "Bank Account & UPI Payout Route",
    desc: "Link your verified UPI ID or Bank Account (account number + IFSC) so 95% online booking settlements transfer cleanly via 24h payouts.",
    icon: Wallet,
  },
  {
    step: "04",
    tag: "Step 4 of 4",
    title: "Review, Approval (2–4h) & Launch Ready",
    desc: "Submit for quick verification. Once approved, configure dynamic pricing, promo codes, and Story Slot Posters so your arena goes live on launch day.",
    icon: ShieldCheck,
  },
];

interface FeaturePillar {
  id: string;
  label: string;
  badge: string;
  icon: React.ElementType;
  headline: string;
  description: string;
  points: string[];
  visualType: "mockup" | "phone-raw" | "slot-poster";
  src?: string;
  alt?: string;
}

const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: "calendar",
    label: "Live Calendar & Walk-Ins",
    badge: "01 · Calendar & Operations",
    icon: Calendar,
    headline: "Atomic slot locks with ₹0-fee walk-in cash sync.",
    description:
      "Server-enforced overlap checks keep web and Android bookings in sync. Log offline cash guests at ₹0 Turfzo commission while locking inventory against double bookings.",
    points: [
      "Server-enforced 7-minute checkout holds prevent overlapping player checkouts",
      "Record walk-in cash bookings with ₹0 online commission deducted",
      "Supports daytime, overnight (e.g. 6 PM – 2 AM), and 24-hour schedules",
      "Choose instant auto-approve or manual review per booking in Settings",
    ],
    visualType: "mockup",
    src: "/images/app-screens/mockups/mockup_owner_slot_calendar.webp",
    alt: "Turfzo Owner App slot calendar showing locked slots and availability",
  },
  {
    id: "bulk-block",
    label: "Multi-Turf Bulk Blocking",
    badge: "02 · Multi-Venue Control",
    icon: Layers,
    headline: "Block academies, events, and maintenance across arenas in seconds.",
    description:
      "Manage up to 2 approved venues under one partner account. Block single hours on mobile or sweep entire date ranges across your pitches from one control panel.",
    points: [
      "Block full-day holidays or custom hour windows for coaching batches",
      "Categorize holds: Coaching Academy, Maintenance, Private Event, or Holiday",
      "Instant multi-turf date-range sync across both Android app and Web Console",
      "View side-by-side utilization and bookings across both listed venues",
    ],
    visualType: "phone-raw",
    src: "/images/app-screens/owner/04_owner_block_slot_modal.webp",
    alt: "Turfzo Partner bulk slot blocking screen for coaching and maintenance",
  },
  {
    id: "pricing",
    label: "Dynamic Pricing & Promos",
    badge: "03 · Revenue Yield",
    icon: Tag,
    headline: "Surge peak weekends, fill quiet mornings, and launch promo codes.",
    description:
      "Replace flat rates with automated time-of-day pricing rules and custom discount codes validated server-side at checkout.",
    points: [
      "Target exact days of the week and time ranges (e.g. 6–10 AM off-peak discounts)",
      "Apply percentage adjustments, flat rupee boosts, or custom promo codes",
      "Configure percentage (up to 90%) or flat promo discounts with caps & expiry",
      "Track real-time rule priorities so checkout totals always stay predictable",
    ],
    visualType: "mockup",
    src: "/images/app-screens/mockups/mockup_owner_dynamic_pricing.webp",
    alt: "Turfzo Partner dynamic pricing rules and promo configuration",
  },
  {
    id: "posters",
    label: "Story Posters & Waitlists",
    badge: "04 · Organic Fill Engine",
    icon: Share2,
    headline: "Turn WhatsApp Status & cancellations into confirmed bookings.",
    description:
      "Export branded 1080×1920 open-slot Story posters straight from the app with deep links directly into checkout — while automated waitlists backfill cancelled hours automatically.",
    points: [
      "1-tap 9:16 poster export sized cleanly for Instagram Stories & WhatsApp Status",
      "Embedded booking QR + deep link drops players onto that exact open time slot",
      "When a booking cancels, waitlisted players get a 10-minute priority offer",
      "Convert your existing WhatsApp player groups without ad spend",
    ],
    visualType: "slot-poster",
  },
  {
    id: "analytics",
    label: "Forecasts & 24h Payouts",
    badge: "05 · Finance & Intelligence",
    icon: Wallet,
    headline: "95% net revenue share, forward forecasts, and 24-hour settlements.",
    description:
      "Stop reconciling UPI screenshots. Track gross revenue, next-month projections, peak demand hours, and withdraw directly to your registered UPI ID or Bank Account.",
    points: [
      "Flat 5% platform fee on completed online bookings — owners keep 95%",
      "Next-month, quarter & annual revenue forecasts with peak day/hour breakdowns",
      "1-tap payout requests to registered UPI ID or NEFT/IMPS Bank Account (24h SLA)",
      "Transparent ledger distinguishing net online earnings, withdrawals & refunds",
    ],
    visualType: "mockup",
    src: "/images/app-screens/mockups/mockup_owner_analytics.webp",
    alt: "Turfzo Partner analytics, utilization trends, and revenue forecasts",
  },
  {
    id: "crm",
    label: "CRM, Reminders & Cups",
    badge: "06 · Retention & Community",
    icon: Users,
    headline: "Keep players returning with auto-segmentation, reminders & knockout cups.",
    description:
      "Know your top squads, cut no-shows with automated reminders, reply to verified player reviews, and host online-paid knockout tournaments.",
    points: [
      "Automatic customer tiers (VIP, Loyal, Regular, New, At-Risk, Inactive) + custom tags",
      "Configurable 24h & 2h pre-match push reminders plus post-game review prompts",
      "Verified-only review management with public owner replies and abuse reporting",
      "Single-elimination tournament bracket builder with automatic byes & REG-XXXXXX QR passes",
    ],
    visualType: "phone-raw",
    src: "/images/app-screens/owner/19_owner_customer_segments.webp",
    alt: "Turfzo Partner customer segmentation CRM screen showing VIP and Loyal players",
  },
];

const COMPARISON_ITEMS = [
  {
    category: "Slot Bookings",
    icon: Calendar,
    manualTitle: "WhatsApp & Paper Double Bookings",
    manualDesc: "Two groups show up for the same 8 PM slot because gate staff forgot to sync a phone call with a paper notebook.",
    turfzoTitle: "Server-Enforced Atomic Slot Locks",
    turfzoDesc: "Every checkout locks the window for 7 minutes and syncs across Web Console and Android in real time.",
    badge: "Zero Overlap",
  },
  {
    category: "Walk-In & Academy Holds",
    icon: Clock,
    manualTitle: "Manual Diary Blocks & Margin Worries",
    manualDesc: "Skepticism about commissions on your existing regulars or forgotten maintenance/coaching holds.",
    turfzoTitle: "₹0 Walk-In Sync & Bulk Blocking",
    turfzoDesc: "Log offline cash walk-ins at ₹0 commission and sweep entire date ranges across arenas for coaching or maintenance.",
    badge: "₹0 Walk-In Fee",
  },
  {
    category: "Off-Peak & Cancellations",
    icon: TrendingUp,
    manualTitle: "Empty Mornings & Last-Minute Gaps",
    manualDesc: "Flat rates leave morning hours idle, and cancellations stay unbooked unless staff spam groups manually.",
    turfzoTitle: "Dynamic Pricing, Story Posters & Waitlists",
    turfzoDesc: "Discount quiet mornings automatically, share 9:16 slot posters on WhatsApp Status, and auto-offer cancelled slots.",
    badge: "Auto-Backfill",
  },
  {
    category: "Payments & Ledgers",
    icon: Wallet,
    manualTitle: "Screenshot Checks & Cash Reconciliation",
    manualDesc: "Checking UPI screenshots at the floodlight switchboard and manually totaling registers each night.",
    turfzoTitle: "Upfront Cashfree Pay & 24h Settlements",
    turfzoDesc: "95% net online earnings tracked cleanly per turf with 1-tap UPI/Bank payout requests within 24 hours.",
    badge: "95% Online Share",
  },
  {
    category: "Tournaments",
    icon: Trophy,
    manualTitle: "Whiteboard Draws & Scattered Entry Fees",
    manualDesc: "Tracking captain transfers in group DMs and redrawing paper brackets when odd team counts register.",
    turfzoTitle: "Knockout Fixtures & Online Entry Passes",
    turfzoDesc: "Collect fees via Cashfree, issue REG-XXXXXX QR captain passes, and generate single-elimination brackets with automatic byes.",
    badge: "Single-Elim Brackets",
  },
];

function StoryPosterMockupCard() {
  return (
    <div className="w-[270px] sm:w-[295px] rounded-[2rem] bg-[#0F120F] border-2 border-brand-lime/40 p-5 shadow-2xl text-white font-sans select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Image src="/turfzo_mascot.svg" alt="Turfzo" width={22} height={22} />
          <span className="font-bold text-sm tracking-tight">
            turf<span className="text-[#7AE026]">zo</span>
          </span>
        </div>
        <span className="text-[9px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#7AE026]/15 text-[#7AE026] border border-[#7AE026]/30">
          9:16 Story Poster
        </span>
      </div>

      <div className="mt-4">
        <p className="text-[10px] font-mono uppercase tracking-wider text-[#7AE026]">
          Open Slots Tonight
        </p>
        <h4 className="text-base font-extrabold mt-0.5 leading-tight">
          Your Arena Name
        </h4>
        <p className="text-[11px] text-white/65 mt-0.5">
          7v7 Football · Floodlights · Parking
        </p>
      </div>

      <div className="mt-4 space-y-2">
        {[
          { time: "06:00 PM – 07:00 PM", price: "₹1,200" },
          { time: "08:00 PM – 09:00 PM", price: "₹1,500" },
          { time: "10:00 PM – 11:00 PM", price: "₹1,100" },
        ].map((slot) => (
          <div
            key={slot.time}
            className="flex items-center justify-between rounded-lg bg-[#181C18] border border-white/10 px-3 py-2 text-xs"
          >
            <span className="font-semibold text-white/90">{slot.time}</span>
            <span className="font-mono font-bold text-[#7AE026]">{slot.price}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl bg-[#202620] border border-[#7AE026]/30 p-3 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[10px] font-bold text-[#7AE026] uppercase tracking-wider">
            Direct Checkout Link
          </span>
          <span className="block text-[11px] text-white/80 leading-snug mt-0.5">
            Share to WhatsApp Status or IG Story — players tap straight into that hour.
          </span>
        </div>
      </div>
    </div>
  );
}

export default function OwnersPageClient({
  liveVenueCount = 0,
}: {
  liveVenueCount?: number;
}) {
  const router = useRouter();
  const { firebaseUser } = useAuth();

  const [activePillarIdx, setActivePillarIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);

  useEffect(() => {
    if (isStepPaused) return;
    const interval = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % ONBOARDING_STEPS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isStepPaused]);

  // Revenue Estimator state
  const [courtCount, setCourtCount] = useState(2);
  const [hourlyPrice, setHourlyPrice] = useState(1200);
  const [onlineHoursPerDay, setOnlineHoursPerDay] = useState(5);
  const [walkInHoursPerDay, setWalkInHoursPerDay] = useState(2);

  // Sticky CTA
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  useEffect(() => {
    const handleScroll = () => setShowStickyCTA(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Partner Callback Lead Form
  const [leadName, setLeadName] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [leadPhone, setLeadPhone] = useState("");
  const [leadVenueName, setLeadVenueName] = useState("");
  const [leadCity, setLeadCity] = useState(LAUNCH_CITIES[0]?.label ?? "Mumbai");
  const [leadNotes, setLeadNotes] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [leadSubmitting, setLeadSubmitting] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const turnstileEnforced = isTurnstileConfigured();

  const daysPerMonth = 30;
  const onlineMonthlyGross = courtCount * onlineHoursPerDay * daysPerMonth * hourlyPrice;
  const onlineOwnerTakeHome = Math.round(onlineMonthlyGross * PLATFORM_OWNER_RATE);
  const walkInMonthlyTotal = courtCount * walkInHoursPerDay * daysPerMonth * hourlyPrice;
  const totalMonthlyOwnerTakeHome = onlineOwnerTakeHome + walkInMonthlyTotal;
  const platformFeeTotal = onlineMonthlyGross - onlineOwnerTakeHome;

  const activePillar = FEATURE_PILLARS[activePillarIdx];
  const activeStep = ONBOARDING_STEPS[activeStepIdx];

  const handlePartnerInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (leadName.trim().length < 2) {
      toast.error("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(leadEmail.trim())) {
      toast.error("Please enter a valid business email.");
      return;
    }
    if (leadPhone.trim().length < 8) {
      toast.error("Please enter your phone / WhatsApp number.");
      return;
    }
    if (turnstileEnforced && !turnstileToken) {
      toast.error("Please complete the bot verification check.");
      return;
    }

    setLeadSubmitting(true);
    try {
      const messageBody = [
        `Founding Venue Partner Callback Request`,
        `Venue / Complex: ${leadVenueName.trim() || "Not specified"}`,
        `City: ${leadCity}`,
        `Phone / WhatsApp: ${leadPhone.trim()}`,
        `Notes: ${leadNotes.trim() || "Interested in pre-launch onboarding walkthrough."}`,
      ].join("\n");

      await convexClient.action(
        "contact:submitContact",
        {
          name: leadName.trim(),
          email: leadEmail.trim(),
          subject: "List a Venue (Turf Owner) — Founding Partner Callback",
          message: messageBody,
          ...(turnstileToken ? { turnstileToken } : {}),
        },
        firebaseUser ? await firebaseUser.getIdToken() : undefined,
      );
      setLeadSubmitted(true);
      setTurnstileToken("");
      toast.success("Callback request received! Our partner onboarding team will reach out.");
    } catch (err) {
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
      toast.error(
        getErrorMessage(err, "Failed to submit inquiry. Please try again."),
      );
    } finally {
      setLeadSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-main selection:bg-brand-lime selection:text-white dark:selection:text-black">
      <Header />

      <main className="flex-grow pt-20 sm:pt-24 pb-16 sm:pb-20">
        {/* ========================================================= */}
        {/* 1. HERO — Founding Partner Value Proposition             */}
        {/* ========================================================= */}
        <section className="relative px-4 sm:px-6 md:px-12 lg:px-20 max-w-7xl mx-auto w-full pt-10 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-16">
            <div className="flex-1 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-lime/10 border border-brand-lime/25 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse" />
                <span className="text-[11px] sm:text-xs font-mono font-bold text-brand-lime uppercase tracking-wider">
                  Founding Partner Launch Cohort Open
                </span>
              </div>

              <h1 className="font-sans text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-7xl font-extrabold tracking-tight text-text-main leading-[1.05] mb-5 sm:mb-6">
                List Your Turf. <br className="hidden sm:block" />
                <span>Run Every Court From One System.</span>
              </h1>

              <p className="font-sans text-base sm:text-lg lg:text-xl text-text-muted leading-relaxed mb-8 sm:mb-10 max-w-xl">
                Onboard before public launch with ₹0 monthly subscription fees. Get live calendars, dynamic pricing, ₹0-fee walk-in cash tracking, Story Slot Posters, and 24-hour payouts synced across Web Console &amp; Android App.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-10 sm:mb-12">
                <button
                  onClick={() => router.push("/owners/register")}
                  className="group inline-flex items-center justify-center gap-2.5 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-7 sm:px-8 py-4 rounded-xl transition-all duration-200 text-sm sm:text-base shadow-sm cursor-pointer"
                >
                  Start Free 4-Step Setup
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5" />
                </button>

                <a
                  href="#partner-inquiry"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-surface text-text-main font-sans font-semibold px-5 sm:px-6 py-4 rounded-xl border border-border-default hover:border-border-strong transition-all duration-200 text-sm sm:text-base"
                >
                  Request Onboarding Callback
                </a>
              </div>

              {/* Verifiable Commercial Terms */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { value: "₹0", label: "Listing / Monthly Fee", highlight: true },
                  { value: "95%", label: "Online Share", highlight: false },
                  { value: "₹0", label: "Cash Walk-In Fee", highlight: true },
                  { value: "24h", label: "Payout SLA", highlight: false },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-surface border border-border-default rounded-xl p-3.5 text-center"
                  >
                    <div
                      className={cn(
                        "font-mono text-lg sm:text-xl font-bold",
                        stat.highlight ? "text-brand-lime" : "text-text-main",
                      )}
                    >
                      {stat.value}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-text-muted font-sans uppercase tracking-wider mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Owner App Dashboard Mockup */}
            <div className="w-full lg:w-[440px] shrink-0 min-w-0 flex flex-col items-center justify-center">
              <div className="relative w-[275px] sm:w-[315px] select-none">
                <Image
                  src="/images/app-screens/mockups/mockup_owner_dashboard.webp"
                  alt="Turfzo Owner App Dashboard showing bookings, earnings, and venue controls"
                  width={600}
                  height={1220}
                  className="w-full h-auto drop-shadow-2xl rounded-[2rem]"
                  priority
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-mono text-text-muted">
                <Smartphone className="w-3.5 h-3.5 text-brand-lime" />
                <span>Android App + Web Partner Console</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. CAPABILITY STRIP — Pre-Launch Truthful Signals         */}
        {/* ========================================================= */}
        <section className="py-8 sm:py-10 border-y border-border-default/50 bg-surface/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 lg:gap-10">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-secondary font-semibold">
                {liveVenueCount > 0
                  ? `${liveVenueCount} Founding Arena${liveVenueCount === 1 ? "" : "s"} Verified`
                  : "Built for Turf Facilities"}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {[
                  { label: `${LAUNCH_CITIES.length} Launch Cities`, icon: MapPin },
                  { label: "Up to 2 Venues / Account", icon: Building2 },
                  { label: "Atomic Double-Booking Locks", icon: ShieldCheck },
                  { label: "9:16 Story Slot Posters", icon: Share2 },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface border border-border-default"
                  >
                    <item.icon className="w-3.5 h-3.5 text-brand-lime shrink-0" />
                    <span className="text-[11px] sm:text-xs font-sans font-semibold text-text-main whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. CORE FACILITY BENEFITS                                 */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-28 border-b border-border-default/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="mb-10 sm:mb-14 max-w-2xl">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Why Onboard Before Launch
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Operational tools ready from Day One.
              </h2>
              <p className="font-sans text-text-muted text-sm sm:text-base mt-2 sm:mt-3 leading-relaxed">
                Start using Turfzo right now to organize walk-in schedules, block academy batches, share WhatsApp open-slot posters, and have every hour bookable online when your city launches.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative aspect-[3/2] rounded-xl overflow-hidden border border-border-default shadow-sm bg-surface">
                  <Image
                    src="/images/marketing/owners/venue-operations.webp"
                    alt="Sports turf facility operations and evening matchday readiness"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: Calendar,
                    title: "Live Slot Locks + Cash Sync",
                    desc: "Eliminate double bookings while keeping ₹0 commission on walk-in cash customers logged by staff.",
                  },
                  {
                    icon: Clock,
                    title: "Overnight & 24×7 Support",
                    desc: "Configure daytime hours, late-night slots past midnight (6 PM–2 AM), or 24-hour operations.",
                  },
                  {
                    icon: BellRing,
                    title: "Waitlists & No-Show Alerts",
                    desc: "Automated 24h & 2h pre-match player reminders plus 10-minute priority waitlist offers on cancellations.",
                  },
                  {
                    icon: Wallet,
                    title: "95% Payouts in 24 Hours",
                    desc: "Receive upfront Cashfree online payments and withdraw via UPI ID or Bank IFSC within 24 hours.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="p-4 sm:p-5 rounded-xl bg-surface border border-border-default"
                  >
                    <div className="w-8 h-8 rounded-lg bg-brand-lime/10 text-brand-lime flex items-center justify-center mb-3">
                      <card.icon className="w-4 h-4 text-brand-lime" />
                    </div>
                    <h3 className="font-sans text-sm sm:text-base font-bold text-text-main">
                      {card.title}
                    </h3>
                    <p className="font-sans text-xs text-text-muted mt-1 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 4. COMPLETE 6-MODULE OWNER OS TOUR                        */}
        {/* ========================================================= */}
        <section id="features" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="mb-8 sm:mb-12">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Complete Partner Suite
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Every tool built inside the Turfzo Partner App &amp; Web Console.
              </h2>
              <p className="font-sans text-text-muted text-sm sm:text-base max-w-2xl mt-2 sm:mt-3">
                Explore the exact screens and operational engines already built for your venue team.
              </p>
            </div>

            {/* 6 Pillar Navigation Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 mb-8 sm:mb-10">
              {FEATURE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = activePillarIdx === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarIdx(idx)}
                    className={cn(
                      "text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-3.5 relative overflow-hidden",
                      isActive
                        ? "bg-surface border-brand-lime shadow-sm"
                        : "bg-elevated border-border-default hover:border-border-strong hover:bg-surface/60",
                    )}
                  >
                    <div
                      className={cn(
                        "w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                        isActive
                          ? "bg-brand-lime text-white dark:text-black"
                          : "bg-bg text-text-muted border border-border-default",
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-brand-lime font-semibold">
                        {pillar.badge}
                      </div>
                      <div
                        className={cn(
                          "font-sans text-xs sm:text-sm font-bold truncate",
                          isActive ? "text-text-main" : "text-text-muted",
                        )}
                      >
                        {pillar.label}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Pillar Deep-Dive */}
            <div className="bg-surface border border-border-default rounded-xl p-5 sm:p-8 lg:p-10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 sm:gap-10 lg:gap-14 items-center">
                <div className="space-y-4 sm:space-y-6">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-elevated border border-border-default/50 text-xs font-mono text-brand-lime font-semibold">
                    <span>{activePillar.badge}</span>
                  </div>

                  <h3 className="font-sans text-xl sm:text-2xl lg:text-3xl font-bold text-text-main leading-tight">
                    {activePillar.headline}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm lg:text-base text-text-muted leading-relaxed">
                    {activePillar.description}
                  </p>

                  <div className="space-y-2.5 sm:space-y-3 pt-1">
                    {activePillar.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-text-main"
                      >
                        <div className="w-5 h-5 rounded-full bg-brand-lime flex items-center justify-center shrink-0 mt-0.5 text-white dark:text-black">
                          <Check className="w-3 h-3 stroke-[2.5]" />
                        </div>
                        <span className="leading-snug">{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => router.push("/owners/register")}
                      className="group inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-bold text-brand-lime hover:underline cursor-pointer"
                    >
                      Register to activate {activePillar.label}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                {/* Right: Framed Visual */}
                <div className="flex items-center justify-center min-w-0 py-2">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar.id}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col items-center"
                    >
                      {activePillar.visualType === "mockup" && activePillar.src && (
                        <div className="w-[270px] sm:w-[305px] select-none">
                          <Image
                            src={activePillar.src}
                            alt={activePillar.alt ?? activePillar.label}
                            width={600}
                            height={1220}
                            className="w-full h-auto drop-shadow-2xl rounded-[2rem]"
                          />
                        </div>
                      )}

                      {activePillar.visualType === "phone-raw" && activePillar.src && (
                        <div className="w-[235px] sm:w-[260px] aspect-[9/20] rounded-[2.2rem] bg-black p-1.5 border border-white/15 shadow-2xl overflow-hidden relative select-none">
                          <Image
                            src={activePillar.src}
                            alt={activePillar.alt ?? activePillar.label}
                            fill
                            sizes="260px"
                            className="object-cover object-top rounded-[1.8rem]"
                          />
                        </div>
                      )}

                      {activePillar.visualType === "slot-poster" && (
                        <StoryPosterMockupCard />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. DUAL PLATFORM — DESKTOP WEB CONSOLE + ANDROID APP      */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-28 bg-elevated border-y border-border-default/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Gate Staff + Back-Office Sync
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Full 14-view Web Console + Android Partner App.
              </h2>
              <p className="font-sans text-text-muted text-sm sm:text-base mt-2 sm:mt-3 leading-relaxed">
                Check players in via QR code or log walk-in cash guests from a phone at the pitch while managing bulk blocks, dynamic pricing, forecasts, CRM tags, and bank payouts on desktop.
              </p>
            </div>

            <div className="max-w-4xl mx-auto rounded-xl overflow-hidden border border-border-default bg-surface shadow-sm">
              <div className="relative aspect-[3/2] sm:aspect-[16/10] w-full overflow-hidden bg-bg group">
                <Image
                  src="/images/marketing/owners/venue-reception.webp"
                  alt="Turf facility reception verifying QR booking check-ins and desktop schedule"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center gap-2 sm:gap-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono">
                    <Monitor className="w-3.5 h-3.5 text-brand-lime" />
                    Web Dashboard (/owners/dashboard)
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono">
                    <CreditCard className="w-3.5 h-3.5 text-brand-lime" />
                    ₹0 Cash Walk-In Ledger
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-lime" />
                    Live QR Gate Pass Check
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. MANUAL CHAOS VS TURFZO OPERATING SYSTEM                */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-28 bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="mb-12 sm:mb-16 text-center max-w-2xl mx-auto">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-secondary font-semibold">
                Operational Comparison
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Stop managing registers. Start scaling an arena.
              </h2>
              <p className="font-sans text-text-muted text-sm sm:text-base mt-2 sm:mt-3 leading-relaxed">
                See every manual bottleneck Turfzo eliminates before your doors open.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch max-w-6xl mx-auto">
              <div className="h-full rounded-xl p-6 sm:p-8 bg-surface border border-border-default shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 pb-6 border-b border-border-default">
                    <div className="w-10 h-10 rounded-lg bg-error/10 border border-error/20 flex items-center justify-center shrink-0">
                      <X className="w-5 h-5 text-error" />
                    </div>
                    <div>
                      <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider text-text-muted">
                        Traditional Setup
                      </span>
                      <h3 className="font-sans text-lg sm:text-xl font-bold text-text-main">
                        Manual Registers &amp; WhatsApp Groups
                      </h3>
                    </div>
                  </div>

                  <div className="divide-y divide-border-default mt-2">
                    {COMPARISON_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.category} className="py-4 sm:py-5">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-error/10 border border-error/25 flex items-center justify-center shrink-0 mt-0.5">
                              <X className="w-3.5 h-3.5 text-error" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <Icon className="w-3.5 h-3.5 text-text-muted" />
                                <span className="text-xs font-mono text-text-secondary uppercase tracking-wider font-semibold">
                                  {item.category}
                                </span>
                              </div>
                              <h4 className="font-sans text-sm sm:text-base font-bold text-text-main">
                                {item.manualTitle}
                              </h4>
                              <p className="font-sans text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
                                {item.manualDesc}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="h-full rounded-xl p-6 sm:p-8 bg-surface border-2 border-brand-lime shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 pb-6 border-b border-border-default">
                    <div className="w-10 h-10 rounded-lg bg-brand-lime text-white dark:text-black flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-text-main">
                          Turfzo Partner OS
                        </span>
                        <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md bg-brand-lime/15 border border-brand-lime/30 text-brand-lime">
                          REAL-TIME SYNC
                        </span>
                      </div>
                      <h3 className="font-sans text-lg sm:text-xl font-bold text-text-main">
                        Automated, Locked &amp; Transparent
                      </h3>
                    </div>
                  </div>

                  <div className="divide-y divide-border-default mt-2">
                    {COMPARISON_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div key={item.category} className="py-4 sm:py-5">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-brand-lime text-white dark:text-black flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <div className="flex items-center gap-2">
                                  <Icon className="w-3.5 h-3.5 text-brand-lime" />
                                  <span className="text-xs font-mono text-text-secondary font-semibold uppercase tracking-wider">
                                    {item.category}
                                  </span>
                                </div>
                                <span className="text-[10px] sm:text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-md bg-elevated text-text-main border border-border-default shrink-0">
                                  {item.badge}
                                </span>
                              </div>
                              <h4 className="font-sans text-sm sm:text-base font-bold text-text-main">
                                {item.turfzoTitle}
                              </h4>
                              <p className="font-sans text-xs sm:text-sm text-text-muted mt-1 leading-relaxed">
                                {item.turfzoDesc}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. TRANSPARENT REVENUE & WALK-IN CALCULATOR               */}
        {/* ========================================================= */}
        <section id="calculator" className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Unit Economics Simulator
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Estimate your take-home with 95% online + ₹0 walk-in sync.
              </h2>
              <p className="font-sans text-text-muted text-sm sm:text-base mt-2 sm:mt-3">
                Model how online bookings (flat 5% fee) and logged cash walk-ins (0% fee) add up cleanly each month.
              </p>
            </div>

            <div className="bg-surface border border-border-default rounded-xl p-5 sm:p-8 lg:p-12 max-w-5xl mx-auto shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center">
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="font-sans text-xs sm:text-sm font-semibold text-text-main">
                        Courts / Pitches Managed (up to 2 venues)
                      </label>
                      <span className="font-mono text-sm font-bold text-brand-lime px-3 py-1 bg-elevated rounded-lg border border-border-default/50 tabular-nums">
                        {courtCount} {courtCount === 1 ? "Pitch" : "Pitches"}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={6}
                      step={1}
                      value={courtCount}
                      onChange={(e) => setCourtCount(Number(e.target.value))}
                      className="owners-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="font-sans text-xs sm:text-sm font-semibold text-text-main">
                        Average Hourly Rate
                      </label>
                      <span className="font-mono text-sm font-bold text-brand-lime px-3 py-1 bg-elevated rounded-lg border border-border-default/50 tabular-nums">
                        ₹{hourlyPrice.toLocaleString("en-IN")} / hr
                      </span>
                    </div>
                    <input
                      type="range"
                      min={600}
                      max={3000}
                      step={100}
                      value={hourlyPrice}
                      onChange={(e) => setHourlyPrice(Number(e.target.value))}
                      className="owners-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="font-sans text-xs sm:text-sm font-semibold text-text-main">
                        Online Bookings / Pitch / Day (95% Payout)
                      </label>
                      <span className="font-mono text-sm font-bold text-brand-lime px-3 py-1 bg-elevated rounded-lg border border-border-default/50 tabular-nums">
                        {onlineHoursPerDay} Hrs
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={onlineHoursPerDay}
                      onChange={(e) => setOnlineHoursPerDay(Number(e.target.value))}
                      className="owners-slider"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2.5">
                      <label className="font-sans text-xs sm:text-sm font-semibold text-text-main">
                        Walk-In Cash Slots / Pitch / Day (₹0 Fee)
                      </label>
                      <span className="font-mono text-sm font-bold text-text-main px-3 py-1 bg-elevated rounded-lg border border-border-default/50 tabular-nums">
                        {walkInHoursPerDay} Hrs
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={6}
                      step={1}
                      value={walkInHoursPerDay}
                      onChange={(e) => setWalkInHoursPerDay(Number(e.target.value))}
                      className="owners-slider"
                    />
                  </div>
                </div>

                <div className="bg-elevated border border-border-default/50 rounded-xl p-5 sm:p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-[10px] sm:text-xs font-mono text-text-muted uppercase tracking-wider">
                      Illustrative Monthly Owner Take-Home
                    </div>
                    <div className="font-mono text-3xl sm:text-4xl font-extrabold text-brand-lime mt-2 tabular-nums">
                      <AnimatedCounter value={totalMonthlyOwnerTakeHome} prefix="₹" />
                    </div>
                    <div className="text-[11px] sm:text-xs text-text-muted mt-1.5 tabular-nums">
                      Online net: ₹{onlineOwnerTakeHome.toLocaleString("en-IN")} + Cash walk-ins: ₹{walkInMonthlyTotal.toLocaleString("en-IN")}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border-default/50 space-y-2 text-xs">
                    <div className="flex justify-between text-text-muted">
                      <span>Platform fee (5% on online slots only):</span>
                      <span className="font-mono font-semibold text-text-main tabular-nums">
                        ₹{platformFeeTotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between text-text-muted">
                      <span>Commission on cash walk-ins:</span>
                      <span className="font-mono font-semibold text-brand-lime">₹0 (100% yours)</span>
                    </div>
                    <div className="flex justify-between text-text-muted">
                      <span>Monthly subscription cost:</span>
                      <span className="font-mono font-semibold text-brand-lime">₹0</span>
                    </div>
                  </div>

                  <button
                    onClick={() => router.push("/owners/register")}
                    className="w-full py-3.5 rounded-xl bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold text-sm transition-all cursor-pointer shadow-sm"
                  >
                    Lock In Founding Partner Terms
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. FOUNDING COHORT ADVANTAGES                             */}
        {/* ========================================================= */}
        <section className="py-16 sm:py-24 border-y border-border-default/50 bg-surface/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Pre-Launch Cohort
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Why venues are joining before launch day.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  badge: "01 · ZERO RISK",
                  title: "No Retainers or Hardware Lock-In",
                  desc: "List your facility free today. Keep managing existing regulars at zero fee on cash bookings while gearing up for public player discovery.",
                },
                {
                  badge: "02 · DAY-ONE RANKING",
                  title: "Ready When Your City Launches",
                  desc: "Complete your photo gallery, pricing rules, and map pin during our pre-launch cohort so your venue appears live immediately when players open Turfzo.",
                },
                {
                  badge: "03 · HANDS-ON SETUP",
                  title: "Assisted Onboarding If Needed",
                  desc: "Upload everything yourself in our 4-step wizard, or drop a callback request below and our team will help configure your slots, hours, and pricing.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-surface border border-border-default rounded-xl p-6 flex flex-col gap-3"
                >
                  <span className="text-[10px] font-mono font-bold text-brand-lime tracking-wider uppercase">
                    {card.badge}
                  </span>
                  <h3 className="font-sans text-lg font-bold text-text-main">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-text-muted leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. EXACT 4-STEP ONBOARDING CAROUSEL                       */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Self-Serve Setup
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                4 saved steps from sign-up to verified listing.
              </h2>
              <p className="font-sans text-text-muted text-sm sm:text-base mt-2 sm:mt-3">
                Progress auto-saves in your partner portal, with manual verification typically completed in 2–4 hours.
              </p>
            </div>

            <div
              onMouseEnter={() => setIsStepPaused(true)}
              onMouseLeave={() => setIsStepPaused(false)}
              className="bg-surface border border-border-default rounded-xl p-4 sm:p-8 lg:p-10 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6 sm:gap-8 lg:gap-12 items-center">
                <div className="space-y-3">
                  {ONBOARDING_STEPS.map((step, idx) => {
                    const isActive = activeStepIdx === idx;
                    return (
                      <button
                        key={step.step}
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        className={cn(
                          "w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer relative overflow-hidden flex flex-col gap-1.5",
                          isActive
                            ? "bg-bg border-brand-lime shadow-sm"
                            : "bg-bg/50 border-border-default hover:border-border-strong",
                        )}
                      >
                        {isActive && (
                          <motion.div
                            key={`prog-${activeStepIdx}`}
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 5.0, ease: "linear" }}
                            className="absolute bottom-0 left-0 h-0.5 bg-brand-lime"
                          />
                        )}
                        <div className="flex items-center justify-between">
                          <span
                            className={cn(
                              "font-mono text-[11px] font-bold px-2 py-0.5 rounded-md",
                              isActive
                                ? "bg-brand-lime text-white dark:text-black"
                                : "bg-elevated text-text-muted border border-border-default",
                            )}
                          >
                            STEP {step.step}
                          </span>
                          <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider font-semibold">
                            {step.tag}
                          </span>
                        </div>
                        <h3 className="font-sans text-sm sm:text-base font-bold text-text-main">
                          {step.title}
                        </h3>
                        <p className="font-sans text-xs text-text-muted leading-relaxed">
                          {step.desc}
                        </p>
                      </button>
                    );
                  })}

                  <div className="flex items-center justify-between pt-2 px-1">
                    <div className="flex items-center gap-1.5">
                      {ONBOARDING_STEPS.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveStepIdx(idx)}
                          aria-label={`Go to onboarding step ${idx + 1}`}
                          className={cn(
                            "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                            activeStepIdx === idx ? "w-6 bg-brand-lime" : "w-2 bg-border-default",
                          )}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStepIdx(
                            (prev) => (prev - 1 + ONBOARDING_STEPS.length) % ONBOARDING_STEPS.length,
                          )
                        }
                        aria-label="Previous onboarding step"
                        className="w-8 h-8 rounded-lg bg-elevated border border-border-default text-text-muted hover:text-text-main flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveStepIdx((prev) => (prev + 1) % ONBOARDING_STEPS.length)
                        }
                        aria-label="Next onboarding step"
                        className="w-8 h-8 rounded-lg bg-elevated border border-border-default text-text-muted hover:text-text-main flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="relative aspect-[4/5] rounded-xl overflow-hidden border border-border-default bg-surface shadow-sm min-w-0">
                  <Image
                    src="/images/marketing/owners/onboarding-venue-exterior.webp"
                    alt="Verified sports turf venue exterior prepared for launch"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 540px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute top-4 right-4 z-10">
                    <span className="font-mono text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-lime text-white dark:text-black shadow-sm">
                      STEP {activeStep.step} OF 04
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 p-4 sm:p-5 rounded-xl bg-surface border border-border-default/80">
                    <span className="text-xs font-mono uppercase tracking-wider text-brand-lime font-semibold">
                      {activeStep.tag}
                    </span>
                    <h4 className="font-sans text-sm sm:text-base font-bold text-text-main mt-1">
                      {activeStep.title}
                    </h4>
                    <p className="text-xs text-text-muted mt-1 leading-relaxed">
                      {activeStep.desc}
                    </p>
                    <div className="mt-3 pt-3 border-t border-border-default/40 flex items-center justify-between">
                      <span className="text-[11px] text-text-muted">Auto-saved wizard</span>
                      <Link
                        href="/owners/register"
                        className="font-sans text-xs font-bold text-brand-lime hover:underline inline-flex items-center gap-1"
                      >
                        Begin onboarding <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 10. QUICK PARTNER SETUP CALLBACK FORM                     */}
        {/* ========================================================= */}
        <section id="partner-inquiry" className="py-16 sm:py-24 bg-elevated border-y border-border-default/50 scroll-mt-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
            <div className="bg-surface border border-border-default rounded-2xl p-6 sm:p-10 shadow-sm">
              <div className="text-center max-w-xl mx-auto mb-8">
                <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-brand-lime font-semibold">
                  Want Us To Set It Up With You?
                </span>
                <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-text-main mt-1.5">
                  Request a Founding Partner Walkthrough
                </h2>
                <p className="font-sans text-xs sm:text-sm text-text-muted mt-2 leading-relaxed">
                  Short on time to enter GST or bank details right now? Drop your contact details and we&apos;ll help configure your courts, hours, and dynamic pricing before launch.
                </p>
              </div>

              {leadSubmitted ? (
                <div className="rounded-xl border border-brand-lime/30 bg-brand-lime/10 p-6 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-brand-lime mx-auto" />
                  <h3 className="font-sans text-lg font-bold text-text-main">
                    Partner Callback Requested
                  </h3>
                  <p className="text-xs sm:text-sm text-text-muted max-w-md mx-auto">
                    We&apos;ve logged your venue details for {leadCity}. Meanwhile you can preview or start self-serve onboarding anytime.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <Link
                      href="/owners/register"
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-bold text-xs px-5 py-2.5"
                    >
                      Open Self-Serve Registration <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setLeadSubmitted(false)}
                      className="text-xs font-semibold text-text-muted hover:text-text-main px-4 py-2 cursor-pointer"
                    >
                      Submit another venue
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePartnerInquiry} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-text-main mb-1">
                        Owner / Manager Name *
                      </label>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-border-default bg-bg px-3.5 py-2.5 text-sm text-text-main"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-main mb-1">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        placeholder="owner@yourturf.in"
                        className="w-full rounded-lg border border-border-default bg-bg px-3.5 py-2.5 text-sm text-text-main"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-main mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-lg border border-border-default bg-bg px-3.5 py-2.5 text-sm text-text-main"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-text-main mb-1">
                        Arena Name &amp; City
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={leadVenueName}
                          onChange={(e) => setLeadVenueName(e.target.value)}
                          placeholder="Turf name"
                          className="w-full rounded-lg border border-border-default bg-bg px-3 py-2.5 text-sm text-text-main"
                        />
                        <select
                          value={leadCity}
                          onChange={(e) => setLeadCity(e.target.value)}
                          className="w-full rounded-lg border border-border-default bg-bg px-2.5 py-2.5 text-sm text-text-main"
                        >
                          {LAUNCH_CITIES.map((c) => (
                            <option key={c.query} value={c.label}>
                              {c.label}
                            </option>
                          ))}
                          <option value="Other Indian City">Other City</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-text-main mb-1">
                      Sports / Courts &amp; Setup Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={leadNotes}
                      onChange={(e) => setLeadNotes(e.target.value)}
                      placeholder="e.g. 2 box cricket pitches, open 6 AM – 1 AM, need help uploading gallery & dynamic pricing."
                      className="w-full rounded-lg border border-border-default bg-bg px-3.5 py-2.5 text-sm text-text-main"
                    />
                  </div>

                  <TurnstileWidget
                    action="contact"
                    onToken={setTurnstileToken}
                    onExpire={() => setTurnstileToken("")}
                    resetKey={turnstileResetKey}
                  />

                  <button
                    type="submit"
                    disabled={leadSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-8 py-3.5 text-sm transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {leadSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending request...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Request Onboarding Callback
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 11. OWNER FAQS + CLOSING CTA                              */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-28">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12">
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-text-muted">
                Partner FAQs
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-text-main mt-1.5 sm:mt-2">
                Clear commercial &amp; technical answers.
              </h2>
            </div>

            <FaqAccordion items={OWNER_FAQS} />
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-12">
            <div className="relative rounded-xl overflow-hidden border border-border-default shadow-sm min-h-[400px] sm:min-h-[440px] flex items-center justify-center">
              <Image
                src="/images/marketing/owners/cta-arena-aerial.webp"
                alt="Overhead view of floodlit sports arena pitches ready for players"
                fill
                sizes="(max-width: 1280px) 100vw, 1024px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/55 z-10" />

              <div className="relative z-20 w-full max-w-2xl mx-auto p-8 sm:p-12 lg:p-16 text-center flex flex-col items-center justify-center">
                <div className="flex items-center gap-2 mb-5">
                  <Zap className="w-3.5 h-3.5 text-brand-lime" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold text-white/90 uppercase tracking-wider">
                    Founding Venue Launch Cohort
                  </span>
                </div>

                <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
                  Get your venue launch-ready today.
                </h2>

                <p className="font-sans text-sm sm:text-base lg:text-lg text-white/90 max-w-xl mx-auto mb-8 leading-relaxed">
                  Complete the 4-step self-serve setup for free, configure your rates and Story Posters, and capture bookings from launch day onward.
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
                  <button
                    onClick={() => router.push("/owners/register")}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-8 py-4 rounded-xl transition-all text-sm sm:text-base shadow-sm cursor-pointer"
                  >
                    Start Free Partner Setup
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                  <button
                    onClick={() => router.push("/owners/dashboard")}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-sans font-semibold px-6 py-4 rounded-xl border border-white/25 transition-all text-sm sm:text-base cursor-pointer shadow-md"
                  >
                    Partner Sign In
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {showStickyCTA && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="sticky-mobile-cta lg:hidden"
          >
            <button
              onClick={() => router.push("/owners/register")}
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold py-3 rounded-xl text-sm shadow-sm cursor-pointer"
            >
              List Ground Free
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
