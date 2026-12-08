/**
 * Qo'llanmalar: roast birinchi ko'radigan qismlar. Faqat umumiy amaliyot, raqam, tadqiqot
 * yoki haqiqiy kompaniya nomi yo'q (spec 7.5). Misollar o'ylab topilgan mahsulot haqida va shunday deyiladi.
 */
export type DocSection = { heading: string; paragraphs: string[]; list?: string[] };

export type Guide = {
  slug: string;
  title: string;
  /** Menyu va footer uchun qisqa nom. */
  short: string;
  summary: string;
  sections: DocSection[];
  checklist: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "above-the-fold",
    title: "The first screen",
    short: "The first screen",
    summary: "What a visitor should understand before they scroll: what this is, who it is for and what to do next.",
    sections: [
      {
        heading: "The job of the first screen",
        paragraphs: [
          "Most visitors decide whether to stay before they scroll. They are not reading yet. They are scanning for a reason to keep going, and the first screen is where they look for it.",
          "That screen has one job: make the page worth a second look. It does not need to explain every feature or answer every question. It needs to answer three questions quickly, and leave the rest to the sections below.",
        ],
      },
      {
        heading: "Three questions to answer",
        paragraphs: [
          "A visitor who lands on your page is asking, often without noticing, the same three things. If the first screen answers all three, the visitor has a reason to scroll. If it misses one, they have to work for it, and many won't.",
        ],
        list: [
          "What is this? Name the thing in plain words. A product, a service, a tool, a course.",
          "Is it for me? Say who it serves, or what situation it is built for.",
          "What do I do next? Show one clear action, with a button that says what happens.",
        ],
      },
      {
        heading: "What usually goes wrong",
        paragraphs: [
          "The most common problem is a clever line that says nothing. A headline like \"Work, reimagined\" sounds polished, but a visitor cannot tell whether the page sells a desk, a calendar app or a consulting service.",
          "The second is a crowded screen. When a hero holds a headline, two paragraphs, four buttons, a video and a row of badges, nothing stands out, and the visitor has to choose where to look before they know what the page is about.",
          "The third is a picture that does not help. A stock photo of people smiling at a laptop takes up the most space on the screen and explains nothing. A screenshot of the product, or a picture of the result, does more work in the same space.",
        ],
      },
      {
        heading: "A quick test",
        paragraphs: [
          "Show your first screen to someone who has never seen the product, for about five seconds. Then hide it and ask what the page offers and what they would click. If they hesitate on either answer, the screen needs work before anything below it does.",
          "You can run the same test alone. Cover everything except the first screen, read it as if you had arrived from a search result, and write down the three answers in one line each. If you cannot, a visitor cannot either.",
        ],
      },
      {
        heading: "An example",
        paragraphs: [
          "Here is a made-up product, a tool that turns meeting recordings into notes. A weak first screen reads \"Meetings, made smarter\" with a button that says \"Learn more\".",
          "A stronger one reads \"Meeting notes, written for you\", with a subheadline that says it listens to your calls and sends a summary with decisions and next steps, and a button that says \"Try it on your next call\". It is less elegant, but a visitor knows what it is, who it is for and what happens when they click.",
        ],
      },
    ],
    checklist: [
      "The headline names what the product is or does.",
      "The subheadline says who it is for or what problem it solves.",
      "There is one primary button, and its label says what happens next.",
      "The image shows the product or the result, not a generic scene.",
      "Nothing on the first screen competes with the main action.",
      "A stranger can say what the page offers after a few seconds.",
    ],
  },
  {
    slug: "headlines",
    title: "Headlines that say what you do",
    short: "Headlines",
    summary: "Why clear beats clever, how to name the outcome, and what the subheadline is for.",
    sections: [
      {
        heading: "Clear beats clever",
        paragraphs: [
          "A headline is the first sentence most visitors read, and often the only one. When it is clever, the visitor has to decode it. When it is clear, they can decide right away whether the page is for them.",
          "Clever headlines are tempting because they feel like branding. But a phrase that only makes sense once you already know the product does not help the people who don't. Save wordplay for a line further down, where the visitor already understands what you sell.",
        ],
      },
      {
        heading: "Name the outcome",
        paragraphs: [
          "People do not want a tool for its own sake. They want what the tool does for them. A headline that names the outcome gives the visitor a reason to care before they know how the product works.",
          "Compare \"An AI scheduling assistant\" with \"Book meetings without the back-and-forth\". The first describes the product. The second describes the visitor's day after they use it. Both can be true; the second is easier to want.",
          "Be specific about the outcome. \"Save time\" could describe almost anything. \"Send invoices in two clicks\" could only describe one kind of product, which is exactly the point.",
        ],
      },
      {
        heading: "Let the subheadline explain",
        paragraphs: [
          "A headline cannot carry everything, and it should not try. Keep it short enough to read at a glance, and give the explaining to the subheadline: what the product is, who it is for, or how it gets the result the headline promises.",
          "Together, the two lines should answer what the product does and why it matters. If either line could be deleted without losing anything, one of them is not doing its job.",
        ],
      },
      {
        heading: "Words to watch",
        paragraphs: [
          "Some words appear on so many pages that visitors no longer see them. They make a headline longer without making it clearer. When you find one, ask what it means for your product in particular and write that instead.",
        ],
        list: [
          "Empty superlatives such as \"best\", \"ultimate\" or \"next-generation\".",
          "Vague verbs such as \"empower\", \"transform\" or \"elevate\".",
          "Category words without a subject, such as \"the platform for growth\".",
          "Inside jargon that only your team uses.",
        ],
      },
      {
        heading: "Rewriting a headline",
        paragraphs: [
          "Start by writing what the product does in one plain sentence, as you would explain it to a friend. That sentence is often a better headline than the one on the page. Then cut words until it still makes sense, and read it aloud.",
          "For a made-up bookkeeping app, \"Financial clarity for modern teams\" becomes \"Your books, done every week\", with a subheadline that says a bookkeeper reconciles your accounts and sends a report each Friday. The second version is plainer, and it tells a visitor exactly what they would be paying for.",
        ],
      },
    ],
    checklist: [
      "The headline makes sense to someone who has never heard of the product.",
      "It names an outcome the visitor wants, not only a feature.",
      "It is specific enough that it could not describe a competitor.",
      "The subheadline explains what the product is and who it is for.",
      "No empty superlatives or vague verbs.",
      "It reads naturally when said aloud.",
    ],
  },
  {
    slug: "calls-to-action",
    title: "Calls to action people click",
    short: "Calls to action",
    summary: "One primary action per page, labels that say what happens, and fewer reasons to hesitate.",
    sections: [
      {
        heading: "One primary action",
        paragraphs: [
          "Every landing page should have one thing it most wants a visitor to do. Sign up, book a call, start a trial, buy. When a page asks for several things with equal weight, visitors have to choose, and choosing is where many of them stop.",
          "That does not mean only one button. It means one button that looks primary, repeated where it makes sense, with any other actions styled as quieter links. A visitor should never wonder which button is the main one.",
        ],
      },
      {
        heading: "Labels that say what happens",
        paragraphs: [
          "A button label is a promise about the next screen. \"Submit\", \"Learn more\" and \"Get started\" are common because they fit anywhere, and that is the problem: they tell the visitor nothing about what they are agreeing to.",
          "A better label starts with a verb and names the result. \"Start my free trial\", \"Book a 20-minute demo\", \"See pricing\". The visitor knows what will happen before they click, which makes the click feel safer.",
        ],
        list: [
          "Start with a verb: start, book, get, see, try.",
          "Name the thing they get, not the form they fill in.",
          "Keep it short enough to read without stopping.",
          "Use the same words on the next screen, so the promise is kept.",
        ],
      },
      {
        heading: "Placement",
        paragraphs: [
          "Put the primary button on the first screen, close to the headline that gives the reason to click. Visitors who are already convinced should not have to scroll to act.",
          "Then repeat it after the sections that answer doubts: how it works, what it costs, what others say. A visitor who needed those answers is ready to act at the end of them, and the button should be there when they are.",
        ],
      },
      {
        heading: "Reduce the hesitation",
        paragraphs: [
          "Right before a click, visitors ask what it will cost them: money, time, personal details, a commitment. A short line next to the button can answer that question before it becomes a reason to leave.",
          "Only write what is true. If a trial needs a card, say so. If the call is with a salesperson, say so. A line that removes a doubt helps. A line that hides a catch costs you the visitor's trust on the next screen.",
        ],
      },
      {
        heading: "An example",
        paragraphs: [
          "A made-up language course shows three equal buttons on its first screen: \"Sign up\", \"Watch video\" and \"Contact us\". A stronger version keeps one dark button, \"Start your first lesson\", with a quiet line under it saying the first lesson is free, and moves the video and the contact link lower down, where they support the decision instead of competing with it.",
        ],
      },
    ],
    checklist: [
      "The page has one primary action, and it looks primary.",
      "The button label starts with a verb and names the result.",
      "The primary button appears on the first screen.",
      "It appears again after the sections that answer doubts.",
      "A short, true line next to the button answers what it costs.",
      "The next screen keeps the promise the label made.",
    ],
  },
  {
    slug: "social-proof",
    title: "Social proof that earns trust",
    short: "Social proof",
    summary: "Use only real proof, make it specific, and place it next to the claim it supports.",
    sections: [
      {
        heading: "Why proof matters",
        paragraphs: [
          "A landing page makes claims, and visitors know the page was written by the people who want their money. Proof is anything that shows the claims are true from someone other than you: customers, results, reviews, the people and companies that already use the product.",
          "Good proof does not need to be loud. It needs to be believable, and it needs to answer the doubt the visitor has at that moment.",
        ],
      },
      {
        heading: "Real proof only",
        paragraphs: [
          "Invented testimonials, logos of companies that are not customers and numbers nobody can check are easy to spot, and they damage every true thing on the page. If you are new and have little proof, it is better to show less than to make some up.",
          "An early product can still show real things: a quote from a beta user who agreed to be named, a short description of who is using it today, a demo that lets visitors see the product for themselves, or a clear refund policy that takes the risk off their side.",
        ],
      },
      {
        heading: "Specific beats general",
        paragraphs: [
          "\"Great product, highly recommend\" could be about anything, so it proves almost nothing. A testimonial earns trust when it is specific: who said it, what they used the product for and what changed afterwards.",
          "When you ask customers for a quote, ask about the situation before they used the product and what is different now. Their answer in their own words is usually more convincing than anything you could write for them.",
        ],
        list: [
          "A real name and role, with permission, beats an anonymous quote.",
          "A concrete before and after beats general praise.",
          "A photo or a link the visitor can check adds weight.",
          "A short quote beats a long one that nobody reads.",
        ],
      },
      {
        heading: "Put it next to the claim",
        paragraphs: [
          "Proof works best right beside the claim it supports. A quote about setup speed belongs next to the section about setup. A quote about support belongs near the pricing, where visitors wonder what happens after they pay.",
          "A single wall of testimonials at the bottom of the page is easy to skip. The same quotes, spread through the page next to the doubts they answer, get read.",
        ],
      },
      {
        heading: "An example",
        paragraphs: [
          "A made-up design tool shows a row of grey logos under its headline with the line \"Trusted by teams everywhere\". A stronger version shows one quote from a named designer at a small studio, saying the tool replaced the three apps she used for client feedback, placed next to the section about collaboration. It is smaller, and it is far easier to believe.",
        ],
      },
    ],
    checklist: [
      "Every quote, logo and number on the page is real and can be checked.",
      "Testimonials name the person and what changed for them.",
      "Proof sits next to the claim it supports.",
      "The doubts near the button, such as cost and risk, have an answer.",
      "Vague praise has been replaced or removed.",
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
