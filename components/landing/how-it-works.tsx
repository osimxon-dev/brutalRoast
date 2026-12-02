const STEPS = [
  { title: "Paste your URL", text: "Any public landing page. No signup, nothing to install." },
  { title: "We read it like a stranger", text: "The AI looks at a real screenshot and your page copy, then scores it out of 10." },
  { title: "Fix what it found", text: "Three problems free, right away. The full blueprint with rewritten copy is $5." },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 border-t border-line bg-bg2 text-fg">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">How it works</h2>
        <ol className="mt-12 border-t border-line">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className="group grid items-center gap-4 border-b border-line py-8 md:grid-cols-[10rem_1fr_1fr] md:gap-8"
            >
              <span
                aria-hidden
                className="text-7xl font-semibold text-transparent transition-colors [-webkit-text-stroke:1.5px_#8b5cf6] group-hover:text-brand/20 sm:text-8xl"
              >
                0{i + 1}
              </span>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.title}</h3>
              <p className="max-w-md text-fg2">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
