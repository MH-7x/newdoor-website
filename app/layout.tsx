import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Fira_Sans, Kumbh_Sans } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingActions } from "@/components/FloatingActions";
import { QuoteStatusModal } from "@/components/QuoteStatusModal";
import { JsonLd } from "@/components/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_NAME,
  SITE_URL,
  SITEWIDE_JSON_LD,
} from "@/lib/site";
import "./globals.css";
import GTM from "@/components/GTM";

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-fira-sans",
  display: "swap",
});

const kumbhSans = Kumbh_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-kumbh-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#191919",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: "%s",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    locale: "en_AE",
    type: "website",
    siteName: SITE_NAME,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: DEFAULT_OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AE"
      className={`${firaSans.variable} ${kumbhSans.variable} h-full antialiased`}
    >
      <GTM />
      <body className="min-h-full flex flex-col bg-white text-[#5F6367]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#FFAD2B] focus:text-[#191919] focus:px-4 focus:py-3 focus:font-semibold"
        >
          Skip to main content
        </a>
        <JsonLd data={SITEWIDE_JSON_LD} />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingActions />
        <Suspense fallback={null}>
          <QuoteStatusModal />
        </Suspense>
      </body>
    </html>
  );
}
