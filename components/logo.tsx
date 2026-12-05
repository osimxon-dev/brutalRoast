import Link from "next/link";

/** So'zli belgi: "BRUTAL" siyohda, "ROAST" ustidan qizil ruchka bilan o'ralgan. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="BrutalRoast AI home"
      className={`group relative inline-flex min-h-11 items-center gap-1 text-fg ${className}`}
    >
      <span className="display text-[1.15rem] leading-none tracking-[-0.03em]">Brutal</span>
      <span className="relative display text-[1.15rem] leading-none tracking-[-0.03em]">
        Roast
        <svg
          aria-hidden
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -inset-x-2 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1rem)] overflow-visible"
          fill="none"
        >
          <path
            d="M8 22C6 9 30 3 54 4c26 1 42 7 40 18-2 12-26 16-48 15C22 36 6 32 9 19 11 12 22 8 34 7"
            pathLength={1}
            stroke="var(--color-brand)"
            strokeWidth="2.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="[stroke-dasharray:1] group-hover:animate-[draw_0.6s_cubic-bezier(0.6,0,0.3,1)]"
          />
        </svg>
      </span>
      <span className="hand ml-1 text-xl">ai</span>
    </Link>
  );
}
