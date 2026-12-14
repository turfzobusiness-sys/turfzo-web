import Image from "next/image";
import Link from "next/link";
import { Trophy, Users, QrCode, Megaphone, ArrowRight } from "lucide-react";

interface TournamentsSpotlightProps {
  openTournamentCount?: number;
}

export default function TournamentsSpotlight({
  openTournamentCount = 0,
}: TournamentsSpotlightProps) {
  return (
    <section
      id="tournaments-spotlight"
      className="py-20 sm:py-28 bg-bg border-t border-border-default"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Narrative + Built-in Capabilities */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border-default text-xs font-mono uppercase tracking-wider text-brand-lime">
                <Trophy className="w-3.5 h-3.5" />
                <span>
                  {openTournamentCount > 0
                    ? `${openTournamentCount} Open Tournament${openTournamentCount === 1 ? "" : "s"}`
                    : "Community & Arena Tournaments"}
                </span>
              </div>
              <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-text-main leading-[1.12]">
                Host &amp; compete in local knockout tournaments
              </h2>
              <p className="font-sans text-sm sm:text-base text-text-muted leading-relaxed">
                Whether you&apos;re organizing a weekend 5v5 football cup or a box cricket corporate event, Turfzo runs registrations, online entry fees, brackets, and matchday passes in one system.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                {
                  icon: Trophy,
                  title: "Automated Knockout Brackets",
                  desc: "Single-elimination fixture builder with automatic walkover byes for odd team counts.",
                },
                {
                  icon: QrCode,
                  title: "Captain QR Check-In Passes",
                  desc: "Verified REG-XXXXXX team & player codes issued automatically upon admission.",
                },
                {
                  icon: Users,
                  title: "Online Fees & Approvals",
                  desc: "Paid Cashfree entries admit instantly; free cups support organizer review with instant rejections/refunds.",
                },
                {
                  icon: Megaphone,
                  title: "Live Match Scores & Alerts",
                  desc: "Publish fixture winners, round progression, and schedule announcements right to registered squads.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border-default bg-surface p-4"
                >
                  <item.icon className="w-4 h-4 text-brand-lime mb-2" />
                  <h3 className="font-sans text-sm font-bold text-text-main">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-text-muted leading-relaxed mt-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/tournaments"
                className="inline-flex items-center gap-2 bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-sans font-bold px-6 py-3 rounded-xl text-sm transition-colors"
              >
                Explore Tournaments
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/tournaments/create"
                className="inline-flex items-center gap-2 border border-border-default hover:border-border-strong text-text-main font-sans font-semibold px-5 py-3 rounded-xl text-sm transition-colors"
              >
                Organize a Cup
              </Link>
            </div>
          </div>

          {/* Right: Scene Photo + Framed App Mockup Overlay */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-border-default bg-surface aspect-[4/3] shadow-lg">
              <Image
                src="/images/marketing/tournaments/tournament-hero.webp"
                alt="Evening floodlit amateur tournament pitch on Turfzo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/75 via-black/30 to-transparent" />
              <div className="hidden sm:block absolute bottom-4 right-4 w-[165px] aspect-[600/1220] drop-shadow-2xl">
                <Image
                  src="/images/app-screens/mockups/mockup_owner_tournaments.webp"
                  alt="Turfzo tournament management and fixture brackets screen"
                  width={600}
                  height={1220}
                  className="w-full h-auto rounded-[1.4rem]"
                />
              </div>
              <div className="absolute bottom-5 left-5 max-w-[260px]">
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-black/70 text-brand-lime border border-white/10 mb-2">
                  Player &amp; Owner Hosting
                </span>
                <p className="font-sans text-sm font-bold text-white leading-snug">
                  Team &amp; solo entries synced live across web and mobile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
