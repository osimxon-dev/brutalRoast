import { ImageResponse } from "next/og";
import { readRoastResult } from "@/lib/roast-results";

export const alt = "BrutalRoast AI report score";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ReportImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Natija shaxsiy: OG rasm ommaga ochiq emas, shuning uchun standart rasm chiqadi.
  const result = await readRoastResult(id, null).catch(() => null);
  if (!result) return new Response("Report unavailable.", { status: 503 });
  if (result.status !== "ready") return new Response("Report not found.", { status: 404 });

  const { roast } = result;
  const host = new URL(roast.url).host.slice(0, 80);
  const label = roast.score_label.slice(0, 70);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "58px 74px",
          border: "10px solid #8b5cf6",
          background: "#0b0b10",
          color: "#f5f3ff",
        }}
      >
        <div style={{ fontSize: 35, fontWeight: 700 }}>BrutalRoast AI</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span style={{ color: "#8b5cf6", fontSize: 156, lineHeight: 1, fontWeight: 700 }}>
              {roast.score.toFixed(1)}
            </span>
            <span style={{ color: "#a1a1aa", fontSize: 42 }}>/ 10</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>{label}</div>
        </div>
        <div style={{ fontSize: 29, color: "#a1a1aa" }}>{host}</div>
      </div>
    ),
    size,
  );
}
