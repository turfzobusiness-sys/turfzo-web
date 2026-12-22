import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { cache } from "react";
import {
  MapPin,
  CalendarDays,
  Trophy,
  Users,
  IndianRupee,
  Smartphone,
  ChevronRight,
  Timer,
} from "lucide-react";
import { Header } from "@/components/ui/header-2";
import Footer from "@/components/Footer";
import { BreadcrumbListSchema, SportsEventSchema } from "@/lib/schema";
import { convexClient } from "@/lib/convex";
import { isViewOnlyMode } from "@/lib/env";
import { getLocalTournamentImage } from "@/lib/turf-images";
import { buildOpenGraph } from "@/lib/seo";

export const revalidate = 120;

type Props = { params: Promise<{ tournamentId: string }> };

interface TournamentDoc {
  _id: string;
  name: string;
  description?: string;
  sport_type: string;
  tournament_type: string;
  entry_fee: number;
  prize_pool?: number;
  max_participants: number;
  min_team_size?: number;
  max_team_size?: number;
  registration_deadline: string;
  start_date: string;
  end_date: string;
  bracket_type: string;
  status: string;
  rules?: string;
  image_url?: string;
  turf_id?: string;
  venue?: string;
  city?: string | null;
  organizer_id: string;
  created_at: string;
}

const getTournament = cache((tournamentId: string) =>
  convexClient.query<TournamentDoc | null>("tournaments:getTournamentById", {
    tournamentId,
  }),
);

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

/**
 * Canonical team-vs-solo decision, shared with /tournaments. The backend's
 * discriminator is `max_team_size != null` and its own helper
 * `isTeamTournamentType()` keys off `tournament_type`; this page used
 * `max_team_size` for the "Team size" row while the register button said
 * "Register Team" unconditionally.
 */
function resolveIsTeam(t: {
  max_team_size?: number | null;
  tournament_type?: string;
}): boolean {
  if (t.max_team_size != null) return true;
  const type = (t.tournament_type ?? "").trim().toLowerCase();
  return type === "team" || type === "squad";
}

/** The backend refuses registrations once the deadline passes. */
function isRegistrationClosed(t: {
  status: string;
  registration_deadline: string;
}): boolean {
  if (t.status === "cancelled" || t.status === "completed") return true;
  const deadline = new Date(t.registration_deadline).getTime();
  return Number.isFinite(deadline) && Date.now() > deadline;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tournamentId } = await params;
  let t: TournamentDoc | null = null;
  try {
    t = await getTournament(tournamentId);
  } catch {
    t = null;
  }
  if (!t) notFound();

  const title = `${t.name} — ${t.sport_type} Tournament`;
  const description = `${t.name} — ${t.tournament_type} tournament. Entry ₹${t.entry_fee}, prize pool ${t.prize_pool ? `₹${t.prize_pool.toLocaleString()}` : "Trophy"}. Register on the Turfzo app.`;
  const indexable = t.status !== "draft" && t.status !== "cancelled";
  return {
    title,
    description,
    robots: indexable ? undefined : { index: false, follow: true },
    openGraph: buildOpenGraph({
      title,
      description,
      url: `https://turfzo.app/tournament/${tournamentId}`,
      image: getLocalTournamentImage({
        title: t.name,
        sport: t.sport_type,
        image_url: t.image_url,
      }),
      alt: title,
    }),
    alternates: { canonical: `https://turfzo.app/tournament/${tournamentId}` },
  };
}

