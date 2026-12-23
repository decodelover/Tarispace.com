import type { Metadata } from "next";
import { DM_Serif_Display, Manrope, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { absoluteSiteUrl, getOfficialSiteUrl, getConfiguredSiteUrl, isIndexingEnabled, serializeJsonLd } from "@/lib/metadata";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({ variable:"--font-montserrat", subsets:["latin"], display:"swap" });

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getConfiguredSiteUrl() ?? undefined,
  title: {
    default: "Tarispace | Software Development & Digital Solutions",
    template: "%s | Tarispace",
  },
  description:
    "Tarispace Digital Solutions Ltd is a Nigerian technology company providing custom software development, web and mobile applications, UI/UX design and AI automation.",
  ...(absoluteSiteUrl("/") ? { alternates: { canonical: absoluteSiteUrl("/")! } } : {}),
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
    title: "Tarispace | Software Development & Digital Solutions",
    description:
      "Custom software, web and mobile development, product design and AI automation for organisations.",
  },
  twitter: {
    card: "summary",
    title: "Tarispace | Software Development & Digital Solutions",
    description: "Custom software, web and mobile development, product design and AI automation for organisations.",
  },
  robots: isIndexingEnabled() ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const siteUrl = getOfficialSiteUrl();
  const organization = siteUrl
    ? {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Tarispace Digital Solutions Ltd",
        legalName: "Tarispace Digital Solutions Ltd",
        alternateName: "Tarispace",
        foundingDate: "2025-10-15",
        url: siteUrl.toString(),
      }
    : null;

  return (
    <html lang="en" className={`${manrope.variable} ${dmSerif.variable} ${montserrat.variable}`}>
      <body className="flex min-h-screen flex-col">
        {organization ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(organization) }} /> : null}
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
