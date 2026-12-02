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
        strokeWidth="3"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function Note({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <span
      className={`absolute z-10 whitespace-nowrap rounded-md bg-brand px-2 py-1 text-[11px] font-semibold text-white shadow-[0_4px_16px_-4px_rgb(139_92_246/0.7)] sm:text-xs ${className}`}
    >
      {children}
    </span>
  );
}

/** Illustrative sample of a roast report. Not a real site. */
export function RoastMock() {
  return (
    <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-card2 shadow-[0_30px_80px_-30px_rgb(139_92_246/0.5)]">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-fg3/50" />
        <span className="size-2.5 rounded-full bg-fg3/50" />
        <span className="size-2.5 rounded-full bg-fg3/50" />
        <span className="ml-2 flex-1 truncate rounded-md bg-bg px-2 py-1 font-mono text-xs text-fg2">
          acmeflow.example
        </span>
      </div>

      <div className="relative m-3 h-[19.5rem] overflow-hidden rounded-lg bg-fg px-5 pt-4 text-bg sm:h-[21rem]">
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">Acmeflow</span>
          <span className="flex gap-2" aria-hidden>
            <span className="h-1.5 w-8 rounded-full bg-bg/20" />
            <span className="h-1.5 w-8 rounded-full bg-bg/20" />
            <span className="h-1.5 w-8 rounded-full bg-bg/20" />
          </span>
        </div>

        <div className="relative mx-auto mt-8 w-fit px-3 py-1 text-center">
          <p className="text-xl leading-tight font-bold tracking-tight sm:text-3xl">
            Revolutionizing the
            <br />
            future of work
          </p>
          <Mark className="-inset-x-3 -inset-y-1 size-[calc(100%+1.5rem)]" />
        </div>
        <Note className="top-[9.25rem] right-3 rotate-2 sm:top-[8.25rem]">Says nothing</Note>

        <div className="mx-auto mt-4 flex w-4/5 flex-col items-center gap-1.5" aria-hidden>
          <span className="h-1.5 w-full rounded-full bg-bg/15" />
          <span className="h-1.5 w-3/4 rounded-full bg-bg/15" />
        </div>

        <div className="relative mx-auto mt-6 flex w-fit gap-2 px-3 py-2 sm:gap-3">
          <span className="rounded-md border border-bg/30 px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:text-xs">
            Learn more
          </span>
          <span className="rounded-md bg-bg px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap text-fg sm:px-3 sm:text-xs">
            Get started
          </span>
          <span className="rounded-md border border-bg/30 px-2 py-1.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:text-xs">
            Watch demo
          </span>
          <Mark className="-inset-1 size-[calc(100%+0.5rem)]" />
        </div>
        <Note className="top-[14.5rem] left-3 -rotate-2 sm:top-[16.5rem]">Three CTAs. Pick one</Note>

        <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden>
          <span className="h-12 rounded-md bg-bg/10" />
          <span className="h-12 rounded-md bg-bg/10" />
          <span className="h-12 rounded-md bg-bg/10" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-line bg-bg2 px-5 py-4">
        <div>
          <p className="text-xs text-fg3">Verdict</p>
          <p className="text-lg font-semibold">Generic and forgettable</p>
        </div>
        <p className="text-5xl font-semibold tracking-tight text-danger">
          3.2<span className="text-xl text-fg3">/10</span>
        </p>
      </div>
    </div>
  );
}
