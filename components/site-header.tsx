import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { AccountStatus, SignInLink } from "@/components/auth/account-status";
import { SiteHeaderFrame } from "@/components/site-header-frame";

const LINKS = [
  { href: "/models", label: "Models" },
  { href: "/#pricing", label: "Pricing" },
];

const navLinkClass =
  "inline-flex min-h-11 items-center rounded-full px-3 text-[0.9375rem] text-fg/80 transition-colors hover:text-fg";

// Server komponent: akkaunt holati cookie o'qiydi, shuning uchun <Suspense> ichida (cacheComponents).
// Kutilayotganda "Sign in" ko'rinadi: ko'p tashrif buyuruvchi tizimga kirmagan, joy ham o'zgarmaydi.
export function SiteHeader() {
  return (
    <SiteHeaderFrame
      logo={<Logo />}
      nav={
        <nav aria-label="Main" className="hidden items-center sm:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={navLinkClass}>
              {l.label}
            </Link>
          ))}
          <Suspense fallback={<SignInLink variant="header" />}>
            <AccountStatus variant="header" />
          </Suspense>
          <Link href="/roast" className="btn-primary ml-2 min-h-10 px-4 text-[0.9375rem]">
            Roast my page
          </Link>
        </nav>
      }
      links={[...LINKS, { href: "/roast", label: "Roast my page" }]}
      account={
        <Suspense fallback={<SignInLink variant="menu" />}>
          <AccountStatus variant="menu" />
        </Suspense>
      }
    />
  );
}
