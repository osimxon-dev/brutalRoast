import type { Metadata, Viewport } from "next";
import { Archivo, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Archivo: kenglik o'qi (wdth) bilan — sarlavhalar 125% kenglikda, matn 100%.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Qizil ruchka yozuvlari uchun qo'lyozma shrift.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BrutalRoast AI — brutally honest AI roast of your landing page",
  description:
    "Paste a URL. An AI reads your landing page like a stranger would, scores it out of 10 and hands you the exact copy to fix it.",
};

export const viewport: Viewport = {
  themeColor: "#f1ece1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${caveat.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
