import type { Metadata } from "next";
import {
  ReviewsVariantOne,
  ReviewsVariantTwo,
  ReviewsVariantThree,
} from "@/components/ReviewSections";

export const metadata: Metadata = {
  title: { absolute: "Customer Reviews — 3 Carousel Variants Preview | NewDoor" },
  robots: { index: false, follow: false },
};

export default function ReviewsPreviewPage() {
  return (
    <>
      <section className="bg-[#191919] text-white py-10 border-b-4 border-[#FFAD2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Testimonials &amp; Reviews Carousel — 3 Server-Only Variants
          </h1>
          <p className="text-[#D0D3D6] max-w-3xl">
            Preview page (noindex, excluded from sitemap, zero client JavaScript
            and zero review schema). All three carousels use native CSS
            scroll-snap and anchor navigation. Sample review entries are shown
            for layout inspection until real customer reviews are supplied.
          </p>
        </div>
      </section>

      {/* Variant 1 label */}
      <div className="bg-white py-4 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-base sm:text-lg font-bold text-[#191919]">
            Variant 1 — Clean Architectural Cards
          </p>
          <span className="text-sm text-[#5F6367]">
            Light grey band, crisp white top-accented cards, square move thumbnail, stars, date &amp; numbered slide links
          </span>
        </div>
      </div>
      <ReviewsVariantOne />

      {/* Variant 2 label */}
      <div className="bg-[#F2F2F2] py-4 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-base sm:text-lg font-bold text-[#191919]">
            Variant 2 — Photo-Backed Move Stories
          </p>
          <span className="text-sm text-[#5F6367]">
            White band, 16:9 real move photos on top with anchored dark star strip, review copy, name &amp; date below
          </span>
        </div>
      </div>
      <ReviewsVariantTwo />

      {/* Variant 3 label */}
      <div className="bg-white py-4 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-base sm:text-lg font-bold text-[#191919]">
            Variant 3 — Dark Charcoal Asymmetric Studio Band
          </p>
          <span className="text-sm text-[#5F6367]">
            Full-bleed charcoal section, left intro &amp; slide controls, right horizontal rail of wide split photo-and-review cards
          </span>
        </div>
      </div>
      <ReviewsVariantThree />
    </>
  );
}
