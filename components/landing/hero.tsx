import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PixelSphere } from "@/components/landing/pixel-sphere";
import { ScrambleText, HoverWords } from "@/components/landing/scramble-text";

export function Hero() {
  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-20 sm:px-6 lg:pt-14">
        <h1 className="sr-only">BrutalRoast AI: a brutally honest AI roast of your landing page</h1>

        <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(360px,520px)_1fr] lg:gap-6">
          <div className="order-2 lg:order-none lg:pr-4">
            <p className="font-display text-6xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl 2xl:text-8xl">
              <ScrambleText text="Roast it." />
            </p>
            <HoverWords
              text="Paste a URL. An AI reads your page like a stranger would and scores it in about 20 seconds."
              className="mt-5 max-w-sm text-lg text-paper/70"
            />
          </div>

          <div className="order-1 mx-auto w-full max-w-[520px] lg:order-none">
            <div className="aspect-square rounded-full border-2 border-paper/25">
              <PixelSphere className="size-full cursor-crosshair rounded-full" />
            </div>
          </div>

          <div className="order-3 lg:pl-4">
            <p className="font-display text-6xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl 2xl:text-8xl">
              <ScrambleText text="Fix it." />
            </p>
            <HoverWords
              text="Get the damage report, then the exact copy to paste in. Your visitors will notice."
              className="mt-5 max-w-sm text-lg text-paper/70"
            />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-4">
          <Link
            href="/roast"
            className={
              buttonVariants({ size: "lg" }) +
              " h-14 border-2 border-paper px-8 text-lg font-bold shadow-[5px_5px_0_0_#f4efe6] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_#f4efe6]"
            }
          >
            Roast my site
            <ArrowRight className="size-5" aria-hidden />
          </Link>
          <p className="font-mono text-sm text-paper/50">Free roast · No signup · Drag over the sphere</p>
        </div>
      </div>
    </section>
  );
}
