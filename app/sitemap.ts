import type { MetadataRoute } from "next";
import { SITEMAP_PATHS } from "@/lib/site-nav";
import { appUrl } from "@/lib/app-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = appUrl();
  return SITEMAP_PATHS.map((path) => ({ url: new URL(path, base).href }));
}
