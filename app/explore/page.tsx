import type { Metadata } from "next";
import ExploreClient from "@/components/explore/explore-client";
import { convexClient } from "@/lib/convex";
import { isTestVenue } from "@/lib/venue-utils";
import type { Turf } from "@/lib/types";

export const revalidate = 300;

type ExplorePageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

/**
 * /explore?city=...&sport=...&turfId=... URLs are client-side filtered views
 * of the same listing page. Keep /explore itself indexable, but keep the
 * query-string variants out of the index: Google was reporting dozens of
 * them as Soft 404 / "Alternative page with proper canonical tag".
 */
export async function generateMetadata({
  searchParams,
}: ExplorePageProps): Promise<Metadata> {
  const params = searchParams ? await searchParams : {};
  return Object.keys(params).length > 0
    ? { robots: { index: false, follow: true } }
    : {};
}

export default async function ExplorePage() {
  let initialTurfs: Turf[] | undefined;

  if (process.env.NEXT_PUBLIC_CONVEX_DEPLOYMENT_URL) {
    try {
      const data = await convexClient.query<Turf[]>("turfs:getAvailable", {});
      // Seed rows such as "Lords Cricket Ground (Mock)" exist in the backend
      // and are bookable in dev, but they must never reach a public listing.
      initialTurfs = (data ?? []).filter((t) => !isTestVenue(t));
    } catch {
      initialTurfs = undefined;
    }
  }

  return <ExploreClient initialTurfs={initialTurfs} />;
}
