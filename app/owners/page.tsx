import OwnersPageClient from "@/components/owners/marketing/OwnersPageClient";
import { OWNER_FAQS } from "@/components/owners/marketing/owner-data";
import {
  BreadcrumbListSchema,
  FAQPageSchema,
  SoftwareApplicationSchema,
} from "@/lib/schema";
import { convexClient } from "@/lib/convex";
import type { Turf } from "@/lib/types";
import { isTestVenue } from "@/lib/venue-utils";

export const revalidate = 300;

export default async function OwnersPage() {
  let liveVenueCount = 0;

  try {
    const turfs =
      (await convexClient.query<Turf[]>("turfs:getAvailable", {})) ?? [];
    liveVenueCount = turfs.filter((t) => !isTestVenue(t)).length;
  } catch {
    liveVenueCount = 0;
  }

  return (
    <>
      <BreadcrumbListSchema
        items={[
          { name: "Home", url: "https://turfzo.app" },
          { name: "For Turf Owners", url: "https://turfzo.app/owners" },
        ]}
      />
      <SoftwareApplicationSchema
        name="Turfzo Partner Operating System"
        description="Booking calendar, walk-in cash ledger, multi-turf bulk slot blocking, dynamic pricing, promo codes, 9:16 WhatsApp/Instagram Story slot posters, player CRM segmentation, automated reminders, and 24-hour payouts for sports venue owners."
        url="https://turfzo.app/owners"
        offersDescription="₹0 monthly subscription; 95% online owner payout (5% commission on completed online bookings); ₹0 fee on walk-in cash bookings."
        featureList={[
          "Server-enforced atomic slot locks",
          "Walk-in cash ledger with 0% commission",
          "Dynamic pricing rules & promo code engine",
          "1080x1920 WhatsApp & Instagram Story Slot Posters",
          "Revenue forecasting & 24-hour UPI/Bank payouts",
          "Customer CRM segmentation & automated reminders",
          "Single-elimination knockout tournament brackets",
        ]}
      />
      <FAQPageSchema items={OWNER_FAQS} />
      <OwnersPageClient liveVenueCount={liveVenueCount} />
    </>
  );
}
