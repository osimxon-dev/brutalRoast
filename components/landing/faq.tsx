import { Minus, Plus } from "lucide-react";
import { liveModel } from "@/lib/models";

/** Akkordeon: tabiiy <details>, klaviatura bilan Enter/Space ishlaydi, JS kerak emas. */
export function Faq() {
  const items = [
    {
      q: "Is the roast free?",
      a: "Yes. Create a free account and you get the score, the verdict and the three biggest problems at no cost.",
    },
    {
      q: "Why do I need an account?",
      a: "Each account can run up to 5 roasts an hour and 20 a day. That limit keeps the free roast free.",
    },
    {
      q: "What will the $5 fix include?",
      a: "A rewritten hero (headline, subheadline and button), three value propositions and seven fixes with the exact copy to paste. It is not available yet.",
    },
    {
      q: "Which pages can you roast?",
      a: "Any public page. Pages behind a login, localhost and private network addresses won't work.",
    },
    {
      q: "Which model reads my page?",
      a: `${liveModel().name} by default. The model directory shows every model we track and which ones are connected.`,
    },
    {
      q: "How accurate is it?",
      a: "It is an informed opinion, not a guarantee. Treat each point as a strong guess and test the change.",
    },
  ];

  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto w-full max-w-[64rem] px-5 py-28 sm:px-6 md:py-40">
      <h2 id="faq-title" className="headline text-[clamp(2.25rem,5vw,3.75rem)]">
        Questions, answered.
      </h2>
      <div className="mt-12 border-t border-line md:mt-16">
        {items.map((it) => (
          <details key={it.q} className="group border-b border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-[-0.02em] sm:text-xl [&::-webkit-details-marker]:hidden">
              {it.q}
              <Plus className="size-5 shrink-0 text-fg2 group-open:hidden" />
              <Minus className="hidden size-5 shrink-0 text-fg2 group-open:block" />
            </summary>
            <p className="max-w-2xl pr-10 pb-6 text-fg2">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
