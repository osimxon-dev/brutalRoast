import { createReportImage } from "@/components/roast/opengraph-image";
import { readRoastResult } from "@/lib/roast-results";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/roast/[id]/opengraph-image">,
) {
  const { id } = await params;
  const result = await readRoastResult(id).catch(() => null);

  if (!result) return new Response("Report unavailable.", { status: 503 });
  if (result.status !== "ready") return new Response("Report not found.", { status: 404 });

  return createReportImage(result.roast);
}
