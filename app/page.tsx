import { RoastForm } from "@/components/landing/roast-form";
import { LiveExamples } from "@/components/landing/live-examples";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center gap-20 px-4 py-16 sm:py-24">
      <section className="flex w-full max-w-3xl flex-col items-center text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-6xl">
          Your landing page is <span className="text-danger">losing money.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground text-balance">
          Paste your URL. Get a brutally honest AI roast in seconds, then the exact fixes to stop losing conversions.
        </p>
        <div className="mt-10 flex w-full justify-center">
          <RoastForm />
        </div>
      </section>
      <LiveExamples />
    </main>
  );
}
