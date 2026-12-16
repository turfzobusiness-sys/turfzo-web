"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  MapPin,
  Search,
  ChevronDown,
  Check,
  ShieldCheck,
  Clock,
  QrCode,
  Compass,
  Building2,
} from "lucide-react";
import {
  GiSoccerBall,
  GiCricketBat,
  GiShuttlecock,
  GiTennisRacket,
} from "@/components/ui/sport-icons";
import { cn } from "@/lib/utils";
import { LAUNCH_CITIES } from "@/lib/launch-cities";

const SPORTS = [
  { id: "Football", name: "Football", desc: "5v5, 7v7, 11v11 pitches", Icon: GiSoccerBall },
  { id: "Cricket", name: "Box Cricket", desc: "Box cricket, nets & turf pitch", Icon: GiCricketBat },
  { id: "Badminton", name: "Badminton", desc: "Indoor wooden & synthetic courts", Icon: GiShuttlecock },
  { id: "Tennis", name: "Tennis", desc: "Clay & synthetic courts", Icon: GiTennisRacket },
  { id: "All Sports", name: "All Sports", desc: "Browse all available sports", Icon: Compass },
];

const HERO_CITY_OPTIONS = [
  {
    name: "All Cities",
    query: "",
    areas: `All ${LAUNCH_CITIES.length} launch cities across India`,
  },
  ...LAUNCH_CITIES.map((c) => ({
    name: c.label,
    query: c.query,
    areas: "Founding rollout city",
  })),
];

const DATES = [
  { id: "Today", label: "Today", sub: "Evening slots available" },
  { id: "Tomorrow", label: "Tomorrow", sub: "Morning & evening slots" },
  { id: "Weekend", label: "This Weekend", sub: "Saturday & Sunday bookings" },
  { id: "Anytime", label: "Any Date", sub: "View 7-day booking window" },
];

