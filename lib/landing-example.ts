import type { RoastPublic } from "@/lib/types";

export type LandingExample = Pick<RoastPublic, "score" | "score_label" | "savage_summary" | "free_points"> & {
  host: string;
  sample: true;
};

/**
 * Bosh sahifadagi namuna hisobot. VAQTINCHALIK: foydalanuvchi haqiqiy roast tanlaguncha (spec 14-bo'lim),
 * sahifada "Example" belgisi bilan ko'rsatiladi. Faqat bepul qism: pullik ma'lumot bu yerga qo'shilmaydi.
 */
export const LANDING_EXAMPLE: LandingExample = {
  host: "example.com",
  score: 4.2,
  score_label: "Polished, but vague",
  savage_summary:
    "The page looks finished but never says what the product does. Visitors leave before they find out who it is for.",
  free_points: [
    {
      title: "The headline could be anyone's",
      roast: "“Build the future of work” fits a thousand companies. Say what the product does, in plain words.",
    },
    {
      title: "Two buttons, no decision",
      roast: "“Get started” and “Book a demo” fight for the same click. Pick one action and make it obvious.",
    },
    {
      title: "Proof with no names",
      roast: "“Loved by thousands of teams” has no logo, name or number behind it. Show one real customer.",
    },
  ],
  sample: true,
};
