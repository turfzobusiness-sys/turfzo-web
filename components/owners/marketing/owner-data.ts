export interface OwnerFaqItem {
  question: string;
  answer: string;
}

export const OWNER_FAQS: OwnerFaqItem[] = [
  {
    question: "What does it cost to list my turf before and after launch?",
    answer:
      "Listing your venue, setting up slots, and accessing the Web Partner Console and Android Partner App is ₹0 per month. Turfzo charges a flat 5% commission only on completed online bookings and paid online tournament entries — you keep 95%. Walk-in cash bookings logged on your calendar carry ₹0 commission.",
  },
  {
    question: "How and when do payouts settle?",
    answer:
      "Online booking payments are collected upfront via Cashfree when players reserve a slot. Once a slot is completed, 95% of the booking value moves to your available balance. You can request payouts directly to your verified UPI ID or Bank Account (IFSC/NEFT/IMPS) with a 24-hour settlement turnaround.",
  },
  {
    question: "Do I pay commission on my regular offline cash or academy bookings?",
    answer:
      "No. You can record walk-in cash bookings and bulk-block recurring hours for coaching academies, maintenance, or holidays directly inside your calendar. Turfzo charges ₹0 fee on cash walk-ins while locking the slot online so double bookings never happen.",
  },
  {
    question: "How does Story Slot Poster marketing work?",
    answer:
      "From the Turfzo Partner App, you select any open slots for today or upcoming days to export a ready-to-share 1080×1920 (9:16) poster tailored for WhatsApp Status and Instagram Stories. Every poster carries a direct link that drops players straight onto checkout for that exact hour.",
  },
  {
    question: "Does Turfzo support late-night / overnight or 24-hour arenas?",
    answer:
      "Yes. Both the Partner App and Web Console support standard schedules, overnight venues (such as 6 PM to 2 AM), and continuous 24-hour schedules with customizable weekly working days.",
  },
  {
    question: "How many venues can one partner account manage, and how long does approval take?",
    answer:
      "Each verified partner account can manage up to 2 approved venues under one dashboard with cross-venue analytics and multi-turf bulk blocking. After you complete the 4-step onboarding wizard (Business Details, Venue Setup, Bank/UPI Details, Review & Submit), our team typically verifies listings within 2–4 hours (under 24h SLA).",
  },
];
