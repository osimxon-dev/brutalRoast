const STEPS = [
  { title: "Paste your URL", text: "Any public landing page. No signup, nothing to install." },
  { title: "We read it like a stranger", text: "The AI looks at a real screenshot and your page copy, then scores it out of 10." },
  { title: "Fix what it found", text: "Three problems free, right away. The full blueprint with rewritten copy is $5." },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-ink text-paper">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">How it works</h2>
        <ol className="mt-12 border-t-2 border-paper/20">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="grid items-center gap-4 border-b-2 border-paper/20 py-8 md:grid-cols-[10rem_1fr_1fr] md:gap-8"
            >
              <span
                aria-hidden
                className="font-display text-7xl font-extrabold text-transparent [-webkit-text-stroke:2px_#d4ff3a] sm:text-8xl"
              >
                0{i + 1}
              </span>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">{s.title}</h3>
              <p className="max-w-md text-paper/70">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
