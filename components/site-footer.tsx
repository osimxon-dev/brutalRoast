import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { FOOTER_COLUMNS, LEGAL_LINKS, type NavLink } from "@/lib/site-nav";

/**
 * apple.com uslubidagi footer (spec 11-bo'lim). Server komponent, JS yo'q.
 * md: 2 ustunli, lg va keng: 4 ustunli to'r. Tor ekranda: har ustun <details> akkordeon.
 */
function LinkText({ link }: { link: NavLink }) {
  return (
    <>
      {link.label}
      {link.note && <span className="ml-1.5 text-fg2">· {link.note}</span>}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-bg2 text-sm leading-5 text-fg2">
      <div className="mx-auto w-full max-w-[80rem] px-5 pt-10 pb-8 sm:px-6 lg:px-10 md:pt-14">
        <div className="hidden gap-x-6 gap-y-8 md:grid md:grid-cols-2 lg:grid-cols-4">
          {FOOTER_COLUMNS.map((c) => (
            <nav key={c.heading} aria-label={c.heading}>
              <h2 className="font-semibold text-fg">{c.heading}</h2>
              <ul className="mt-2">
                {c.links.map((l) => (
                  <li key={`${l.label}${l.href}`}>
                    <Link href={l.href} className="inline-flex min-h-9 flex-wrap items-center hover:text-fg hover:underline">
                      <LinkText link={l} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="md:hidden">
          {FOOTER_COLUMNS.map((c) => (
            <details key={c.heading} className="group border-b border-line">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold text-fg [&::-webkit-details-marker]:hidden">
                {c.heading}
                <ChevronDown
                  className="size-4 text-fg2 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden
                />
              </summary>
              <nav aria-label={c.heading}>
                <ul className="pb-3">
                  {c.links.map((l) => (
                    <li key={`${l.label}${l.href}`}>
                      <Link href={l.href} className="flex min-h-11 items-center hover:text-fg hover:underline">
                        <LinkText link={l} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-5 md:mt-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© BrutalRoast</p>
            <ul className="flex flex-wrap items-center">
              {LEGAL_LINKS.map((l, i) => (
                <li key={l.href} className="flex items-center">
                  {i > 0 && (
                    <span className="mx-2 text-line" aria-hidden>
                      |
                    </span>
                  )}
                  <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-fg hover:underline md:min-h-9">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p>AI feedback is an opinion. Test your changes.</p>
        </div>
      </div>
    </footer>
  );
}
