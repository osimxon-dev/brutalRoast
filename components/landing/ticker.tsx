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
    <div aria-hidden className="overflow-hidden border-y-2 border-ink bg-brand py-3 text-ink">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="font-display flex items-center text-xl font-extrabold sm:text-2xl">
                {t}
                <span className="mx-6">✕</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
