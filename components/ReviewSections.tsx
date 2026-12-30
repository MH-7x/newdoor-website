import Image from "next/image";
import ranchesImg from "@/public/images/arabian-ranches-movers-spanish-villa.webp";
import jvcImg from "@/public/images/jvc-townhouse-movers-carport.webp";
import businessBayImg from "@/public/images/business-bay-movers-canal-tower.webp";
import warqaImg from "@/public/images/al-warqa-movers-low-rise-street.webp";
import miraImg from "@/public/images/mira-reem-townhouse-movers-garage.webp";
import palmImg from "@/public/images/palm-jumeirah-villa-movers-frond.webp";
import { StarIcon } from "@/components/Icons";

function FiveStars({ tone = "light" }: { tone?: "light" | "dark" }) {
  const starColor = tone === "dark" ? "text-[#FFAD2B]" : "text-[#D98600]";
  return (
    <div
      className={`inline-flex items-center gap-0.5 ${starColor}`}
      role="img"
      aria-label="5 out of 5 stars"
    >
      <StarIcon className="w-4 h-4" />
      <StarIcon className="w-4 h-4" />
      <StarIcon className="w-4 h-4" />
      <StarIcon className="w-4 h-4" />
      <StarIcon className="w-4 h-4" />
    </div>
  );
}

/* ============================================================================
   VARIANT 1 — Clean Architectural Cards (Light #F2F2F2 Band + Crisp White Cards)
   Inspired by Unslop quiet-chrome restraint & NewDoor architectural framing.
   ============================================================================ */
