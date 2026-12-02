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

export function Ticker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div aria-hidden className="overflow-hidden border-y border-line bg-bg2 py-4">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center text-lg font-medium text-fg2 sm:text-xl">
                {t}
                <span className="mx-6 size-1.5 rounded-full bg-brand" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
