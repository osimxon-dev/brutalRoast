import type { Model, Vision, VendorId } from "@/lib/models";
import { vendorById } from "@/lib/models";

export function VendorMark({ id, size = "md" }: { id: VendorId; size?: "sm" | "md" | "lg" }) {
  const letter = vendorById(id).name[0];
  const cls = size === "lg" ? "size-14 text-2xl" : size === "sm" ? "size-8 text-sm" : "size-10 text-base";
  return (
    <span
      aria-hidden
      className={`${cls} inline-flex shrink-0 items-center justify-center rounded-lg border border-line bg-card2 font-mono font-medium text-fg2`}
    >
      {letter}
    </span>
  );
}

export function StatusDot({ status }: { status: Model["status"] }) {
  const live = status === "live";
  return (
    <span className="inline-flex items-center gap-2 text-sm">
      <span className={`size-2 rounded-full ${live ? "bg-brand" : "bg-fg3/60"}`} aria-hidden />
      <span className={live ? "text-fg" : "text-fg3"}>{live ? "Powers roasts" : "Not connected"}</span>
    </span>
  );
}

const VISION_LABEL: Record<Vision, string> = { yes: "Yes", no: "No, text only", check: "Check vendor docs" };

export function visionLabel(v: Vision) {
  return VISION_LABEL[v];
}
