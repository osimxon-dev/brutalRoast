import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MODELS, VENDORS, liveModel, modelsByVendor } from "@/lib/models";

export function ModelsTeaser() {
  const live = liveModel();
  return (
    <section id="models" aria-labelledby="models-title" className="border-b-2 border-ink bg-bg">
      <div className="mx-auto grid min-h-[100svh] w-full max-w-[90rem] content-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="kicker">Models · {MODELS.length} tracked</p>
          <h2 id="models-title" className="display mt-3 text-4xl sm:text-5xl xl:text-6xl">
            Which model reads your page
          </h2>
          <p className="mt-6 max-w-md text-lg text-fg2">
            Today {live.name} writes every roast. We track {MODELS.length} models from {VENDORS.length} labs, so you
            can see which ones read screenshots and which only read text.
          </p>
          <Link href="/models" className="btn-paper mt-8">
            Browse all models
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <ul className="border-t-2 border-ink lg:col-span-8">
          {VENDORS.map((v) => {
            const list = modelsByVendor(v.id);
            const isLive = v.id === live.vendor;
            return (
              <li key={v.id} className="border-b-2 border-ink">
                <Link
                  href={`/vendors/${v.id}`}
                  className="group relative flex min-h-14 items-center gap-4 overflow-hidden px-3 py-3 transition-colors duration-200 hover:bg-ink hover:text-paper sm:gap-6"
                >
                  <span className="display-tight shrink-0 text-2xl transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                    {v.name}
                  </span>
                  {isLive && (
                    <span className="hand shrink-0 -rotate-2 text-xl sm:text-2xl">
                      <span className="sm:hidden">← live</span>
                      <span className="hidden sm:inline">← reads your roasts today</span>
                    </span>
                  )}
                  <span className="ml-auto hidden truncate font-mono text-xs text-fg2 transition-colors group-hover:text-paper/70 sm:block sm:text-sm">
                    {list.map((m) => m.name).join(" · ")}
                  </span>
                  <ArrowUpRight
                    className="ml-auto size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:ml-0"
                    aria-hidden
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
