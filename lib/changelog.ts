/**
 * "What's new" sahifasi. Faqat foydalanuvchi sezadigan o'zgarishlar, eng yangisi tepada.
 * Har bir qator `git log --date=short` bilan solishtirilgan (spec 7.9).
 */
export type ChangelogEntry = { date: string; items: string[] };

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: "2026-12-10",
    items: [
      "A wider layout across the site, with new scroll effects on the home page.",
      "Sign out moved into an account menu, and your email no longer shows in the header.",
    ],
  },
  {
    date: "2026-12-07",
    items: [
      "A cleaner result page that is easier to scan.",
      "The site follows your system's dark appearance.",
      "New pages: How it works, Pricing, FAQ, Guides, Privacy, Terms and this one, with a new header menu and footer.",
    ],
  },
  {
    date: "2026-12-06",
    items: [
      "Choose which AI model reads your page on the roast page.",
      "A new light design across the site.",
    ],
  },
  {
    date: "2026-12-05",
    items: [
      "Roasts are written by Gemini 3.5 Flash-Lite.",
      "Screenshots are more reliable.",
      "Sign-in links that fail now say what went wrong.",
    ],
  },
  {
    date: "2026-12-04",
    items: [
      "Sign up with an email and password, or with Google. A free account is needed to roast a page.",
      "Fairer limits for people who share a network.",
      "A finished report is no longer lost if saving it fails the first time.",
      "Pages fit small phone screens.",
    ],
  },
  {
    date: "2026-12-03",
    items: [
      "Limits on how many roasts can be made in an hour and in a day.",
      "Roasting the same page again within 24 hours opens the report you already have.",
      "Reports with abusive wording are hidden.",
    ],
  },
  {
    date: "2026-12-02",
    items: [
      "The first version: paste a page address, get a score and fixes, and share the report.",
      "A directory of AI models and the labs that make them.",
    ],
  },
];
