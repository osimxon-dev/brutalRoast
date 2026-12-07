import Link from "next/link";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/roast", label: "Roast my page" },
      { href: "/#how", label: "How it works" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Models",
    links: [
      { href: "/models", label: "All models" },
      { href: "/vendors", label: "AI labs" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-bg2 text-[0.8125rem] text-fg2">
      <div className="mx-auto w-full max-w-[64rem] px-5 pt-12 pb-8 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:max-w-md">
          {COLUMNS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="font-semibold text-fg">{c.title}</p>
              <ul className="mt-2">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-fg hover:underline sm:min-h-8">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-1 border-t border-line pt-5 sm:flex-row sm:justify-between">
          <p>© BrutalRoast</p>
          <p>AI feedback is an opinion. Test your changes.</p>
        </div>
      </div>
    </footer>
  );
}
