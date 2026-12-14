"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Mail, MapPin, ArrowRight, Check, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TurnstileWidget } from "@/components/ui/turnstile-widget";
import { isTurnstileConfigured } from "@/lib/turnstile";
import { LAUNCH_CITIES } from "@/lib/launch-cities";
import { CITY_LINKS } from "@/lib/city-data";
import { convexClient } from "@/lib/convex";
import { useAuth } from "@/lib/auth-context";
import { getErrorMessage } from "@/lib/errors";
import { toast } from "sonner";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { firebaseUser } = useAuth();
  const [email, setEmail] = useState("");
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [name, setName] = useState("");
  const [city, setCity] = useState(LAUNCH_CITIES[0]?.label ?? "Mumbai");
  const [interest, setInterest] = useState<"player" | "owner">("player");
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const turnstileEnforced = isTurnstileConfigured();

  const handleOpenNotify = () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Please enter a valid email address first.");
      return;
    }
    setNotifyOpen(true);
  };

  const handleSubmitNotify = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (cleanName.length < 2) {
      toast.error("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (turnstileEnforced && !turnstileToken) {
      toast.error("Please complete the bot verification.");
      return;
    }
    setSubmitting(true);
    try {
      const subject =
        interest === "owner"
          ? "Pre-Launch Venue Partner Interest"
          : "Pre-Launch Player Notification";
      const message =
        interest === "owner"
          ? `Founding venue owner requesting pre-launch onboarding details in ${city}. Email: ${cleanEmail}.`
          : `Player requesting launch notification when venues and mobile app open in ${city}. Email: ${cleanEmail}.`;

      await convexClient.action(
        "contact:submitContact",
        {
          name: cleanName,
          email: cleanEmail,
          subject,
          message,
          ...(turnstileToken ? { turnstileToken } : {}),
        },
        firebaseUser ? await firebaseUser.getIdToken() : undefined,
      );
      setSubscribed(true);
      setNotifyOpen(false);
      setEmail("");
      setName("");
      setTurnstileToken("");
      toast.success(`You're on the ${city} launch alert list!`);
    } catch (err) {
      setTurnstileToken("");
      setTurnstileResetKey((k) => k + 1);
      toast.error(
        getErrorMessage(err, "Could not save your alert request. Try again."),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: InstagramIcon, href: "https://instagram.com/turfzo", label: "Instagram" },
    { icon: TwitterIcon, href: "https://twitter.com/turfzo", label: "Twitter" },
    { icon: YoutubeIcon, href: "https://youtube.com/@turfzo", label: "YouTube" },
  ];

  const companyLinks = [
    { name: "About", href: "/about" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "Blog", href: "/blog" },
    { name: "Terms of Use", href: "/terms" },
    { name: "Privacy Policy", href: "/privacy" },
  ];

  const exploreLinks = [
    { name: "Football Turfs", href: "/sports/football" },
    { name: "Cricket Grounds", href: "/sports/cricket" },
    { name: "Badminton Courts", href: "/sports/badminton" },
    { name: "Tennis Courts", href: "/sports/tennis" },
    { name: "Tournaments", href: "/tournaments" },
  ];

  const supportLinks = [
    { name: "List Your Turf", href: "/owners" },
    { name: "Contact", href: "/contact" },
    { name: "Refund Policy", href: "/refund-policy" },
  ];

  return (
    <footer id="contact" className="relative bg-bg border-t border-border-default pt-20 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-border-default">
          {/* Brand Info & Launch Updates */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 w-fit group" aria-label="Turfzo home">
              <Image
                src="/turfzo_mascot.svg"
                alt="Turfzo Logo"
                width={28}
                height={28}
                className="w-7 h-7"
              />
              <span className="font-sans font-semibold text-xl text-text-main tracking-tight">
                turf<span className="text-brand-lime">zo</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm font-sans leading-relaxed max-w-sm">
              Sports venue booking platform and partner operating system — launching across 9 Indian cities.
            </p>

            <div className="flex flex-col gap-2.5">
              <span className="text-sm font-sans font-medium text-text-main">
                Get launch updates
              </span>
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Enter your email for launch alert"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleOpenNotify()}
                  className="w-full max-w-sm bg-bg border border-border-default focus:border-border-strong focus:ring-1 focus:ring-border-strong rounded-md py-2.5 pl-3 pr-10 text-sm text-text-main placeholder:text-text-muted focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={handleOpenNotify}
                  className="absolute right-1 p-1.5 text-text-muted hover:text-text-main transition-colors focus:outline-none cursor-pointer"
                  aria-label="Request launch notification"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4 text-brand-lime stroke-[2]" />
                  ) : (
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  )}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-brand-lime font-sans">
                  Registered! We&apos;ll notify you as arenas go live in your city.
                </p>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-5 grid grid-cols-3 gap-6 sm:gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-sm font-sans font-medium text-text-main">Company</span>
              <ul className="flex flex-col gap-2.5">
                {companyLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm font-sans text-text-muted hover:text-text-main transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-sm font-sans font-medium text-text-main">Explore</span>
              <ul className="flex flex-col gap-2.5">
                {exploreLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm font-sans text-text-muted hover:text-text-main transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-sm font-sans font-medium text-text-main">Support</span>
              <ul className="flex flex-col gap-2.5">
                {supportLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm font-sans text-text-muted hover:text-text-main transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <span className="text-sm font-sans font-medium text-text-main">Get in Touch</span>
            <ul className="flex flex-col gap-3.5">
              <li className="flex items-start gap-3 text-sm text-text-muted">
                <MapPin className="w-4 h-4 text-text-muted shrink-0 stroke-[1.5] mt-0.5" />
                <span className="font-sans leading-relaxed">
                  100 Feet Rd, HSR Layout, Bengaluru, Karnataka 560102
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-muted">
                <Mail className="w-4 h-4 text-text-muted shrink-0 stroke-[1.5]" />
                <a
                  href="mailto:support@turfzo.app"
                  className="font-sans hover:text-text-main transition-colors"
                >
                  support@turfzo.app
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3.5 mt-2">
              {socialLinks.map((social) => {
                const IconComp = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-1 flex items-center justify-center text-text-muted hover:text-text-main transition-all duration-300"
                    aria-label={social.label}
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 pb-8 border-b border-border-default">
          <span className="text-sm font-sans font-medium text-text-main">Turf booking by city</span>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {CITY_LINKS.map((city) => (
              <Link
                key={city.slug}
                href={`/cities/${city.slug}`}
                className="text-sm font-sans text-text-muted hover:text-text-main transition-colors"
              >
                {city.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-text-muted">
          <span>© {currentYear} Turfzo Sports Technologies Pvt. Ltd. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-text-main transition-colors">Terms of Service</Link>
            <a href="/sitemap.xml" className="hover:text-text-main transition-colors">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Launch Notification Dialog */}
      <Dialog open={notifyOpen} onOpenChange={setNotifyOpen}>
        <DialogContent className="bg-surface border-border-default text-text-main sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-sans font-bold text-lg">
              Join the Turfzo Launch List
            </DialogTitle>
            <DialogDescription className="text-xs text-text-muted">
              Tell us your city and whether you are looking to book arenas or onboard your venue.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitNotify} className="space-y-4 mt-2">
            <div>
              <label className="block text-xs font-semibold text-text-main mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-border-default bg-bg px-3 py-2 text-sm text-text-main"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text-main mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-border-default bg-bg px-3 py-2 text-sm text-text-main"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-text-main mb-1">
                  I am a
                </label>
                <select
                  value={interest}
                  onChange={(e) => setInterest(e.target.value as "player" | "owner")}
                  className="w-full rounded-lg border border-border-default bg-bg px-2.5 py-2 text-sm text-text-main"
                >
                  <option value="player">Player</option>
                  <option value="owner">Turf Owner</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-main mb-1">
                  City
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg border border-border-default bg-bg px-2.5 py-2 text-sm text-text-main"
                >
                  {LAUNCH_CITIES.map((c) => (
                    <option key={c.query} value={c.label}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <TurnstileWidget
              action="contact"
              onToken={setTurnstileToken}
              onExpire={() => setTurnstileToken("")}
              resetKey={turnstileResetKey}
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold py-2.5 text-sm cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Notify Me on Launch"
              )}
            </button>
          </form>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
