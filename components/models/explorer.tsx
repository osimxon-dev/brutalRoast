"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { KINDS, MODELS, VENDORS, vendorById, type Kind, type VendorId } from "@/lib/models";
import { StatusDot, VendorMark, visionLabel } from "@/components/models/parts";

const COLS = "md:grid-cols-[minmax(0,2fr)_1fr_1fr_1.2fr_1.2fr]";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] transition-colors ${
        active ? "bg-fg text-bg" : "bg-bg2 text-fg hover:bg-line/60"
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
      <div className="space-y-3">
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
          <span className="mx-1 h-6 w-px bg-line" aria-hidden />
          <Chip active={seesImages} onClick={() => setSeesImages((s) => !s)}>
            Reads screenshots
          </Chip>
        </div>
      </div>

      <p className="mt-10 text-sm text-fg2" aria-live="polite">
        {rows.length} of {MODELS.length} models
      </p>

      <div className="card mt-3 overflow-hidden">
        <div className={`hidden gap-x-6 px-6 pt-5 pb-3 text-sm text-fg2 md:grid ${COLS}`}>
          <span>Model</span>
          <span>Type</span>
          <span>Access</span>
          <span>Reads screenshots</span>
          <span>In BrutalRoast</span>
        </div>
        <ul className="divide-y divide-line md:border-t md:border-line">
          {rows.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/models/${m.slug}`}
                className={`grid items-center gap-x-6 gap-y-2 px-5 py-4 transition-colors hover:bg-line/30 sm:px-6 ${COLS}`}
              >
                <span className="flex items-center gap-4">
                  <VendorMark id={m.vendor} />
                  <span className="min-w-0">
                    <span className="block truncate text-[1.0625rem] font-semibold tracking-[-0.02em]">{m.name}</span>
                    <span className="block text-sm text-fg2">{vendorById(m.vendor).name}</span>
                  </span>
                </span>
                <span className="hidden text-fg2 md:block">{m.kind}</span>
                <span className="hidden text-fg2 md:block">{m.access}</span>
                <span className="hidden text-fg2 md:block">{visionLabel(m.vision)}</span>
                <span className="text-sm text-fg2 md:hidden">
                  {m.kind} · {m.access} ·{" "}
                  {m.vision === "yes"
                    ? "Reads screenshots"
                    : m.vision === "no"
                      ? "Text only"
                      : "Image input unverified"}
                </span>
                <StatusDot status={m.status} />
              </Link>
            </li>
          ))}
        </ul>
        {rows.length === 0 && <p className="px-6 py-8 text-fg2">No model matches these filters.</p>}
      </div>
    </div>
  );
}
