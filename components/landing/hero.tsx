import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PixelSphere } from "@/components/landing/pixel-sphere";
import { ScrambleText, HoverWords } from "@/components/landing/scramble-text";

export function Hero() {
  return (
    <section className="bg-bg text-fg">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-[1fr_minmax(0,540px)] lg:gap-16 lg:pt-10">
        <div>
          <h1 className="sr-only">BrutalRoast AI: a brutally honest AI roast of your landing page</h1>
          <p className="text-6xl leading-[0.95] font-semibold tracking-[-0.04em] sm:text-7xl 2xl:text-8xl">
            <ScrambleText text="Roast it" />
            <br />
            <ScrambleText text="Fix it" className="text-fg2" />
          </p>
          <HoverWords
            text="Paste a URL. An AI reads your page like a stranger would, scores it, then gives you the exact copy to fix it."
            className="mt-6 max-w-md text-lg text-fg2"
          />
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/roast" className={buttonVariants({ size: "lg" }) + " h-12 rounded-xl px-6 font-semibold"}>
              Roast my site
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link href="/#examples" className="text-sm text-fg2 transition-colors hover:text-fg">
              See a sample roast
            </Link>
          </div>
          <p className="mt-4 text-sm text-fg3">Sign up free. Get your roast in under a minute.</p>
        </div>

        <div className="mx-auto w-full max-w-[540px]">
          <div className="aspect-square">
            <PixelSphere className="size-full cursor-crosshair" />
          </div>
          <p className="mt-3 text-center font-mono text-xs text-fg3">Move over the sphere</p>
        </div>
      </div>
    </section>
  );
}
