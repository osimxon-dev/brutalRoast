import type { DocSection } from "@/lib/guides";

/** Matn sahifalari (qo'llanmalar, maxfiylik, shartlar) uchun bo'limlar: h2, paragraflar, ixtiyoriy ro'yxat. */
export function DocSections({ sections }: { sections: DocSection[] }) {
  return (
    <div className="space-y-12">
      {sections.map((s) => (
        <section key={s.heading}>
          <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em]">{s.heading}</h2>
          <div className="mt-4 space-y-4 text-[1.0625rem] leading-relaxed text-fg2">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc space-y-2 pl-5">
                {s.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
