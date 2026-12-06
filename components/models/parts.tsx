import type { Model, Vision, VendorId } from "@/lib/models";
import { vendorById } from "@/lib/models";

/** Laboratoriya belgisi: harfli doira. Katta o'lcham oq sahifada (bg2), qolganlari kartalar ichida (bg). */
export function VendorMark({ id, size = "md" }: { id: VendorId; size?: "sm" | "md" | "lg" }) {
  const letter = vendorById(id).name[0];
  const cls =
    size === "lg" ? "size-16 bg-bg2 text-2xl" : size === "sm" ? "size-8 bg-bg text-sm" : "size-10 bg-bg text-base";
  return (
    <span
      aria-hidden
      className={`${cls} inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-fg`}
    >
      {letter}
    </span>
  );
}

export function StatusDot({ status }: { status: Model["status"] }) {
  const live = status === "live";
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className={`size-2 rounded-full ${live ? "bg-fg" : "bg-line"}`} aria-hidden />
      <span className={live ? "font-medium text-fg" : "text-fg2"}>{live ? "Powers roasts" : "Not connected"}</span>
    </span>
  );
}

const VISION_LABEL: Record<Vision, string> = { yes: "Yes", no: "No, text only", check: "Check vendor docs" };

export function visionLabel(v: Vision) {
  return VISION_LABEL[v];
}
