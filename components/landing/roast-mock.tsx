function Mark({ className }: { className: string }) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <path
        d="M6 52C4 22 30 6 58 6c30 0 40 18 36 40-4 24-30 46-58 46C14 92 8 74 6 52Z"
        stroke="#ef4444"
        strokeWidth="3.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Note({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <span
      className={`absolute z-10 whitespace-nowrap border-2 border-ink bg-brand px-2 py-1 font-mono text-[11px] font-semibold text-ink shadow-[2px_2px_0_0_#09090b] sm:text-xs ${className}`}
    >
      {children}
    </span>
  );
}

/** Illustrative sample of a roast report. Not a real site. */
export function RoastMock() {
  return (
    <div className="relative mx-auto w-full max-w-lg rotate-1 border-2 border-ink bg-paper text-ink shadow-[10px_10px_0_0_#09090b]">
      <div className="flex items-center gap-2 border-b-2 border-ink px-3 py-2">
        <span className="size-2.5 rounded-full border-2 border-ink" />
        <span className="size-2.5 rounded-full border-2 border-ink" />
        <span className="size-2.5 rounded-full border-2 border-ink" />
        <span className="ml-2 flex-1 truncate border-2 border-ink px-2 font-mono text-xs">acmeflow.example</span>
      </div>

      <div className="relative h-[19.5rem] overflow-hidden px-5 pt-4 sm:h-[21rem]">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold">Acmeflow</span>
          <span className="flex gap-2" aria-hidden>
            <span className="h-1.5 w-8 bg-ink/25" />
            <span className="h-1.5 w-8 bg-ink/25" />
            <span className="h-1.5 w-8 bg-ink/25" />
          </span>
        </div>

        <div className="relative mx-auto mt-8 w-fit px-3 py-1 text-center">
          <p className="font-display text-xl leading-tight font-bold sm:text-3xl">
            Revolutionizing the
            <br />
            future of work
          </p>
          <Mark className="-inset-x-3 -inset-y-1 size-[calc(100%+1.5rem)]" />
        </div>
        <Note className="top-[9.25rem] right-3 rotate-3 sm:top-[8.25rem]">Says nothing</Note>

        <div className="mx-auto mt-4 flex w-4/5 flex-col items-center gap-1.5" aria-hidden>
          <span className="h-1.5 w-full bg-ink/20" />
          <span className="h-1.5 w-3/4 bg-ink/20" />
        </div>

        <div className="relative mx-auto mt-6 flex w-fit gap-2 px-3 py-2 sm:gap-3">
          <span className="border-2 border-ink px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:text-xs">Learn more</span>
          <span className="border-2 border-ink bg-ink px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:text-xs text-paper">Get started</span>
          <span className="border-2 border-ink px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:text-xs">Watch demo</span>
          <Mark className="-inset-1 size-[calc(100%+0.5rem)]" />
        </div>
        <Note className="top-[14.5rem] left-3 -rotate-2 sm:top-[16.5rem]">Three CTAs. Pick one</Note>

        <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden>
          <span className="h-12 bg-ink/10" />
          <span className="h-12 bg-ink/10" />
          <span className="h-12 bg-ink/10" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t-2 border-ink bg-ink px-5 py-4 text-paper">
        <div>
          <p className="font-mono text-xs text-paper/60">Verdict</p>
          <p className="font-display text-lg font-bold">Generic and forgettable</p>
        </div>
        <p className="font-display text-5xl font-extrabold text-danger">
          3.2<span className="text-xl text-paper/50">/10</span>
        </p>
      </div>
    </div>
  );
}
