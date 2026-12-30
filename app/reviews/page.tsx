import type { Metadata } from "next";
import {
  ReviewsVariantOne,
  ReviewsVariantTwo,
  ReviewsVariantThree,
  ReviewsVariantFour,
  ReviewsVariantFive,
} from "@/components/ReviewSections";

export const metadata: Metadata = {
  title: { absolute: "Customer Reviews — 5 Carousel Variants Preview | NewDoor" },
  robots: { index: false, follow: false },
};

export default function ReviewsPreviewPage() {
  return (
    <>
      <section className="bg-[#191919] text-white py-10 border-b-4 border-[#FFAD2B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Testimonials &amp; Reviews Carousel — 5 Server-Only Variants
          </h1>
          <p className="text-[#D0D3D6] max-w-3xl">
            Preview page (noindex, zero client JavaScript, zero review schema).
            All five variants use customer avatars only, no slide numbers, and
            native CSS scroll-snap carousels with sample preview entries.
          </p>
        </div>
      </section>

      <div className="bg-[#F2F2F2] py-3.5 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm sm:text-base font-bold text-[#191919]">
            Variant 1 — Editorial Minimalist Quote Rail
          </p>
          <span className="text-xs sm:text-sm text-[#5F6367]">
            White canvas, soft grey cards, orange quote mark, circular monogram avatars &amp; arrow scroll controls
          </span>
        </div>
      </div>
      <ReviewsVariantOne />

      <div className="bg-white py-3.5 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm sm:text-base font-bold text-[#191919]">
            Variant 2 — Dark Charcoal Asymmetric Studio Band
          </p>
          <span className="text-xs sm:text-sm text-[#5F6367]">
            Full-bleed charcoal band, left intro + arrow controls, elevated dark cards with orange avatars
          </span>
        </div>
      </div>
      <ReviewsVariantTwo />

      <div className="bg-white py-3.5 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm sm:text-base font-bold text-[#191919]">
            Variant 3 — Structured Author-Top Cards
          </p>
          <span className="text-xs sm:text-sm text-[#5F6367]">
            Centered intro, crisp author header strip (avatar, name, date, stars), orange-bordered quote body &amp; hairline rail controls
          </span>
        </div>
      </div>
      <ReviewsVariantThree />

      <div className="bg-[#F2F2F2] py-3.5 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm sm:text-base font-bold text-[#191919]">
            Variant 4 — Wide Editorial Spotlight Rail
          </p>
          <span className="text-xs sm:text-sm text-[#5F6367]">
            Spacious magazine-width cards with dedicated left reviewer column, large avatar &amp; prominent quote typography
          </span>
        </div>
      </div>
      <ReviewsVariantFour />

      <div className="bg-white py-3.5 border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm sm:text-base font-bold text-[#191919]">
            Variant 5 — Warm Daylight Band with Portrait Avatars
          </p>
          <span className="text-xs sm:text-sm text-[#5F6367]">
            Subtle warm sand band, charcoal-topped floating white cards, framed star badge &amp; geometric portrait avatars
          </span>
        </div>
      </div>
      <ReviewsVariantFive />
    </>
  );
}
