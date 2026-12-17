"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { KINDS, MODELS, VENDORS, vendorById, type Kind, type VendorId } from "@/lib/models";
import { StatusDot, VendorMark, visionLabel } from "@/components/models/parts";

const COLS = "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1.2fr)]";

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex min-h-11 items-center rounded-full border px-3 text-sm font-medium sm:px-4 transition-colors ${
        active ? "border-fg bg-fg text-bg" : "border-fg2 bg-bg text-fg hover:bg-bg2"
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
        <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4" role="group" aria-label="Type">
          <Chip active={kind === "all"} onClick={() => setKind("all")}>
            Any type
          </Chip>
          {KINDS.map((k) => (
            <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
              {k}
            </Chip>
          ))}
          <Chip active={seesImages} onClick={() => setSeesImages((s) => !s)}>
            Reads screenshots
          </Chip>
        </div>
      </div>

      <p className="mt-6 text-sm tabular-nums text-fg2" aria-live="polite">
        {rows.length} of {MODELS.length} models
      </p>

      <div className="card mt-3 overflow-hidden">
        <div className={`hidden gap-x-4 px-6 pt-5 pb-3 text-sm text-fg2 lg:grid ${COLS}`}>
          <span>Model</span>
          <span>Type</span>
          <span>Access</span>
          <span>Reads screenshots</span>
          <span>In BrutalRoast</span>
        </div>
        <ul className="divide-y divide-line lg:border-t lg:border-line">
          {rows.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/models/${m.slug}`}
                className={`grid min-w-0 wrap-anywhere focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-link items-center gap-x-4 gap-y-2 px-4 py-4 transition-colors hover:bg-bg3 sm:px-6 ${COLS}`}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <VendorMark id={m.vendor} />
                  <span className="min-w-0">
                    <span className="block wrap-anywhere text-base leading-6 font-semibold tracking-[-0.02em]">{m.name}</span>
                    <span className="block text-sm text-fg2">{vendorById(m.vendor).name}</span>
                  </span>
                </span>
                <span className="hidden text-fg2 lg:block">{m.kind}</span>
                <span className="hidden text-fg2 lg:block">{m.access}</span>
                <span className="hidden text-fg2 lg:block">{visionLabel(m.vision)}</span>
                <span className="text-sm text-fg2 lg:hidden">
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
        {rows.length === 0 && <p className="px-4 py-8 text-center text-fg2 sm:px-6">No model matches these filters.</p>}
      </div>
    </div>
  );
}
