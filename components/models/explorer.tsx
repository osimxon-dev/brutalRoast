"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { KINDS, MODELS, VENDORS, vendorById, type Kind, type VendorId } from "@/lib/models";
import { StatusDot, VendorMark, visionLabel } from "@/components/models/parts";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 border-2 border-ink px-3 py-1.5 text-sm font-semibold transition-[transform,box-shadow,background-color] ${
        active ? "bg-ink text-paper" : "bg-card2 text-fg hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_var(--color-ink)]"
      }`}
    >
      {children}
    </button>
  );
}

export function ModelsExplorer() {
  const [vendor, setVendor] = useState<VendorId | "all">("all");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [seesImages, setSeesImages] = useState(false);

  const rows = useMemo(
    () =>
      MODELS.filter(
        (m) =>
          (vendor === "all" || m.vendor === vendor) &&
          (kind === "all" || m.kind === kind) &&
          (!seesImages || m.vision === "yes"),
      ),
    [vendor, kind, seesImages],
  );

  return (
    <div>
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Vendor">
          <Chip active={vendor === "all"} onClick={() => setVendor("all")}>
            All vendors
          </Chip>
          {VENDORS.map((v) => (
            <Chip key={v.id} active={vendor === v.id} onClick={() => setVendor(v.id)}>
              {v.name}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Type">
          <Chip active={kind === "all"} onClick={() => setKind("all")}>
            Any type
          </Chip>
          {KINDS.map((k) => (
            <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
              {k}
            </Chip>
          ))}
          <span className="mx-1 h-6 w-0.5 bg-ink" aria-hidden />
          <Chip active={seesImages} onClick={() => setSeesImages((s) => !s)}>
            Reads screenshots
          </Chip>
        </div>
      </div>

      <p className="mt-8 text-sm text-fg3" aria-live="polite">
        {rows.length} of {MODELS.length} models
      </p>

      <div className="mt-3 hidden grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.2fr] gap-x-6 border-t border-line px-1 pt-4 pb-3 text-sm text-fg3 md:grid">
        <span>Model</span>
        <span>Type</span>
        <span>Access</span>
        <span>Reads screenshots</span>
        <span>In BrutalRoast</span>
      </div>
      <ul className="divide-y-2 divide-ink border-y-2 border-ink md:border-t-0">
        {rows.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/models/${m.slug}`}
              className="group grid items-center gap-x-6 gap-y-2 px-1 py-4 transition-colors hover:bg-card2 md:grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.2fr]"
            >
              <span className="flex items-center gap-4">
                <VendorMark id={m.vendor} />
                <span className="min-w-0">
                  <span className="display-tight block truncate text-lg group-hover:text-brand-deep">{m.name}</span>
                  <span className="block text-sm text-fg3">{vendorById(m.vendor).name}</span>
                </span>
              </span>
              <span className="hidden text-fg2 md:block">{m.kind}</span>
              <span className="hidden text-fg2 md:block">{m.access}</span>
              <span className="hidden text-fg2 md:block">{visionLabel(m.vision)}</span>
              <span className="text-sm text-fg3 md:hidden">
                {m.kind} · {m.access} · {m.vision === "yes" ? "Reads screenshots" : m.vision === "no" ? "Text only" : "Image input unverified"}
              </span>
              <StatusDot status={m.status} />
            </Link>
          </li>
        ))}
      </ul>

      {rows.length === 0 && <p className="mt-8 text-fg2">No model matches these filters.</p>}
    </div>
  );
}
