import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: {
    default: "Tarispace | Digital Solutions for Real-World Impact",
    template: "%s | Tarispace",
  },
  description:
    "Tarispace Digital Solutions Ltd designs and develops thoughtful digital solutions for businesses and organizations.",
  applicationName: "Tarispace",
  keywords: [
    "Tarispace",
    "digital solutions",
    "software development",
    "web applications",
    "Nigeria technology company",
  ],
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "Tarispace",
    title: "Tarispace | Technology Built for Real-World Impact",
    description:
      "Thoughtful digital solutions designed for businesses and organizations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${dmSerif.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-md bg-foreground px-4 py-2 text-sm font-semibold text-white transition-[background-color,transform] hover:bg-gold-dark focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
