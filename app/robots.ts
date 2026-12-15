import type { MetadataRoute } from "next";
import { appUrl } from "@/lib/app-url";

/**
 * robots.txt: qidiruv tizimlariga sitemap manzilini ko'rsatadi.
 * /roast/<id> yopilmaydi: hisobot sahifalari o'zi noindex qaytaradi, crawler buni ko'rishi kerak.
 */
export default function robots(): MetadataRoute.Robots {
  const base = appUrl();
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", base).href,
  };
}
