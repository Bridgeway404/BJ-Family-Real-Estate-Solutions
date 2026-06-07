import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
  description:
    "We help homeowners facing financial pressure understand their options — whether that means selling the home, resolving debt, or finding a clean path forward. Family-backed real estate experience in the Metro Atlanta area.",
  keywords: [
    "sell home as-is",
    "behind on mortgage",
    "foreclosure help",
    "property debt",
    "real estate solutions",
    "Metro Atlanta",
    "distressed property",
    "tax lien",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${lora.variable}`}>{children}</body>
    </html>
  );
}
