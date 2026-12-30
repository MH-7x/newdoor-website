import type { Metadata } from "next";
import { HomeServicesGrid } from "@/components/HomeServicesGrid";

export const metadata: Metadata = {
  title: { absolute: "Homepage Services Grid Variants Preview | NewDoor" },
  robots: { index: false, follow: false },
};

export default function ServicesVariantsPreviewPage() {
  return (
    <>
      <section className="bg-[#191919] text-white py-10 border-b-4 border-[#FFAD2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Homepage &ldquo;Moving services we offer&rdquo; — 3 Grid Variants
          </h1>
          <p className="text-[#D0D3D6] max-w-3xl">
            Temporary preview page (noindex, excluded from sitemap). Compare the
            three grid layouts below on desktop and mobile, then tell me which
            variant (Variant 1, Variant 2, or Variant 3) you want locked onto
            the homepage.
          </p>
        </div>
      </section>

      {/* VARIANT 1 */}
      <section
        id="variant-1"
        className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white border-l-4 border-[#FFAD2B] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
              Variant 1 — Branded Icon, Title &amp; Description Grid (2 Cards on Mobile)
            </h2>
            <span className="text-sm text-[#5F6367]">
              2-column grid on mobile (360px), 3×3 grid on desktop
            </span>
          </div>
          <HomeServicesGrid variant="icons" />
        </div>
      </section>

      {/* VARIANT 2 */}
      <section
        id="variant-2"
        className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
              Variant 2 — Relevant Image, Title &amp; Description Grid
            </h2>
            <span className="text-sm text-[#5F6367]">
              Each service card paired with its dedicated 16:9 image placeholder
            </span>
          </div>
          <HomeServicesGrid variant="images" />
        </div>
      </section>

      {/* VARIANT 3 */}
      <section
        id="variant-3"
        className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-white border-l-4 border-[#FFAD2B] px-5 py-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
              Variant 3 — Editorial Hybrid Grid (3 Flagship Photo Cards + 6 Charcoal-Rail Icon Cards)
            </h2>
            <span className="text-sm text-[#5F6367]">
              Photo-led residential cards on top, compact charcoal-rail branded icon cards below
            </span>
          </div>
          <HomeServicesGrid variant="editorial" />
        </div>
      </section>
    </>
  );
}
