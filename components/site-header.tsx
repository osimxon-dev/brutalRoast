import { Suspense } from "react";
import { Logo } from "@/components/logo";
import { AccountStatus, SignInLink } from "@/components/auth/account-status";
import { SiteHeaderFrame } from "@/components/site-header-frame";
import { HEADER_LINKS, HEADER_MENUS } from "@/lib/site-nav";

// Server komponent: menyu ma'lumoti (lib/site-nav, lib/models) shu yerda o'qiladi va klient frame'ga tayyor massiv bo'lib boradi.
// Akkaunt holati cookie o'qiydi, shuning uchun <Suspense> ichida (cacheComponents).
// Kutilayotganda "Sign in" ko'rinadi: ko'p tashrif buyuruvchi tizimga kirmagan, joy ham o'zgarmaydi.
export function SiteHeader() {
  return (
    <SiteHeaderFrame
      logo={<Logo />}
      menus={HEADER_MENUS}
      links={HEADER_LINKS}
      accountHeader={
        <Suspense fallback={<SignInLink variant="header" />}>
          <AccountStatus variant="header" />
        </Suspense>
      }
      accountMenu={
        <Suspense fallback={<SignInLink variant="menu" />}>
          <AccountStatus variant="menu" />
        </Suspense>
      }
    />
  );
}
