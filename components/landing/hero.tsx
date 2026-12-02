import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PixelSphere } from "@/components/landing/pixel-sphere";
import { ScrambleText, HoverWords } from "@/components/landing/scramble-text";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg text-fg">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_42%,rgb(139_92_246/0.2),transparent_70%)]"
      />
      <div className="relative mx-auto w-full max-w-7xl px-4 pt-10 pb-20 sm:px-6 lg:pt-14">
        <h1 className="sr-only">BrutalRoast AI: a brutally honest AI roast of your landing page</h1>

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(360px,520px)_1fr] lg:gap-6">
          <div className="order-2 lg:order-none lg:pr-4">
            <p className="text-6xl leading-[0.95] font-semibold tracking-[-0.04em] sm:text-7xl 2xl:text-8xl">
              <ScrambleText text="Roast it." />
            </p>
            <HoverWords
              text="Paste a URL. An AI reads your page like a stranger would and scores it in about 20 seconds."
              className="mt-5 max-w-sm text-lg text-fg2"
            />
          </div>

          <div className="order-1 mx-auto w-full max-w-[520px] lg:order-none">
            <div className="aspect-square rounded-full border border-line shadow-[0_0_80px_-30px_rgb(139_92_246/0.6)]">
              <PixelSphere className="size-full cursor-crosshair rounded-full" />
            </div>
          </div>

          <div className="order-3 lg:pl-4">
            <p className="text-6xl leading-[0.95] font-semibold tracking-[-0.04em] sm:text-7xl 2xl:text-8xl">
              <ScrambleText text="Fix it." className="font-serif font-normal text-brand-light italic" />
            </p>
            <HoverWords
              text="Get the damage report, then the exact copy to paste in. Your visitors will notice."
              className="mt-5 max-w-sm text-lg text-fg2"
            />
          </div>
        </div>

        <div className="relative mt-14 flex flex-col items-center gap-4">
          <svg
            aria-hidden
            viewBox="0 0 120 120"
            className="pointer-events-none absolute -top-10 left-1/2 hidden size-28 translate-x-[7.5rem] animate-[spin_22s_linear_infinite] text-brand-light sm:block"
          >
            <defs>
              <path id="badge" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" />
            </defs>
            <text fill="currentColor" fontSize="10" fontWeight="600">
              <textPath href="#badge" textLength="270" lengthAdjust="spacing">FREE ROAST • NO SIGNUP • 20 SECONDS •</textPath>
            </text>
          </svg>
          <Link href="/roast" className={buttonVariants({ size: "lg" }) + " btn-glow h-14 rounded-xl px-8 text-lg font-semibold"}>
            Roast my site
            <ArrowRight className="size-5" aria-hidden />
          </Link>
          <p className="text-sm text-fg3">Free roast · No signup · Drag over the sphere</p>
        </div>
      </div>
    </section>
  );
}
