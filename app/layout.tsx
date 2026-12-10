import type { Metadata } from "next";
import { AnimationObserver } from "@/components/animation-observer";
import { HolidayBar } from "@/components/holiday-bar";
import { MobileActionBar } from "@/components/mobile-action-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { isHolidayThemeActive } from "@/lib/holiday-offers";
import { metadataBase, site, structuredData } from "@/lib/site-data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${site.name} | ${site.subtitle}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Chata Lutiše na prenájom pre rodiny, skupiny a menšie firemné pobyty. Ubytovanie so saunou, kaďou a kapacitou až 16 osôb.",
  applicationName: site.name,
  openGraph: {
    siteName: site.name,
    locale: "sk_SK",
    type: "website",
  },
};

// Re-render every page at most once an hour, so the holiday campaign switches on and off
// by date without a new deploy (see lib/holiday-offers.ts). Must be a literal number.
export const revalidate = 3600;

const structuredDataScript = JSON.stringify(structuredData).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sk"
      className="h-full scroll-smooth"
      data-scroll-behavior="smooth"
      data-season={isHolidayThemeActive() ? "christmas" : undefined}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: structuredDataScript }}
        />
        <AnimationObserver />
        <HolidayBar />
        <SiteHeader />
        <main className="flex-1 pb-20 lg:pb-0">{children}</main>
        <MobileActionBar />
        <SiteFooter />
      </body>
    </html>
  );
}
