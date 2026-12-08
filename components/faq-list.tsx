import Link from "next/link";
import { ChevronRight, Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/lib/faq";

/** Akkordeon: tabiiy <details>, klaviatura bilan Enter/Space ishlaydi, JS kerak emas. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-line">
      {items.map((it) => (
        <details key={it.q} className="group border-b border-line">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-[-0.02em] sm:text-xl [&::-webkit-details-marker]:hidden">
            {it.q}
            <Plus className="size-5 shrink-0 text-fg2 group-open:hidden" aria-hidden />
            <Minus className="hidden size-5 shrink-0 text-fg2 group-open:block" aria-hidden />
          </summary>
          <div className="max-w-2xl pr-10 pb-6">
            <p className="text-fg2">{it.a}</p>
            {it.link && (
              <Link href={it.link.href} className="link-more">
                {it.link.label}
                <ChevronRight className="size-4" aria-hidden />
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
