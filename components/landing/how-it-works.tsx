import { Link2, ScanSearch, Wrench } from "lucide-react";

const STEPS = [
  { icon: Link2, title: "Paste your URL", text: "Any public landing page. No signup, no code to install." },
  { icon: ScanSearch, title: "We read it like a visitor", text: "The AI looks at a real screenshot and your page copy, then scores it." },
  { icon: Wrench, title: "Get the fixes", text: "Three free hits right away. Unlock the full blueprint with rewritten copy for $5." },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto w-full max-w-5xl scroll-mt-20 px-4 py-20">
      <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">How it works</h2>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center gap-3">
              <s.icon className="size-5 text-brand" aria-hidden />
              <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
            </div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
