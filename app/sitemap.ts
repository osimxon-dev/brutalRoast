import type { MetadataRoute } from "next";
import { SITEMAP_PATHS } from "@/lib/site-nav";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_APP_URL || "https://brutalroast.vercel.app";
  return SITEMAP_PATHS.map((path) => ({ url: new URL(path, base).href }));
}
