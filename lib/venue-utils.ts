/**
 * Pure venue helpers shared by server components and client components.
 *
 * Kept in its own module (no Convex/Next imports) so a `"use client"` file can
 * import it without pulling the backend client into the browser bundle.
 */

/** Seed venues are named "... (Mock)" in turfzo-backend/convex/seed.ts. */
const TEST_VENUE_NAME = /\(mock\)/i;

/**
 * True for seed/fixture venues that must never be indexed, linked from a
 * public page, or show up in the explore/home listings. They still exist in
 * the database (bookings reference them), so every public read filters them
 * out instead of deleting the row.
 */
export function isTestVenue(venue: { name?: string | null }): boolean {
  return TEST_VENUE_NAME.test(venue.name ?? "");
}
