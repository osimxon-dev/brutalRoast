import type { DocSection } from "@/lib/guides";

/**
 * Maxfiylik va shartlar matni. Faqat kod hozir qiladigan narsa yoziladi (spec 7.6–7.8).
 * Aloqa bo'limi yo'q: foydalanuvchi email qo'ymaslikni tanladi. Qaytarish so'rovi Polar buyurtma xatiga javob orqali keladi.
 */
export const LEGAL_UPDATED = "2026-12-08";

export const PRIVACY: DocSection[] = [
  {
    heading: "What we collect",
    paragraphs: [
      "BrutalRoast keeps only what it needs to make a roast and show it to you later.",
    ],
    list: [
      "Your account. Supabase Auth stores your email address. If you sign up with a password, Supabase stores a hash of it, never the password itself. If you sign in with Google, Google shares your email address and basic profile with us.",
      "Each roast. The address of the page you submitted, a link to its screenshot, the score, the written report, whether the report was hidden by moderation, whether the full fix was bought, your account and the time.",
      "Limits. To stop abuse we count roasts per account and per IP address. We store a hashed key, not the IP address itself, together with the count.",
      "Errors. If a finished report cannot be saved, we keep a copy with the page address and the error message so it can be recovered.",
    ],
  },
  {
    heading: "How we use it",
    paragraphs: [
      "We use this information to make the roast, show you the report, keep the limits fair and fix problems when something breaks. We do not sell it, and we do not use it for advertising.",
      "Reports are checked for abusive or hateful wording. A report that fails this check is hidden.",
    ],
  },
  {
    heading: "Services that process it",
    paragraphs: ["A few services do part of the work. Each one sees only what it needs for that part."],
    list: [
      "Supabase stores accounts, roasts and limits, and handles sign-in.",
      "Microlink opens the page you submit, takes a screenshot and reads its title, description and text.",
      "The Google Gemini API receives the screenshot and the page text and writes the report.",
      "Vercel hosts the site and keeps standard request logs. We also log the timing of each Gemini, Microlink and Polar call.",
      "Polar handles payments. When you open the checkout, we send it your email address, your account ID and the roast ID. Polar collects the payment details; we never see your card.",
    ],
  },
  {
    heading: "What is public",
    paragraphs: [
      "Anyone with the link to a report can open it. Report pages ask search engines not to index them, and there is no public list of reports. Share a link only with people you want to see the report.",
      "The page you roast was already public. The report about it is not tied to your name on the page.",
    ],
  },
  {
    heading: "Cookies",
    paragraphs: [
      "We use only the cookies Supabase needs to keep you signed in. There are no analytics or advertising cookies.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "Accounts, roasts and the hashed limit counters stay until they are removed. Nothing deletes them automatically today. Request logs are kept by Vercel under its own retention rules.",
    ],
  },
  {
    heading: "Your choices",
    paragraphs: [
      "You can choose not to share a report link, and you can sign out at any time. There is no self-serve way yet to delete an account or its roasts. We will add one, and update this page when we do.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "When what we collect or how we use it changes, we will update this page and the date at the top.",
    ],
  },
];

export const TERMS: DocSection[] = [
  {
    heading: "Using BrutalRoast",
    paragraphs: [
      "BrutalRoast reads a public landing page and writes a critique of it. By using the site you agree to these terms. If you do not agree, please do not use it.",
    ],
  },
  {
    heading: "Your account",
    paragraphs: [
      "You need a free account to roast a page. Keep your sign-in details to yourself; you are responsible for what is done with your account.",
    ],
  },
  {
    heading: "Fair use",
    paragraphs: ["Please use BrutalRoast the way it is meant to be used."],
    list: [
      "Stay within the limits on how many roasts an account can make.",
      "Do not roast pages in bulk with scripts or other automated tools.",
      "Do not try to break, overload or get around the service or its limits.",
      "Submit only public pages, not pages behind a sign-in or private addresses.",
    ],
  },
  {
    heading: "Reports are opinions",
    paragraphs: [
      "A report is written by an AI model. It is an opinion about a page, not a guarantee of results, and it can be wrong. Use your own judgment before you change anything.",
    ],
  },
  {
    heading: "Your content",
    paragraphs: [
      "The page you submit stays yours. You are free to use the report however you like, including sharing it or quoting it.",
    ],
  },
  {
    heading: "Shared links",
    paragraphs: [
      "Anyone with the link to a report can read it. If you share a link, the people you share it with can share it too.",
    ],
  },
  {
    heading: "Payments",
    paragraphs: [
      "The full fix costs $5, paid once per roast. Polar sells it as our reseller and handles tax.",
      "If you reply to the order email from Polar within 14 days of buying, we refund the $5 in full and the full fix is locked again.",
      "Polar may also refund an order on its own to prevent a card dispute. The full fix is then locked again.",
    ],
  },
  {
    heading: "Changes to the service",
    paragraphs: [
      "BrutalRoast is new and will change. We may add, change or remove features, models and limits.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "When these terms change, we will update this page and the date at the top. Using the site after a change means you accept the new terms.",
    ],
  },
];
