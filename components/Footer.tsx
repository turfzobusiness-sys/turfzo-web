"use client";

import Image from "next/image";
import Link from "next/link";
import { LAUNCH_CITIES } from "@/lib/launch-cities";
import { CITY_LINKS } from "@/lib/city-data";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const SOCIAL_LINKS = [
  { icon: InstagramIcon, href: "https://instagram.com/turfzo", label: "Instagram" },
  { icon: XIcon, href: "https://twitter.com/turfzo", label: "X (Twitter)" },
  { icon: YoutubeIcon, href: "https://youtube.com/@turfzo", label: "YouTube" },
];

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { name: "Football Turfs", href: "/sports/football" },
      { name: "Cricket Grounds", href: "/sports/cricket" },
      { name: "Badminton Courts", href: "/sports/badminton" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "How It Works", href: "/how-it-works" },
      { name: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Partners",
    links: [
      { name: "List Your Turf", href: "/owners" },
      { name: "Contact", href: "/contact" },
      { name: "Refund Policy", href: "/refund-policy" },
    ],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative w-full bg-[#EBEFEE] text-[#141C1A] border-t border-black/[0.06] dark:bg-bg dark:text-text-main dark:border-border-default overflow-hidden"
    >
      {/* Editorial directory & metadata aligned to site container (max-w-7xl) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 pt-12 sm:pt-14 pb-5">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-12 pb-10 sm:pb-12">
          {/* Left: Official Mascot + Turfzo wordmark, clean 2-line pitch & social bar */}
          <div className="flex flex-col gap-4 max-w-[320px]">
            <Link href="/" className="flex items-center gap-2.5 w-fit group" aria-label="Turfzo home">
              <Image
                src="/turfzo_mascot.svg"
                alt="Turfzo Logo"
                width={36}
                height={36}
                className="w-9 h-9 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="font-sans font-extrabold text-[26px] text-[#141C1A] dark:text-text-main tracking-tight leading-none">
                turf<span className="text-brand-text">zo</span>
              </span>
            </Link>

            <p className="text-[#45504D] dark:text-text-muted text-[15px] font-sans leading-[1.55]">
              Book verified sports turfs &amp; courts online across India&apos;s top cities.
            </p>

            <div className="flex items-center gap-4 pt-1">
              {SOCIAL_LINKS.map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#141C1A]/85 hover:text-[#141C1A] dark:text-text-main/80 dark:hover:text-text-main transition-colors duration-200"
                    aria-label={social.label}
                  >
                    <IconComp className="w-[19px] h-[19px]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: 3 clean editorial columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-12 sm:gap-x-16 lg:gap-x-24 gap-y-8">
            {FOOTER_COLUMNS.map((col, idx) => (
              <div
                key={col.title}
                className={`flex flex-col gap-3.5${idx === 2 ? " col-span-2 sm:col-span-1" : ""}`}
              >
                <span className="text-[15px] font-sans font-bold text-[#141C1A] dark:text-text-main">
                  {col.title}
                </span>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-[15px] font-sans text-[#45504D] hover:text-[#141C1A] dark:text-text-muted dark:hover:text-text-main transition-colors whitespace-nowrap"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Hairline divider directly above the mist horizon */}
        <div className="border-t border-[#D2D8D6] dark:border-border-default pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[13px] font-sans text-[#525E5B] dark:text-text-muted">
          <span>
            Play under floodlights ·{" "}
            <Link
              href="/explore"
              className="hover:text-[#141C1A] dark:hover:text-text-main transition-colors"
            >
              {LAUNCH_CITIES.length} Launch Cities
            </Link>
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>Turfzo © {currentYear}. All Rights Reserved</span>
            <Link
              href="/privacy"
              className="hover:text-[#141C1A] dark:hover:text-text-main transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#141C1A] dark:hover:text-text-main transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>

        {/* Crawl-accessible hub links kept quiet without crowding the horizon */}
        <nav aria-label="Launch city turf booking" className="sr-only">
          <a href="/sitemap.xml">Sitemap</a>
          {CITY_LINKS.map((c) => (
            <Link key={c.slug} href={`/cities/${c.slug}`}>
              {c.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Full-bleed 4K stadium dome panorama with pre-baked top alpha feather */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none relative w-full min-h-[250px] aspect-[3840/1463] -mt-2 z-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.35) 10%, rgba(0, 0, 0, 0.85) 22%, #000 32%, #000 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.35) 10%, rgba(0, 0, 0, 0.85) 22%, #000 32%, #000 100%)",
        }}
      >
        <Image
          src="/images/footer/dome-light.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          unoptimized
          className="object-cover object-bottom dark:hidden"
        />
        <Image
          src="/images/footer/dome-dark.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          unoptimized
          className="hidden object-cover object-bottom dark:block"
        />
      </div>
    </footer>
  );
}
