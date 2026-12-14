import ExploreClient from "@/components/explore/explore-client";
import { convexClient } from "@/lib/convex";
import { isTestVenue } from "@/lib/venue-utils";
import type { Turf } from "@/lib/types";

export const revalidate = 300;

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
