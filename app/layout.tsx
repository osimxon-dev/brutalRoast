import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

// Apple qurilmalarida tizim shrifti (SF), boshqalarida Inter: --font-sans ichida ketma-ketlik.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BrutalRoast — an honest score for your landing page",
  description: "Paste a URL. Get a score out of 10, the three problems that cost you visitors, and what to fix first.",
};

// Ikki ko'rinish: brauzer paneli va forma elementlari tizim sozlamasiga ergashadi.
export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      {/* min-h-svh: Lenis CSS html va body balandligini auto qiladi, min-h-full ishlamay qoladi. */}
      <body className="flex min-h-svh flex-col">
        <SmoothScroll />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
