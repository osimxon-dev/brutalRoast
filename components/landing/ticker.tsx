import { X } from "lucide-react";

const ITEMS = [
  "Vague headline",
  "No social proof",
  "Buried pricing",
  "Three CTAs",
  "Stock photo energy",
  "Wall of text",
  "Hero says nothing",
  "Mobile is an afterthought",
];

/** The problems the roast looks for, as one quiet row. */
export function Ticker() {
  return (
    <div className="border-y border-line bg-bg">
      <ul className="mx-auto flex w-full max-w-7xl flex-wrap gap-x-8 gap-y-3 px-4 py-6 sm:px-6">
        {ITEMS.map((t) => (
          <li key={t} className="flex items-center gap-2 text-fg2">
            <X className="size-4 text-brand" aria-hidden />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
