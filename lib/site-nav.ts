import { MODELS, VENDORS, liveModel } from "@/lib/models";
import { GUIDES } from "@/lib/guides";

/**
 * Header va footer havolalarining yagona manbai (spec 8-bo'lim). Faqat server komponentlaridan
 * chaqiriladi: klient header tayyor massivlarni prop orqali oladi va bu yerdan faqat `import type` qiladi.
 */
export type NavLink = { label: string; href: string; note?: string };
export type NavGroup = { heading: string; size: "large" | "small"; links: NavLink[] };
export type NavMenu = { label: string; groups: NavGroup[] };
export type FooterColumn = { heading: string; links: NavLink[] };

const live = liveModel();
const liveLink: NavLink = { label: live.name, href: `/models/${live.slug}`, note: "Live" };
const guideLinks: NavLink[] = GUIDES.map((g) => ({ label: g.short, href: `/guides/${g.slug}` }));
const labLinks: NavLink[] = VENDORS.map((v) => ({ label: v.name, href: `/vendors/${v.id}` }));
const flagshipLinks: NavLink[] = MODELS.filter((m) => m.kind === "Flagship").map((m) => ({
  label: m.name,
  href: `/models/${m.slug}`,
}));

export const HEADER_MENUS: NavMenu[] = [
  {
    label: "Roast",
    groups: [
      {
        heading: "Roast a page",
        size: "large",
        links: [
          { label: "Roast my page", href: "/roast" },
          { label: "How it works", href: "/how-it-works" },
          { label: "See an example", href: "/#example" },
        ],
      },
      {
        heading: "Plans",
        size: "small",
        links: [
          { label: "Pricing", href: "/pricing" },
          { label: "Free roast", href: "/pricing#plan-free" },
          { label: "Full fix", href: "/pricing#plan-full" },
        ],
      },
      {
        heading: "Help",
        size: "small",
        links: [
          { label: "FAQ", href: "/faq" },
          { label: "Privacy", href: "/privacy" },
          { label: "What's new", href: "/changelog" },
        ],
      },
    ],
  },
  {
    label: "Learn",
    groups: [
      {
        heading: "Guides",
        size: "large",
        links: [{ label: "All guides", href: "/guides" }, ...guideLinks],
      },
      {
        heading: "Before you roast",
        size: "small",
        links: [
          { label: "How it works", href: "/how-it-works" },
          { label: "What the score means", href: "/how-it-works#score" },
          { label: "FAQ", href: "/faq" },
        ],
      },
    ],
  },
  {
    label: "Models",
    groups: [
      {
        heading: "Explore models",
        size: "large",
        links: [{ label: "All models", href: "/models" }, { label: "AI labs", href: "/vendors" }, liveLink],
      },
      { heading: "By lab", size: "small", links: labLinks },
      { heading: "Flagship models", size: "small", links: flagshipLinks },
    ],
  },
];

export const HEADER_LINKS: NavLink[] = [{ label: "Pricing", href: "/pricing" }];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Product",
    links: [
      { label: "Roast my page", href: "/roast" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
      { label: "What's new", href: "/changelog" },
    ],
  },
  { heading: "Learn", links: [{ label: "All guides", href: "/guides" }, ...guideLinks] },
  { heading: "Models", links: [{ label: "All models", href: "/models" }, liveLink, ...flagshipLinks] },
  { heading: "AI labs", links: [{ label: "All labs", href: "/vendors" }, ...labLinks] },
];

export const LEGAL_LINKS: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