export default async function TournamentPage({ params }: Props) {
  const { tournamentId } = await params;

  let tournament: TournamentDoc | null = null;
  try {
    tournament = await getTournament(tournamentId);
  } catch (err) {
    console.error("Failed to fetch tournament:", err);
  }

  if (!tournament) notFound();

  const viewOnly = isViewOnlyMode();
  const isOpen =
    tournament.status === "open" || tournament.status === "registration_open";
  // A past deadline closes registration even while the status still reads
  // "open" — the backend enforces this on register/registerParticipant.
  const registrationClosed = isRegistrationClosed(tournament);
  const isTeamEvent = resolveIsTeam(tournament);
  const entryUnit = isTeamEvent ? "team" : "player";
  const tournamentImage = getLocalTournamentImage({
    title: tournament.name,
    sport: tournament.sport_type,
    image_url: tournament.image_url,
  });

  return (
    <div className="flex flex-col min-h-screen bg-bg text-text-main">
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://turfzo.app" },
          { name: "Tournaments", url: "https://turfzo.app/tournaments" },
          { name: tournament.name, url: `https://turfzo.app/tournament/${tournamentId}` },
        ]}
      />
      <SportsEventSchema
        name={tournament.name}
        description={
          tournament.description?.trim() ||
          `${tournament.name} — ${tournament.sport_type} ${tournament.tournament_type} tournament on Turfzo.`
        }
        startDate={tournament.start_date}
        endDate={tournament.end_date}
        url={`https://turfzo.app/tournament/${tournamentId}`}
        sport={tournament.sport_type}
        entryFee={tournament.entry_fee}
        image={`https://turfzo.app${tournamentImage}`}
        eventStatus={tournament.status}
        locationName={tournament.venue}
        city={tournament.city}
      />
      <Header />

      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-6 md:px-8 w-full">
          <Link
            href="/tournaments"
            className="inline-flex items-center gap-1 font-sans text-sm text-text-muted hover:text-text-main transition-colors mb-6"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            All tournaments
          </Link>

          <div className="relative rounded-xl overflow-hidden border border-border-default shadow-sm mb-8 min-h-[300px]">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-25 dark:opacity-40"
              style={{
                backgroundImage: `url(${encodeURI(tournamentImage)})`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/40 dark:from-bg dark:via-bg/60 dark:to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-border-default text-xs font-bold text-brand-lime mb-4">
                <Trophy className="w-3.5 h-3.5" /> {tournament.sport_type}
              </span>
              <h1 className="font-sans text-4xl font-extrabold text-text-main tracking-tight mb-2">
                {tournament.name}
              </h1>
              <p className="text-text-muted text-sm max-w-2xl">
                {tournament.tournament_type} · {tournament.bracket_type} bracket
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="font-sans text-xl font-bold tracking-tight mb-3">
                  About this tournament
                </h2>
                <p className="text-text-muted text-sm leading-relaxed">
                  {tournament.description || "No description provided."}
                </p>
                {tournament.rules && (
                  <div className="mt-4 rounded-xl border border-border-default bg-surface p-4 shadow-sm">
                    <h3 className="font-sans text-sm font-bold tracking-tight mb-2">Rules</h3>
                    <p className="text-text-muted text-sm whitespace-pre-line">
                      {tournament.rules}
                    </p>
                  </div>
                )}
              </section>

              <section>
                <h2 className="font-sans text-xl font-bold tracking-tight mb-3">
                  Tournament details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-xl border border-border-default bg-surface p-3.5 shadow-sm">
                    <CalendarDays className="w-4 h-4 text-brand-lime shrink-0" />
                    <div>
                      <p className="text-xs text-text-muted">Starts</p>
                      <p className="text-sm font-semibold">
                        {formatDate(tournament.start_date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-border-default bg-surface p-3.5 shadow-sm">
                    <Timer className="w-4 h-4 text-brand-lime shrink-0" />
                    <div>
                      <p className="text-xs text-text-muted">
                        Registration closes
                      </p>
                      <p
                        className={`text-sm font-semibold ${
                          registrationClosed ? "text-error" : ""
                        }`}
                      >
                        {formatDate(tournament.registration_deadline)}
                        {registrationClosed ? " · closed" : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-border-default bg-surface p-3.5 shadow-sm">
                    <Users className="w-4 h-4 text-brand-lime shrink-0" />
                    <div>
                      <p className="text-xs text-text-muted">
                        {isTeamEvent ? "Team size" : "Entry type"}
                      </p>
                      <p className="text-sm font-semibold">
                        {isTeamEvent
                          ? `${tournament.min_team_size ?? 1}–${tournament.max_team_size} players`
                          : "Individual entry"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-border-default bg-surface p-3.5 shadow-sm">
                    <IndianRupee className="w-4 h-4 text-brand-lime shrink-0" />
                    <div>
                      <p className="text-xs text-text-muted">Prize pool</p>
                      <p className="text-sm font-semibold tabular-nums">
                        {tournament.prize_pool
                          ? `₹${tournament.prize_pool.toLocaleString()}`
                          : "Trophy"}
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="md:col-span-1">
              <div className="rounded-xl border border-border-default bg-surface shadow-sm p-5 sticky top-24">
                <p className="text-xs text-text-muted mb-1">Entry fee</p>
                <p className="font-sans text-3xl font-extrabold text-text-main tabular-nums mb-4">
                  ₹{tournament.entry_fee}
                  <span className="text-sm font-medium text-text-muted">
                    {" "}
                    / {entryUnit}
                  </span>
                </p>
                <div className="flex items-center gap-1.5 text-sm text-text-muted mb-5">
                  <Users className="w-4 h-4" />
                  <span className="tabular-nums">
                    Max {tournament.max_participants}
                  </span>{" "}
                  {entryUnit === "team" ? "teams" : "players"}
                </div>
                {tournament.entry_fee === 0 && (
                  <p className="text-xs text-text-muted -mt-3 mb-4">
                    Free entry — the organizer approves each registration,
                    and your pass is issued after approval.
                  </p>
                )}

                {!isOpen || registrationClosed ? (
                  <div className="w-full bg-border-default text-text-muted font-bold text-sm py-3.5 rounded-md cursor-not-allowed text-center">
                    Registration Closed
                  </div>
                ) : viewOnly ? (
                  <div className="flex flex-col gap-2">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.turfzo.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-extrabold text-sm py-3.5 rounded-md transition-all duration-200 text-center cursor-pointer shadow-sm active:scale-[0.99] inline-flex items-center justify-center gap-2"
                    >
                      <Smartphone className="w-4 h-4" />
                      Register on the Turfzo App
                    </a>
                    <p className="text-center text-xs text-text-muted">
                      Tournament registrations are available on the Turfzo app
                      only.
                    </p>
                  </div>
                ) : (
                  <Link
                    href={`/tournaments?id=${tournamentId}`}
                    rel="nofollow"
                    className="w-full bg-brand-lime hover:bg-brand-lime-hover text-white dark:text-black font-extrabold text-sm py-3.5 rounded-md transition-all duration-200 text-center cursor-pointer shadow-sm active:scale-[0.99] inline-flex items-center justify-center gap-2"
                  >
                    {isTeamEvent ? "Register Team" : "Register"}
                  </Link>
                )}

                <p className="mt-4 text-center text-xs text-text-muted">
                  <MapPin className="w-3 h-3 inline mr-1" />
                  Managed by the tournament organizer on Turfzo
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
