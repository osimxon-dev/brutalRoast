import { liveModel } from "@/lib/models";

/** `home` bosh sahifadagi tartib (1–6). Javoblar faqat kodda tekshirilgan faktlardan (spec 7.8). */
export type FaqItem = { q: string; a: string; home?: number; link?: { href: string; label: string } };
export type FaqGroup = { id: "roast" | "account" | "privacy" | "payments"; title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "roast",
    title: "The roast",
    items: [
      {
        q: "Is the roast free?",
        a: "Yes. Create a free account and you get the score, the verdict and the three biggest problems at no cost.",
        home: 1,
      },
      {
        q: "Which pages can you roast?",
        a: "Any public page. Pages behind a login, localhost and private network addresses won't work.",
        home: 4,
      },
      {
        q: "Which model reads my page?",
        a: `${liveModel().name} by default. The model directory shows every model we track and which ones are connected.`,
        home: 5,
      },
      {
        q: "How accurate is it?",
        a: "It is an informed opinion, not a guarantee. Treat each point as a strong guess and test the change.",
        home: 6,
      },
      {
        q: "Who can see my report?",
        a: "Anyone with its link. We ask search engines not to index reports, and there is no public list of them. Share the link only with people you want to see it.",
      },
    ],
  },
  {
    id: "account",
    title: "Account and limits",
    items: [
      {
        q: "Why do I need an account?",
        a: "Each account can run up to 5 roasts an hour and 20 a day. That limit keeps the free roast free.",
        home: 2,
      },
      {
        q: "Can I sign in with Google?",
        a: "Yes. You can sign in with Google or with an email address and a password.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy",
    items: [
      {
        q: "What do you store?",
        a: "The address you submit, a link to the screenshot of that page, the report, when you ran it and which account ran it. Your password is kept by our sign-in provider, not by us.",
        link: { href: "/privacy", label: "Read the privacy page" },
      },
    ],
  },
  {
    id: "payments",
    title: "Payments",
    items: [
      {
        q: "What does the full fix include?",
        a: "A rewritten hero (headline, subheadline and button), three value propositions and seven fixes with the exact copy to paste. It costs $5, once per roast.",
        home: 3,
      },
      {
        q: "How do I buy the full fix?",
        a: "Open the report of a roast you ran and choose Unlock for $5. If the report says Coming soon, payments are not open yet.",
      },
      {
        q: "Can I get a refund?",
        a: "Yes. Reply to the order email from Polar within 14 days of buying and we return the full $5, no questions asked. The full fix is then locked again.",
      },
      {
        q: "Who handles the payment?",
        a: "Polar sells the full fix as our reseller. Polar takes the card and handles tax. We never see your card details.",
      },
      {
        q: "Do I pay anything for the free roast?",
        a: "No. The free roast needs an account, not a card.",
      },
    ],
  },
];

/** Bosh sahifadagi 6 ta savol, avvalgi tartibda. */
export function homeFaq(): FaqItem[] {
  return FAQ_GROUPS.flatMap((g) => g.items)
    .filter((i) => i.home !== undefined)
    .sort((a, b) => a.home! - b.home!);
}