function resolveDateKey(choice: string, offsetMinutes = 330): string | null {
  const toKey = (d: Date) => {
    const shifted = new Date(d.getTime() + offsetMinutes * 60_000);
    return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}-${String(shifted.getUTCDate()).padStart(2, "0")}`;
  };
  const now = new Date();
  if (choice === "Today") return toKey(now);
  if (choice === "Tomorrow") {
    const d = new Date(now);
    d.setDate(d.getDate() + 1);
    return toKey(d);
  }
  if (choice === "Weekend") {
    const d = new Date(now);
    d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7));
    return toKey(d);
  }
  return null;
}

export interface HeroProps {
  liveVenueCount?: number;
}

export default function Hero({ liveVenueCount = 0 }: HeroProps) {
  const router = useRouter();
  const [storeNotice, setStoreNotice] = useState<"android" | "ios" | null>(null);

  const [selectedSport, setSelectedSport] = useState("Football");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [selectedDate, setSelectedDate] = useState("Today");
  const [openDropdown, setOpenDropdown] = useState<"sport" | "city" | "date" | null>(null);
  const capsuleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (capsuleRef.current && !capsuleRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedSport && selectedSport !== "All Sports") {
      params.set("sport", selectedSport);
    }
    const cityChoice = HERO_CITY_OPTIONS.find((c) => c.name === selectedCity);
    if (cityChoice && cityChoice.query) {
      params.set("city", cityChoice.query);
    }
    const dateKey = resolveDateKey(selectedDate);
    if (dateKey) params.set("date", dateKey);
    router.push(`/explore${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <section
      id="home"
      className="relative min-h-[640px] lg:min-h-[700px] pt-14 pb-14 lg:pt-20 lg:pb-16 flex items-center justify-center overflow-hidden bg-bg"
    >
      {/* Background image + contrast gradients */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/marketing/home/hero-turf-evening.webp"
          alt="Floodlit sports turf pitch in the evening"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[75%_50%] opacity-40 sm:opacity-50 dark:opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/45 to-bg/20 dark:from-bg dark:via-bg/55 dark:to-bg/25 z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/92 via-bg/45 to-transparent lg:w-3/4 z-10" />
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-20 relative">
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          {/* Pre-Launch Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/90 border border-border-default shadow-2xs mb-4 w-fit mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
            <span className="text-[11px] sm:text-xs font-mono font-bold text-text-muted tracking-wider uppercase">
              {liveVenueCount > 0
                ? `${liveVenueCount} Verified Arena${liveVenueCount === 1 ? "" : "s"} Live`
                : `Launching Across ${LAUNCH_CITIES.length} Indian Cities`}
            </span>
          </div>

          <h1 className="font-sans text-4xl sm:text-5xl lg:text-[4rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-text-main text-left max-w-2xl transition-all duration-200">
            Book local sports turfs <br className="hidden sm:inline" />
            <span className="text-text-main">with zero guesswork</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-text-secondary font-sans font-normal max-w-lg mx-auto lg:mx-0 leading-relaxed text-left">
            Real-time 1–4 hour slots, automatic waitlist alerts, upfront pricing with promo codes, and instant QR entry passes for verified football, cricket, badminton, and tennis arenas.
          </p>

          {/* Search Capsule */}
          <div ref={capsuleRef} className="mt-8 w-full max-w-2xl relative z-30">
            <div className="bg-surface/95 dark:bg-surface/90 backdrop-blur-md border border-border-strong/50 dark:border-border-default rounded-2xl shadow-xl shadow-black/8 dark:shadow-black/35 p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 transition-all">
              {/* Sport */}
              <div className="relative flex-1">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "sport" ? null : "sport")}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-left cursor-pointer",
                    openDropdown === "sport" ? "bg-elevated" : "hover:bg-elevated",
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {(() => {
                      const ActiveIcon =
                        SPORTS.find((s) => s.id === selectedSport)?.Icon ?? GiSoccerBall;
                      return <ActiveIcon className="w-4 h-4 text-brand-text shrink-0" />;
                    })()}
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                        Sport
                      </span>
                      <span className="text-sm font-semibold text-text-main truncate">
                        {selectedSport}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={cn("w-4 h-4 text-text-muted transition-transform shrink-0", openDropdown === "sport" && "rotate-180")} />
                </button>

                {openDropdown === "sport" && (
                  <div className="absolute top-[calc(100%+8px)] left-0 z-30 w-72 bg-surface border border-border-default rounded-xl shadow-xl p-1.5 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted border-b border-border-subtle mb-1">
                      Select Sport
                    </div>
                    {SPORTS.map((sport) => {
                      const active = selectedSport === sport.id;
                      const SportIcon = sport.Icon;
                      return (
                        <button
                          key={sport.id}
                          type="button"
                          onClick={() => {
                            setSelectedSport(sport.id);
                            setOpenDropdown("city");
                          }}
                          className={cn(
                            "w-full flex items-start gap-3 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer",
                            active ? "bg-brand-lime/15 text-text-main" : "hover:bg-elevated text-text-main",
                          )}
                        >
                          <SportIcon className={cn("w-4 h-4 shrink-0 mt-0.5", active ? "text-brand-text" : "text-text-muted")} />
                          <div className="flex flex-col">
                            <span className={cn("text-xs font-semibold", active && "text-brand-text")}>{sport.name}</span>
                            <span className="text-[10px] text-text-muted">{sport.desc}</span>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-brand-text ml-auto mt-1 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="hidden sm:block w-[1px] h-8 bg-border-default shrink-0" />

              {/* City */}
              <div className="relative flex-1">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "city" ? null : "city")}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-left cursor-pointer",
                    openDropdown === "city" ? "bg-elevated" : "hover:bg-elevated",
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MapPin className="w-4 h-4 text-brand-lime shrink-0" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                        City
                      </span>
                      <span className="text-sm font-semibold text-text-main truncate">
                        {selectedCity}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={cn("w-4 h-4 text-text-muted transition-transform shrink-0", openDropdown === "city" && "rotate-180")} />
                </button>

                {openDropdown === "city" && (
                  <div className="absolute top-[calc(100%+8px)] left-0 sm:left-1/2 sm:-translate-x-1/2 z-30 w-72 max-h-80 overflow-y-auto bg-surface border border-border-default rounded-xl shadow-xl p-1.5 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted border-b border-border-subtle mb-1">
                      Launch Cities
                    </div>
                    {HERO_CITY_OPTIONS.map((city) => {
                      const active = selectedCity === city.name;
                      return (
                        <button
                          key={city.name}
                          type="button"
                          onClick={() => {
                            setSelectedCity(city.name);
                            setOpenDropdown("date");
                          }}
                          className={cn(
                            "w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer",
                            active ? "bg-brand-lime/15 text-text-main" : "hover:bg-elevated text-text-main",
                          )}
                        >
                          <MapPin className={cn("w-3.5 h-3.5 mt-0.5 shrink-0", active ? "text-brand-lime" : "text-text-muted")} />
                          <div className="flex flex-col">
                            <span className={cn("text-xs font-semibold", active && "text-brand-lime")}>{city.name}</span>
                            <span className="text-[10px] text-text-muted line-clamp-1">{city.areas}</span>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-brand-lime ml-auto mt-1 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="hidden sm:block w-[1px] h-8 bg-border-default shrink-0" />

              {/* Date */}
              <div className="relative flex-1">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === "date" ? null : "date")}
                  className={cn(
                    "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors text-left cursor-pointer",
                    openDropdown === "date" ? "bg-elevated" : "hover:bg-elevated",
                  )}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Clock className="w-4 h-4 text-brand-lime shrink-0" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
                        When
                      </span>
                      <span className="text-sm font-semibold text-text-main truncate">
                        {selectedDate}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={cn("w-4 h-4 text-text-muted transition-transform shrink-0", openDropdown === "date" && "rotate-180")} />
                </button>

                {openDropdown === "date" && (
                  <div className="absolute top-[calc(100%+8px)] right-0 z-30 w-64 bg-surface border border-border-default rounded-xl shadow-xl p-1.5 animate-in fade-in zoom-in-95">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-text-muted border-b border-border-subtle mb-1">
                      Choose Time Window
                    </div>
                    {DATES.map((date) => {
                      const active = selectedDate === date.id;
                      return (
                        <button
                          key={date.id}
                          type="button"
                          onClick={() => {
                            setSelectedDate(date.id);
                            setOpenDropdown(null);
                          }}
                          className={cn(
                            "w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left transition-colors cursor-pointer",
                            active ? "bg-brand-lime/15 text-text-main" : "hover:bg-elevated text-text-main",
                          )}
                        >
                          <div className="flex flex-col">
                            <span className={cn("text-xs font-semibold", active && "text-brand-lime")}>{date.label}</span>
                            <span className="text-[10px] text-text-muted">{date.sub}</span>
                          </div>
                          {active && <Check className="w-3.5 h-3.5 text-brand-lime ml-auto mt-1 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleSearch}
                className="inline-flex items-center justify-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-7 py-3 rounded-xl transition-all shadow-md shadow-brand-lime/20 text-sm shrink-0 cursor-pointer active:scale-95 mt-1 sm:mt-0"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
                <span>Search</span>
              </button>
            </div>
          </div>

          {/* Quick Action Links */}
          <div className="mt-4 flex flex-wrap items-center justify-start gap-2 text-xs text-text-secondary">
            <span className="font-semibold text-text-muted">Quick browse:</span>
            <button
              type="button"
              onClick={() => router.push("/explore?sport=Football")}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 border border-border-default hover:border-brand-lime text-text-main font-medium shadow-2xs hover:text-brand-text transition-all cursor-pointer"
            >
              <GiSoccerBall className="w-3.5 h-3.5 text-brand-text" />
              Football Turfs
            </button>
            <button
              type="button"
              onClick={() => router.push("/explore?sport=Cricket")}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 border border-border-default hover:border-brand-lime text-text-main font-medium shadow-2xs hover:text-brand-text transition-all cursor-pointer"
            >
              <GiCricketBat className="w-3.5 h-3.5 text-brand-text" />
              Box Cricket
            </button>
            <button
              type="button"
              onClick={() => router.push("/owners")}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 border border-border-default hover:border-brand-lime text-text-main font-medium shadow-2xs hover:text-brand-text transition-all cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-brand-text" />
              List Your Facility
            </button>
          </div>

          {/* Truthful Architecture Guarantees (No Invented Scale) */}
          <div className="mt-12 pt-8 border-t border-border-default grid grid-cols-3 gap-4 sm:gap-6 text-left max-w-xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-surface/90 border border-border-default shadow-2xs flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-brand-lime" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-lg sm:text-xl font-bold text-text-main leading-none">
                  {liveVenueCount > 0 ? liveVenueCount : LAUNCH_CITIES.length}
                </span>
                <span className="text-[11px] sm:text-xs font-sans text-text-muted font-medium mt-1">
                  {liveVenueCount > 0 ? "Live Venues" : "Launch Cities"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-surface/90 border border-border-default shadow-2xs flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-brand-lime" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-lg sm:text-xl font-bold text-text-main leading-none">7 Min</span>
                <span className="text-[11px] sm:text-xs font-sans text-text-muted font-medium mt-1">
                  Atomic Slot Hold
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-surface/90 border border-border-default shadow-2xs flex items-center justify-center shrink-0">
                <QrCode className="w-4 h-4 sm:w-5 sm:h-5 text-brand-lime" />
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-lg sm:text-xl font-bold text-text-main leading-none">Instant</span>
                <span className="text-[11px] sm:text-xs font-sans text-text-muted font-medium mt-1">
                  QR Gate Pass
                </span>
              </div>
            </div>
          </div>

          {/* Mobile App Pre-Launch Badges */}
          <div className="mt-8 sm:mt-10 flex flex-col items-center lg:items-start gap-3 w-full max-w-xl">
            <span className="text-[10px] font-sans text-text-muted tracking-wider font-extrabold uppercase">
              Mobile Apps Launching Soon · Book on Web Today
            </span>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={() => setStoreNotice("android")}
                className="flex items-center gap-2 bg-[#09090b] text-white hover:bg-black/90 h-11 min-w-[148px] px-3.5 rounded-lg transition-all border border-white/10 shadow-sm shrink-0 cursor-pointer"
              >
                <svg className="w-5 h-5 shrink-0 select-none" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z" />
                  <path fill="#34A853" d="M12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z" />
                  <path fill="#FBBC04" d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z" />
                  <path fill="#EA4335" d="M12.207 12.132l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
                </svg>
                <div className="flex flex-col items-start leading-none gap-0.5">
                  <span className="text-[8px] font-sans uppercase font-semibold text-brand-lime tracking-tight whitespace-nowrap">
                    Launching Soon
                  </span>
                  <span className="text-[11px] font-sans font-bold leading-none whitespace-nowrap">Google Play</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setStoreNotice("ios")}
                className="flex items-center gap-2 bg-[#09090b] text-white hover:bg-black/90 h-11 min-w-[148px] px-3.5 rounded-lg transition-all border border-white/10 shadow-sm shrink-0 cursor-pointer"
              >
                <svg className="w-5 h-5 shrink-0 select-none fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
                </svg>
                <div className="flex flex-col items-start leading-none gap-0.5">
                  <span className="text-[8px] font-sans uppercase font-semibold text-white/75 tracking-tight whitespace-nowrap">
                    Coming Soon
                  </span>
                  <span className="text-[11px] font-sans font-bold leading-none whitespace-nowrap">App Store</span>
                </div>
              </button>
            </div>
            {storeNotice && (
              <p className="text-xs text-text-muted font-sans mt-1">
                {storeNotice === "android"
                  ? "The Android app is in pre-launch rollout — book directly on turfzo.app or reach out via Contact."
                  : "The iOS app follows our Android release — book directly on turfzo.app today."}
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Mobile App Preview */}
        <div className="flex lg:col-span-5 items-center justify-center relative w-full lg:h-auto mt-6 lg:mt-0">
          <div className="relative scale-95 sm:scale-100 origin-center w-full flex justify-center">
            <div className="relative w-[290px] sm:w-[320px] aspect-[9/18] select-none">
              <Image
                src="/Screenshot_20260603-131114.turfzo-portrait.webp"
                alt="Turfzo mobile app preview showing venue discovery and instant slot booking"
                width={330}
                height={660}
                priority
                unoptimized
                className="w-full h-auto object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
