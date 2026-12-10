"use client";

import { useEffect, useId, useRef, useState } from "react";
import { UserRound } from "lucide-react";

/**
 * Headerdagi akkaunt tugmasi: email ko'rsatilmaydi, "Sign out" kichik panel ichida.
 * Oddiy ochiladigan panel (disclosure): tugma aria-expanded bilan, Escape va tashqariga bosish yopadi,
 * fokus panelni tark etsa yopiladi. Sensorli ekranda ham ishlaydi (bosish bilan ochiladi).
 * signOut server action prop bilan keladi, shuning uchun forma JS'siz ham yuboriladi.
 */
export function AccountMenu({ action }: { action: () => void | Promise<void> }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    function onPointer(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (open && next && !rootRef.current?.contains(next)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Account"
        onClick={() => setOpen((v) => !v)}
        // Ko'rinishi 32px, bosiladigan joy ::before bilan 44px.
        className="group relative inline-flex size-8 items-center justify-center rounded-full bg-bg2 text-fg transition-[background-color,transform] duration-200 before:absolute before:-inset-1.5 before:content-[''] hover:bg-line/60 active:scale-95 aria-expanded:bg-line/60 motion-reduce:transition-none"
      >
        <UserRound className="size-[1.0625rem]" strokeWidth={1.75} aria-hidden />
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="menu-pop absolute top-full right-0 mt-3 w-56 origin-top-right rounded-2xl border border-line bg-bg2 p-2 text-[0.9375rem]"
      >
        <p className="px-3 pt-2 pb-1 text-[0.8125rem] text-fg2">Signed in</p>
        <form action={action}>
          <button
            type="submit"
            className="flex min-h-11 w-full items-center rounded-xl px-3 text-left text-fg transition-colors hover:bg-line/50"
          >
            Sign out
          </button>
        </form>
      </div>
    </div>
  );
}