export function ReviewsVariantOne() {
  return (
    <section
      id="variant-1"
      aria-labelledby="reviews-v1-heading"
      className="py-14 md:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header + Pure CSS Anchor Jump Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2
              id="reviews-v1-heading"
              className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight"
            >
              What Dubai families and offices say after moving day
            </h2>
            <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
              Practical feedback from recent villa, apartment and office moves
              across Dubai — covering arrival times, furniture care and how the
              crew handled lifts and stairs.
            </p>
          </div>

          <nav
            aria-label="Jump to review slide in Variant 1"
            className="flex flex-wrap items-center gap-1.5 shrink-0"
          >
            <a
              href="#v1-r1"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 bg-white border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#FFAD2B] hover:border-[#FFAD2B] transition-colors tabular-nums"
            >
              01
            </a>
            <a
              href="#v1-r2"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 bg-white border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#FFAD2B] hover:border-[#FFAD2B] transition-colors tabular-nums"
            >
              02
            </a>
            <a
              href="#v1-r3"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 bg-white border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#FFAD2B] hover:border-[#FFAD2B] transition-colors tabular-nums"
            >
              03
            </a>
            <a
              href="#v1-r4"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 bg-white border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#FFAD2B] hover:border-[#FFAD2B] transition-colors tabular-nums"
            >
              04
            </a>
            <a
              href="#v1-r5"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 bg-white border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#FFAD2B] hover:border-[#FFAD2B] transition-colors tabular-nums"
            >
              05
            </a>
            <a
              href="#v1-r6"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 bg-white border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#FFAD2B] hover:border-[#FFAD2B] transition-colors tabular-nums"
            >
              06
            </a>
          </nav>
        </div>

        {/* CSS Scroll-Snap Carousel Rail */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel — Variant 1"
          className="nd-scroll-rail flex gap-5 overflow-x-auto pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="v1-r1"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  14 Nov 2026
                </time>
              </div>
              <p className="text-[15px] leading-relaxed text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
            </div>
            <div className="pt-4 border-t border-[#DFE1E4] flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#F2F2F2] border border-[#DFE1E4]">
                <Image
                  src={ranchesImg}
                  alt="Villa move in Arabian Ranches"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Tariq Al Mansoori
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  Villa move · Arabian Ranches
                </p>
              </div>
            </div>
          </article>

          {/* Review 2 */}
          <article
            id="v1-r2"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  29 Oct 2026
                </time>
              </div>
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
            </div>
            <div className="pt-4 border-t border-[#DFE1E4] flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#F2F2F2] border border-[#DFE1E4]">
                <Image
                  src={jvcImg}
                  alt="Townhouse and apartment move in JVC"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Priya Menon
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  2-bedroom apartment · JVC
                </p>
              </div>
            </div>
          </article>

          {/* Review 3 */}
          <article
            id="v1-r3"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  18 Oct 2026
                </time>
              </div>
              <p className="text-[15px] leading-relaxed text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
            </div>
            <div className="pt-4 border-t border-[#DFE1E4] flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#F2F2F2] border border-[#DFE1E4]">
                <Image
                  src={businessBayImg}
                  alt="Office move in Business Bay"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  James Whitaker
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  Office move · Business Bay
                </p>
              </div>
            </div>
          </article>

          {/* Review 4 */}
          <article
            id="v1-r4"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  04 Oct 2026
                </time>
              </div>
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
            </div>
            <div className="pt-4 border-t border-[#DFE1E4] flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#F2F2F2] border border-[#DFE1E4]">
                <Image
                  src={warqaImg}
                  alt="Family move in Al Warqa"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Fatima Al Suwaidi
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  Villa move · Al Warqa
                </p>
              </div>
            </div>
          </article>

          {/* Review 5 */}
          <article
            id="v1-r5"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  22 Sep 2026
                </time>
              </div>
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
            </div>
            <div className="pt-4 border-t border-[#DFE1E4] flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#F2F2F2] border border-[#DFE1E4]">
                <Image
                  src={miraImg}
                  alt="Townhouse move in Mira, Reem"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Nadia Haddad
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  Townhouse move · Mira, Reem
                </p>
              </div>
            </div>
          </article>

          {/* Review 6 */}
          <article
            id="v1-r6"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  09 Sep 2026
                </time>
              </div>
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Booked them for a frond villa move on Palm Jumeirah, including
                an upright piano and outdoor dining set. Security paperwork was
                sent ahead of time and the crew worked calmly all day.
              </p>
            </div>
            <div className="pt-4 border-t border-[#DFE1E4] flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0 overflow-hidden bg-[#F2F2F2] border border-[#DFE1E4]">
                <Image
                  src={palmImg}
                  alt="Villa move on Palm Jumeirah"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Rami Khoury
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  Villa &amp; piano · Palm Jumeirah
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   VARIANT 2 — Photo-Backed Move Stories (White Band + 16:9 Photo-Top Cards)
   Inspired by real-material storytelling & Variant 2 service card cohesion.
   ============================================================================ */
export function ReviewsVariantTwo() {
  return (
    <section
      id="variant-2"
      aria-labelledby="reviews-v2-heading"
      className="py-14 md:py-20 bg-white border-b border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2
              id="reviews-v2-heading"
              className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight"
            >
              Customer reviews from homes and offices across Dubai
            </h2>
            <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
              See how recent moves went across villas, townhouses and high-rise
              towers — swipe or use the slide buttons to browse each move.
            </p>
          </div>

          <nav
            aria-label="Jump to review slide in Variant 2"
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            <a
              href="#v2-r1"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 bg-[#F2F2F2] border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#191919] hover:text-white transition-colors"
            >
              1–3
            </a>
            <a
              href="#v2-r4"
              className="inline-flex items-center justify-center min-h-[44px] px-3.5 bg-[#F2F2F2] border border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:bg-[#191919] hover:text-white transition-colors"
            >
              4–6
            </a>
          </nav>
        </div>

        {/* CSS Scroll-Snap Carousel Rail */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel — Variant 2"
          className="nd-scroll-rail flex gap-6 overflow-x-auto pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="v2-r1"
            className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[46%] lg:w-[calc(33.333%-16px)] bg-[#F2F2F2] border border-[#DFE1E4] flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#191919]">
              <Image
                src={ranchesImg}
                alt="Movers carrying wrapped furniture at an Arabian Ranches villa"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#191919] px-3.5 py-2 border-t-2 border-t-[#FFAD2B]">
                <FiveStars tone="dark" />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <p className="text-[15px] leading-relaxed text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
              <div className="pt-4 border-t border-[#DFE1E4] flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-[#191919]">
                    Tariq Al Mansoori
                  </p>
                  <p className="text-xs text-[#5F6367]">Arabian Ranches</p>
                </div>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                  14 Nov 2026
                </time>
              </div>
            </div>
          </article>

          {/* Review 2 */}
          <article
            id="v2-r2"
            className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[46%] lg:w-[calc(33.333%-16px)] bg-[#F2F2F2] border border-[#DFE1E4] flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#191919]">
              <Image
                src={jvcImg}
                alt="Movers loading wrapped furniture outside a JVC townhouse"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#191919] px-3.5 py-2 border-t-2 border-t-[#FFAD2B]">
                <FiveStars tone="dark" />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
              <div className="pt-4 border-t border-[#DFE1E4] flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-[#191919]">
                    Priya Menon
                  </p>
                  <p className="text-xs text-[#5F6367]">JVC</p>
                </div>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                  29 Oct 2026
                </time>
              </div>
            </div>
          </article>

          {/* Review 3 */}
          <article
            id="v2-r3"
            className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[46%] lg:w-[calc(33.333%-16px)] bg-[#F2F2F2] border border-[#DFE1E4] flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#191919]">
              <Image
                src={businessBayImg}
                alt="Movers wheeling office crates into a Business Bay tower"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#191919] px-3.5 py-2 border-t-2 border-t-[#FFAD2B]">
                <FiveStars tone="dark" />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <p className="text-[15px] leading-relaxed text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
              <div className="pt-4 border-t border-[#DFE1E4] flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-[#191919]">
                    James Whitaker
                  </p>
                  <p className="text-xs text-[#5F6367]">Business Bay</p>
                </div>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                  18 Oct 2026
                </time>
              </div>
            </div>
          </article>

          {/* Review 4 */}
          <article
            id="v2-r4"
            className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[46%] lg:w-[calc(33.333%-16px)] bg-[#F2F2F2] border border-[#DFE1E4] flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#191919]">
              <Image
                src={warqaImg}
                alt="Movers loading wrapped appliances in Al Warqa"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#191919] px-3.5 py-2 border-t-2 border-t-[#FFAD2B]">
                <FiveStars tone="dark" />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
              <div className="pt-4 border-t border-[#DFE1E4] flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-[#191919]">
                    Fatima Al Suwaidi
                  </p>
                  <p className="text-xs text-[#5F6367]">Al Warqa</p>
                </div>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                  04 Oct 2026
                </time>
              </div>
            </div>
          </article>

          {/* Review 5 */}
          <article
            id="v2-r5"
            className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[46%] lg:w-[calc(33.333%-16px)] bg-[#F2F2F2] border border-[#DFE1E4] flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#191919]">
              <Image
                src={miraImg}
                alt="Movers stacking boxes in a Mira townhouse garage"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#191919] px-3.5 py-2 border-t-2 border-t-[#FFAD2B]">
                <FiveStars tone="dark" />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
              <div className="pt-4 border-t border-[#DFE1E4] flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-[#191919]">
                    Nadia Haddad
                  </p>
                  <p className="text-xs text-[#5F6367]">Mira, Reem</p>
                </div>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                  22 Sep 2026
                </time>
              </div>
            </div>
          </article>

          {/* Review 6 */}
          <article
            id="v2-r6"
            className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[46%] lg:w-[calc(33.333%-16px)] bg-[#F2F2F2] border border-[#DFE1E4] flex flex-col"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#191919]">
              <Image
                src={palmImg}
                alt="Movers carrying wrapped furniture at a Palm Jumeirah villa"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 bg-[#191919] px-3.5 py-2 border-t-2 border-t-[#FFAD2B]">
                <FiveStars tone="dark" />
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <p className="text-[15px] leading-relaxed text-[#191919]">
                Booked them for a frond villa move on Palm Jumeirah, including
                an upright piano and outdoor dining set. Security paperwork was
                sent ahead of time and the crew worked calmly all day.
              </p>
              <div className="pt-4 border-t border-[#DFE1E4] flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[15px] font-bold text-[#191919]">
                    Rami Khoury
                  </p>
                  <p className="text-xs text-[#5F6367]">Palm Jumeirah</p>
                </div>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                  09 Sep 2026
                </time>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   VARIANT 3 — Dark Charcoal Asymmetric Studio Band
   Inspired by frontend-design intentional asymmetry & NewDoor charcoal/orange.
   ============================================================================ */
export function ReviewsVariantThree() {
  return (
    <section
      id="variant-3"
      aria-labelledby="reviews-v3-heading"
      className="py-16 md:py-24 bg-[#191919] text-white border-t-4 border-[#FFAD2B] border-b border-b-[#2E2E2E]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Editorial Intro + Slide Navigation */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h2
                id="reviews-v3-heading"
                className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight"
              >
                Trusted on moving day since 2012
              </h2>
              <p className="text-base sm:text-[17px] text-[#D0D3D6] leading-relaxed">
                Straightforward notes from homeowners, tenants and office
                managers who booked NewDoor across Dubai.
              </p>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-xs font-medium text-[#B5B8BB]">
                Select a review or scroll sideways
              </p>
              <nav
                aria-label="Jump to review slide in Variant 3"
                className="flex flex-wrap gap-2"
              >
                <a
                  href="#v3-r1"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 bg-[#242424] border border-[#333333] text-sm font-semibold text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors tabular-nums"
                >
                  01
                </a>
                <a
                  href="#v3-r2"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 bg-[#242424] border border-[#333333] text-sm font-semibold text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors tabular-nums"
                >
                  02
                </a>
                <a
                  href="#v3-r3"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 bg-[#242424] border border-[#333333] text-sm font-semibold text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors tabular-nums"
                >
                  03
                </a>
                <a
                  href="#v3-r4"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 bg-[#242424] border border-[#333333] text-sm font-semibold text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors tabular-nums"
                >
                  04
                </a>
                <a
                  href="#v3-r5"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 bg-[#242424] border border-[#333333] text-sm font-semibold text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors tabular-nums"
                >
                  05
                </a>
                <a
                  href="#v3-r6"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 bg-[#242424] border border-[#333333] text-sm font-semibold text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors tabular-nums"
                >
                  06
                </a>
              </nav>
            </div>
          </div>

          {/* Right Column: Horizontal Scroll-Snap Rail of Wide Split Cards */}
          <div className="lg:col-span-8 min-w-0">
            <div
              tabIndex={0}
              role="region"
              aria-label="Customer reviews carousel — Variant 3"
              className="nd-scroll-rail-dark flex gap-5 overflow-x-auto pb-5 max-w-full"
            >
              {/* Review 1 */}
              <article
                id="v3-r1"
                className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[68%] bg-[#242424] border border-[#333333] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="relative h-40 sm:h-auto sm:w-44 shrink-0 bg-[#191919] border-b sm:border-b-0 sm:border-r border-[#333333]">
                  <Image
                    src={ranchesImg}
                    alt="Villa move in Arabian Ranches"
                    fill
                    sizes="(max-width: 640px) 88vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <FiveStars tone="dark" />
                      <time className="text-xs text-[#B5B8BB] tabular-nums">
                        14 Nov 2026
                      </time>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E5E7E9]">
                      The team visited our four-bedroom villa in Arabian Ranches
                      two days before the move and sent the exact truck size we
                      needed. Every wardrobe screw went into a labelled bag and
                      all four beds were rebuilt before dinner.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#333333]">
                    <p className="text-[15px] font-bold text-white">
                      Tariq Al Mansoori
                    </p>
                    <p className="text-xs text-[#B5B8BB]">
                      Villa move · Arabian Ranches
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 2 */}
              <article
                id="v3-r2"
                className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[68%] bg-[#242424] border border-[#333333] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="relative h-40 sm:h-auto sm:w-44 shrink-0 bg-[#191919] border-b sm:border-b-0 sm:border-r border-[#333333]">
                  <Image
                    src={jvcImg}
                    alt="Apartment move in JVC"
                    fill
                    sizes="(max-width: 640px) 88vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <FiveStars tone="dark" />
                      <time className="text-xs text-[#B5B8BB] tabular-nums">
                        29 Oct 2026
                      </time>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E5E7E9]">
                      Our building in JVC District 12 only gave us a four-hour
                      lift slot. NewDoor arrived right at 9am with padded
                      covers, wrapped the kitchen glassware first, and cleared
                      the flat with forty minutes to spare.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#333333]">
                    <p className="text-[15px] font-bold text-white">
                      Priya Menon
                    </p>
                    <p className="text-xs text-[#B5B8BB]">
                      2-bedroom apartment · JVC
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 3 */}
              <article
                id="v3-r3"
                className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[68%] bg-[#242424] border border-[#333333] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="relative h-40 sm:h-auto sm:w-44 shrink-0 bg-[#191919] border-b sm:border-b-0 sm:border-r border-[#333333]">
                  <Image
                    src={businessBayImg}
                    alt="Office move in Business Bay"
                    fill
                    sizes="(max-width: 640px) 88vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <FiveStars tone="dark" />
                      <time className="text-xs text-[#B5B8BB] tabular-nums">
                        18 Oct 2026
                      </time>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E5E7E9]">
                      We moved eighteen workstations between two towers in
                      Business Bay on a Saturday evening. Monitors went into
                      padded crates by desk number, and our staff logged
                      straight in on Monday morning.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#333333]">
                    <p className="text-[15px] font-bold text-white">
                      James Whitaker
                    </p>
                    <p className="text-xs text-[#B5B8BB]">
                      Office move · Business Bay
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 4 */}
              <article
                id="v3-r4"
                className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[68%] bg-[#242424] border border-[#333333] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="relative h-40 sm:h-auto sm:w-44 shrink-0 bg-[#191919] border-b sm:border-b-0 sm:border-r border-[#333333]">
                  <Image
                    src={warqaImg}
                    alt="Villa move in Al Warqa"
                    fill
                    sizes="(max-width: 640px) 88vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <FiveStars tone="dark" />
                      <time className="text-xs text-[#B5B8BB] tabular-nums">
                        04 Oct 2026
                      </time>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E5E7E9]">
                      Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                      written quote matched the final invoice to the dirham,
                      including VAT, curtain rods and a heavy chest freezer.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#333333]">
                    <p className="text-[15px] font-bold text-white">
                      Fatima Al Suwaidi
                    </p>
                    <p className="text-xs text-[#B5B8BB]">
                      Villa move · Al Warqa
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 5 */}
              <article
                id="v3-r5"
                className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[68%] bg-[#242424] border border-[#333333] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="relative h-40 sm:h-auto sm:w-44 shrink-0 bg-[#191919] border-b sm:border-b-0 sm:border-r border-[#333333]">
                  <Image
                    src={miraImg}
                    alt="Townhouse move in Mira"
                    fill
                    sizes="(max-width: 640px) 88vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <FiveStars tone="dark" />
                      <time className="text-xs text-[#B5B8BB] tabular-nums">
                        22 Sep 2026
                      </time>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E5E7E9]">
                      Townhouse stairs in Mira are tight on the landing, so I
                      worried about our king headboard and glass dining table.
                      They padded the handrail, dismantled what needed to come
                      apart, and left zero marks on the walls.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#333333]">
                    <p className="text-[15px] font-bold text-white">
                      Nadia Haddad
                    </p>
                    <p className="text-xs text-[#B5B8BB]">
                      Townhouse move · Mira, Reem
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 6 */}
              <article
                id="v3-r6"
                className="snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[68%] bg-[#242424] border border-[#333333] flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="relative h-40 sm:h-auto sm:w-44 shrink-0 bg-[#191919] border-b sm:border-b-0 sm:border-r border-[#333333]">
                  <Image
                    src={palmImg}
                    alt="Villa move on Palm Jumeirah"
                    fill
                    sizes="(max-width: 640px) 88vw, 176px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <FiveStars tone="dark" />
                      <time className="text-xs text-[#B5B8BB] tabular-nums">
                        09 Sep 2026
                      </time>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[#E5E7E9]">
                      Booked them for a frond villa move on Palm Jumeirah,
                      including an upright piano and outdoor dining set.
                      Security paperwork was sent ahead of time and the crew
                      worked calmly all day.
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#333333]">
                    <p className="text-[15px] font-bold text-white">
                      Rami Khoury
                    </p>
                    <p className="text-xs text-[#B5B8BB]">
                      Villa &amp; piano · Palm Jumeirah
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
