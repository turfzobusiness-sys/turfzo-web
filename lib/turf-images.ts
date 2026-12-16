export interface TurfImageInput {
  name?: string;
  title?: string;
  sport_type?: string;
  sport?: string;
  image_url?: string;
}

/**
 * First-party remote image hosts the app is allowed to load.
 *
 * MUST stay in sync with `images.remotePatterns` and the CSP `img-src` list
 * in next.config.ts. Third-party stock CDNs (Unsplash/Pexels) are excluded
 * here so stale external seed URLs never 404 at runtime; verified seed photos
 * are stored locally under `public/images/venues/`.
 */
const ALLOWED_REMOTE_IMAGE_HOSTS = new Set([
  // Convex storage (owner uploads resolve here) — PROD, STAGING, and DEV hosts.
  "dependable-donkey-330.eu-west-1.convex.cloud",
  "dependable-donkey-330.eu-west-1.convex.site",
  "healthy-panther-67.eu-west-1.convex.cloud",
  "healthy-panther-67.eu-west-1.convex.site",
  "woozy-husky-516.eu-west-1.convex.cloud",
  "woozy-husky-516.eu-west-1.convex.site",
  // Google sign-in avatars (Firebase photoURL).
  "lh3.googleusercontent.com",
]);

/**
 * Seed stock photo IDs downloaded and served from `public/images/venues/`
 * so legacy Convex seed rows render crisp local WebPs instead of hotlinking.
 */
const LOCAL_SEED_PHOTO_MAP: Array<[string, string]> = [
  ["photo-1574629810360-7efbbe195018", "/images/venues/football-green-valley.webp"],
  ["photo-1551958219-acbc608c6377", "/images/venues/football-olympic.webp"],
  ["photo-1531415074968-036ba1b575da", "/images/venues/cricket-lords.webp"],
];

/** True when `url` is an absolute https URL on an allow-listed first-party host. */
export function isAllowedRemoteImage(url: string | undefined | null): boolean {
  if (!url) return false;
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;
  return ALLOWED_REMOTE_IMAGE_HOSTS.has(parsed.hostname.toLowerCase());
}

/** Deterministic local WebP fallback matched by sport and venue name. */
export function getFallbackTurfImage(t: TurfImageInput): string {
  const sport = (t.sport_type || t.sport || "").toLowerCase();
  const name = (t.name || t.title || "").toLowerCase();
  if (sport.includes("cricket")) {
    return "/images/venues/cricket-1.webp";
  }
  if (sport.includes("badminton")) {
    return "/images/venues/badminton-1.webp";
  }
  if (sport.includes("tennis")) {
    return name.includes("clay") ? "/images/venues/tennis-2.webp" : "/images/venues/tennis-1.webp";
  }
  if (name.includes("arena") || name.includes("club")) {
    return "/images/venues/football-2.webp";
  }
  return "/images/venues/football-1.webp";
}

export function getLocalTurfImage(t: TurfImageInput): string {
  const raw = (t.image_url ?? "").trim();
  if (raw) {
    for (const [seedId, localPath] of LOCAL_SEED_PHOTO_MAP) {
      if (raw.includes(seedId)) return localPath;
    }
    if (isAllowedRemoteImage(raw)) {
      return raw;
    }
  }
  return getFallbackTurfImage(t);
}

export function getFallbackTournamentImage(): string {
  return "/images/marketing/tournaments/tournament-hero.webp";
}

export function getLocalTournamentImage(t: TurfImageInput): string {
  const raw = (t.image_url ?? "").trim();
  if (raw && isAllowedRemoteImage(raw)) {
    return raw;
  }
  return getFallbackTournamentImage();
}
