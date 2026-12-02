import type { MetadataRoute } from "next";
import { MODELS, VENDORS } from "@/lib/models";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const paths = [
    "/",
    "/roast",
    "/models",
    "/vendors",
    ...MODELS.map((m) => `/models/${m.slug}`),
    ...VENDORS.map((v) => `/vendors/${v.id}`),
  ];
  return paths.map((p) => ({ url: `${base}${p}` }));
}
