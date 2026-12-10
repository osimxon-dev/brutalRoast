"use client";

import Link from "next/link";
import type { RefObject } from "react";
import { ChevronDown } from "lucide-react";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import type { NavLink, NavMenu } from "@/lib/site-nav";

const itemClass =
  "group inline-flex min-h-11 items-center gap-1 px-3 text-[0.8125rem] text-fg/80 transition-colors hover:text-fg data-[popup-open]:text-fg data-[active]:text-fg";

/**
 * apple.com uslubidagi menyu (spec 9-bo'lim): hover yoki bosish bilan panel ostidan butun kenglikda quti tushadi.
 * Base UI kechikish, klaviatura (strelkalar, Escape, fokus qaytishi) va aria'ni beradi.
 * Joriy sahifa belgilanmaydi: header Suspense tashqarisida, URL o'qish /roast/[id] ni prerender qilishni buzadi.
 */
export function DesktopMenu({
  menus,
  links,
  anchor,
}: {
  menus: NavMenu[];
  links: NavLink[];
  anchor: RefObject<HTMLDivElement | null>;
}) {
  return (
    <NavigationMenu.Root aria-label="Main" delay={100} closeDelay={150} className="hidden md:block">
      <NavigationMenu.List className="flex items-center">
        {menus.map((m) => (
          <NavigationMenu.Item key={m.label} value={m.label}>
            <NavigationMenu.Trigger className={itemClass}>
              {m.label}
              <ChevronDown
                className="size-3 transition-transform duration-200 group-data-[popup-open]:rotate-180 motion-reduce:transition-none"
                aria-hidden
              />
            </NavigationMenu.Trigger>
            <NavigationMenu.Content className="w-full transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none">
              <MenuPanel menu={m} />
            </NavigationMenu.Content>
          </NavigationMenu.Item>
        ))}
        {links.map((l) => (
          <NavigationMenu.Item key={l.href}>
            <NavigationMenu.Link render={<Link href={l.href} />} className={itemClass}>
              {l.label}
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        ))}
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Backdrop className="glass-curtain fixed inset-x-0 top-[var(--header-space)] bottom-0 z-30 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:transition-none" />
        <NavigationMenu.Positioner
          anchor={anchor}
          side="bottom"
          align="start"
          sideOffset={0}
          collisionPadding={0}
          positionMethod="fixed"
          className="z-40"
        >
          <NavigationMenu.Popup className="glass-bar h-[var(--popup-height)] w-[var(--anchor-width,100vw)] overflow-hidden transition-[height,opacity] duration-[240ms] ease-out data-[ending-style]:opacity-0 data-[starting-style]:h-0 data-[starting-style]:opacity-0 motion-reduce:transition-none">
            <NavigationMenu.Viewport className="relative w-full" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

function MenuPanel({ menu }: { menu: NavMenu }) {
  return (
    <div className="mx-auto grid w-full max-w-[80rem] grid-cols-[1.4fr_1fr_1fr] gap-10 px-5 pt-10 pb-14 sm:px-6 lg:px-10">
      {menu.groups.map((g) => (
        <div key={g.heading}>
          <p className="text-xs text-fg2">{g.heading}</p>
          <ul className={g.size === "large" ? "mt-3 space-y-1" : "mt-3"}>
            {g.links.map((l) => (
              <li key={`${l.label}${l.href}`}>
                <NavigationMenu.Link
                  render={<Link href={l.href} />}
                  closeOnClick
                  className={
                    g.size === "large"
                      ? "inline-flex min-h-10 items-baseline text-2xl font-semibold tracking-[-0.02em] text-fg hover:underline"
                      : "inline-flex min-h-8 items-center text-[0.8125rem] font-semibold text-fg/85 hover:text-fg hover:underline"
                  }
                >
                  {l.label}
                  {l.note && <span className="ml-2 text-xs font-normal tracking-normal text-fg2">{l.note}</span>}
                </NavigationMenu.Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
