import Link from "next/link";

/** So'zli belgi: bitta shrift, bitta rang. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="BrutalRoast home"
      className={`inline-flex min-h-11 items-center text-[1.0625rem] font-semibold tracking-[-0.03em] text-fg ${className}`}
    >
      BrutalRoast
    </Link>
  );
}
