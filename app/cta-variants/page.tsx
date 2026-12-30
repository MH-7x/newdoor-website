import type { Metadata } from "next";
import Link from "next/link";
import { QuoteSection } from "@/components/QuoteSection";
import {
  BrandTruckIcon,
  BrandBoxIcon,
  BrandVillaIcon,
  BrandApartmentIcon,
  BrandOfficeIcon,
  BrandSofaIcon,
  BrandPianoIcon,
  BrandSafeIcon,
  BrandStorageIcon,
  BrandShieldIcon,
  BrandToolsIcon,
  BrandCalendarIcon,
  BrandCompassIcon,
  BrandTagIcon,
  BrandClockIcon,
  BrandClipboardIcon,
  BrandKeyIcon,
  BrandCrateIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: { absolute: "CTA Section Variants & Branded Icons Preview | NewDoor" },
  robots: { index: false, follow: false },
};

export default function CtaVariantsPreviewPage() {
  return (
    <>
      <section className="bg-[#191919] text-white py-10 border-b-4 border-[#FFAD2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Choose Your Final Contact / CTA Section &amp; Preview Branded Icons
          </h1>
          <p className="text-[#D0D3D6] max-w-3xl">
            Temporary preview page (noindex, excluded from sitemap). Review the
            3 contact/quote section options below and let me know which option
            (Option 1, Option 2, or Option 3) you want applied across all pages.
          </p>
        </div>
      </section>

      {/* Custom Branded Icon Set Showcase */}
      <section className="py-12 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-[#191919]">
              Custom NewDoor Branded Icon Set (18 Duotone Icons)
            </h2>
            <p className="text-[#5F6367] mt-1">
              Built in NewDoor&apos;s charcoal and orange palette for reuse
              across pages, service lists, cards, and sections.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandTruckIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Truck</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandBoxIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Packing Box</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandVillaIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Villa</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandApartmentIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Apartment</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandOfficeIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Office</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandSofaIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Furniture</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandPianoIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Piano</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandSafeIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Safe</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandStorageIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Storage</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandShieldIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Licensed &amp; Insured</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandToolsIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Dismantling</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandCalendarIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Permits &amp; Hours</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandCompassIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Areas &amp; Routes</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandTagIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Pricing</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandClockIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">24 Hours</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandClipboardIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Site Visit</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandKeyIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Handover</span>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 flex flex-col items-center gap-2 text-center">
              <BrandCrateIcon className="w-9 h-9 text-[#191919]" />
              <span className="text-xs font-semibold text-[#191919]">Crating</span>
            </div>
          </div>
        </div>
      </section>

      {/* OPTION 1 */}
      <div className="bg-white py-5 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-bold text-[#191919]">
            Option 1 — Brand Orange Conversion Panel
          </p>
          <span className="text-sm text-[#5F6367]">
            Full-bleed #FFAD2B brand panel with charcoal CTA buttons, branded fact cards, and elevated white form
          </span>
        </div>
      </div>
      <QuoteSection
        variant="orange-panel"
        id="option-1"
        idPrefix="opt1"
        heading="Get a free moving quote"
        submitLabel="Send your moving details"
      >
        <p>
          Looking for movers and packers in Dubai with a clear plan for your
          home? Call 054 707 0472 or{" "}
          <Link href="/contact-us">send us your moving details</Link>. If your
          home has more than two bedrooms, ask for a free site visit.
        </p>
      </QuoteSection>

      {/* OPTION 2 */}
      <div className="bg-white py-5 border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-bold text-[#191919]">
            Option 2 — Clean Architectural Split Card
          </p>
          <span className="text-sm text-[#5F6367]">
            Flush charcoal contact desk + white quote form joined inside one clean card on a light grey band
          </span>
        </div>
      </div>
      <QuoteSection
        variant="split-card"
        id="option-2"
        idPrefix="opt2"
        heading="Get a free moving quote"
        submitLabel="Send your moving details"
      >
        <p>
          Looking for movers and packers in Dubai with a clear plan for your
          home? Call 054 707 0472 or{" "}
          <Link href="/contact-us">send us your moving details</Link>. If your
          home has more than two bedrooms, ask for a free site visit.
        </p>
      </QuoteSection>

      {/* OPTION 3 */}
      <div className="bg-white py-5 border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-bold text-[#191919]">
            Option 3 — Full-Bleed Charcoal &amp; Roof-Line Band
          </p>
          <span className="text-sm text-[#5F6367]">
            Full-width #191919 studio band with slanted orange roof motif, open left copy, and crisp orange-topped form card
          </span>
        </div>
      </div>
      <QuoteSection
        variant="dark-band"
        id="option-3"
        idPrefix="opt3"
        heading="Get a free moving quote"
        submitLabel="Send your moving details"
      >
        <p>
          Looking for movers and packers in Dubai with a clear plan for your
          home? Call 054 707 0472 or{" "}
          <Link href="/contact-us">send us your moving details</Link>. If your
          home has more than two bedrooms, ask for a free site visit.
        </p>
      </QuoteSection>
    </>
  );
}
