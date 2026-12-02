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

function Band({ reverse = false, tone }: { reverse?: boolean; tone: "violet" | "dark" }) {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div
      className={`absolute left-[-10%] flex w-[120%] overflow-hidden py-3 ${
        tone === "violet"
          ? "top-[34%] -rotate-2 bg-gradient-to-r from-brand-deep to-brand text-white shadow-[0_0_50px_-12px_rgb(139_92_246/0.8)]"
          : "top-[44%] rotate-2 border-y border-line bg-card2 text-fg2"
      }`}
    >
      <div className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span
                key={`${k}-${i}`}
                className="flex items-center text-xl font-semibold tracking-tight whitespace-nowrap sm:text-2xl"
              >
                {t}
                <span className="mx-6 text-base opacity-70">✕</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Ticker() {
  return (
    <div aria-hidden className="relative h-44 overflow-hidden bg-bg sm:h-52">
      <Band tone="dark" reverse />
      <Band tone="violet" />
    </div>
  );
}
