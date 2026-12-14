import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Building2, Smartphone, Monitor } from "lucide-react";

const HIGHLIGHTS = [
  "₹0 listing & monthly subscription fee — keep 95% of online bookings",
  "₹0 platform commission on walk-in cash bookings synced to your calendar",
  "1080×1920 WhatsApp & Instagram Story open-slot posters with direct checkout links",
  "Full Android Partner App + 14-module Desktop Web Console with 24h UPI/Bank payouts",
];

export default function OwnerTeaser() {
  return (
    <section
      id="for-owners-teaser"
      className="py-20 sm:py-28 bg-surface border-t border-border-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="rounded-2xl border border-border-default bg-bg p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Dual Device Visual */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-[540px] aspect-[1400/880]">
              <Image
                src="/images/app-screens/mockups/hero_dual_devices.webp"
                alt="Turfzo player mobile booking and owner facility operations running in real-time sync"
                width={1400}
                height={880}
                className="w-full h-auto drop-shadow-2xl"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-text-muted">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border-default">
                <Smartphone className="w-3.5 h-3.5 text-brand-lime" /> Android Partner App
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface border border-border-default">
                <Monitor className="w-3.5 h-3.5 text-brand-lime" /> Web Partner Console
              </span>
            </div>
          </div>

          {/* Right: Founding Partner Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-lime/10 border border-brand-lime/25 text-brand-lime text-xs font-mono font-semibold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>For Sports Facility Owners</span>
            </div>

            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main leading-[1.12]">
              Launch as a Founding Turfzo Partner Arena
            </h2>

            <p className="font-sans text-sm sm:text-base text-text-muted leading-relaxed">
              Replace scattered WhatsApp registers before launch day. Set up your live slot calendar, dynamic off-peak pricing, multi-turf bulk blocks, automated reminders, and player CRM in minutes.
            </p>

            <ul className="space-y-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-xs sm:text-sm text-text-main">
                  <span className="w-5 h-5 rounded-full bg-brand-lime text-white dark:text-black flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[2.5]" />
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/owners"
                className="inline-flex items-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-6 py-3.5 rounded-xl text-sm transition-colors shadow-sm"
              >
                Explore Owner Features
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/owners/register"
                className="inline-flex items-center gap-2 border border-border-default hover:border-border-strong text-text-main font-sans font-semibold px-5 py-3.5 rounded-xl text-sm transition-colors"
              >
                Register Ground Free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
