import type { MetadataRoute } from "next";

/**
 * robots.txt: qidiruv tizimlariga sitemap manzilini ko'rsatadi.
 * /roast/<id> yopilmaydi: hisobot sahifalari o'zi noindex qaytaradi, crawler buni ko'rishi kerak.
 */
export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_APP_URL || "https://brutalroast.vercel.app";
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", base).href,
  };
}
