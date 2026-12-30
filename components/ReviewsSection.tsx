import {
  ArrowLeftIcon,
  ArrowRightIcon,
  QuoteMarkIcon,
  StarIcon,
} from "@/components/Icons";

interface ReviewsSectionProps {
  heading: string;
  description: string;
}

function FiveStars() {
  return (
    <div
      className="inline-flex items-center gap-0.5 text-[#D98600]"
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

function ReviewerAvatar({
  initials,
  tone,
}: {
  initials: string;
  tone: "charcoal" | "orange";
}) {
  const toneClass =
    tone === "orange"
      ? "bg-[#FFAD2B] text-[#191919] border border-[#E8991A]"
      : "bg-[#191919] text-white border border-[#2E2E2E]";

  return (
    <span
      aria-hidden="true"
      className={`w-11 h-11 sm:w-14 sm:h-14 text-sm sm:text-base rounded-full inline-flex items-center justify-center font-[family-name:var(--font-heading)] font-bold tracking-tight shrink-0 select-none ${toneClass}`}
    >
      {initials}
    </span>
  );
}

export function ReviewsSection({ heading, description }: ReviewsSectionProps) {
  return (
    <section
      id="customer-reviews"
      aria-labelledby="customer-reviews-heading"
      className="py-12 md:py-16 lg:py-20 bg-white border-t border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7 sm:space-y-9">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <h2
              id="customer-reviews-heading"
              className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight"
            >
              {heading}
            </h2>
            <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
              {description}
            </p>
          </div>

          <div
            aria-label="Scroll customer reviews"
            className="flex items-center gap-2 shrink-0"
          >
            <a
              href="#reviews-start"
              aria-label="Scroll to earlier reviews"
              className="inline-flex items-center justify-center w-12 h-12 bg-white border border-[#191919] text-[#191919] hover:bg-[#191919] hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </a>
            <a
              href="#reviews-more"
              aria-label="Scroll to more reviews"
              className="inline-flex items-center justify-center w-12 h-12 bg-[#191919] border border-[#191919] text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Pure CSS Scroll-Snap Wide Editorial Spotlight Rail (Zero Client JS) */}
        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel"
          className="nd-scroll-rail flex gap-4 sm:gap-6 overflow-x-auto pb-4 sm:pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="reviews-start"
            className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-5 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
          >
            <div className="sm:col-span-4 pb-3.5 border-b border-[#DFE1E4] sm:pb-0 sm:border-b-0 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <div className="flex items-center gap-3 sm:block sm:space-y-3">
                <ReviewerAvatar initials="TA" tone="charcoal" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-base font-bold text-[#191919] leading-snug">
                    Tariq Al Mansoori
                  </p>
                  <p className="text-xs text-[#5F6367]">Arabian Ranches</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block sm:pt-1 sm:space-y-1">
                <FiveStars />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  14 Nov 2026
                </time>
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:space-y-3">
              <QuoteMarkIcon className="w-6 h-4 sm:w-7 sm:h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.68] sm:leading-[1.7] text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
            </div>
          </article>

          {/* Review 2 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-5 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="sm:col-span-4 pb-3.5 border-b border-[#DFE1E4] sm:pb-0 sm:border-b-0 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <div className="flex items-center gap-3 sm:block sm:space-y-3">
                <ReviewerAvatar initials="PM" tone="orange" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-base font-bold text-[#191919] leading-snug">
                    Priya Menon
                  </p>
                  <p className="text-xs text-[#5F6367]">JVC</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block sm:pt-1 sm:space-y-1">
                <FiveStars />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  29 Oct 2026
                </time>
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:space-y-3">
              <QuoteMarkIcon className="w-6 h-4 sm:w-7 sm:h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.68] sm:leading-[1.7] text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
            </div>
          </article>

          {/* Review 3 */}
          <article
            id="reviews-more"
            className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-5 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
          >
            <div className="sm:col-span-4 pb-3.5 border-b border-[#DFE1E4] sm:pb-0 sm:border-b-0 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <div className="flex items-center gap-3 sm:block sm:space-y-3">
                <ReviewerAvatar initials="JW" tone="charcoal" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-base font-bold text-[#191919] leading-snug">
                    James Whitaker
                  </p>
                  <p className="text-xs text-[#5F6367]">Business Bay</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block sm:pt-1 sm:space-y-1">
                <FiveStars />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  18 Oct 2026
                </time>
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:space-y-3">
              <QuoteMarkIcon className="w-6 h-4 sm:w-7 sm:h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.68] sm:leading-[1.7] text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
            </div>
          </article>

          {/* Review 4 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-5 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="sm:col-span-4 pb-3.5 border-b border-[#DFE1E4] sm:pb-0 sm:border-b-0 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <div className="flex items-center gap-3 sm:block sm:space-y-3">
                <ReviewerAvatar initials="FA" tone="orange" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-base font-bold text-[#191919] leading-snug">
                    Fatima Al Suwaidi
                  </p>
                  <p className="text-xs text-[#5F6367]">Al Warqa</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block sm:pt-1 sm:space-y-1">
                <FiveStars />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  04 Oct 2026
                </time>
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:space-y-3">
              <QuoteMarkIcon className="w-6 h-4 sm:w-7 sm:h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.68] sm:leading-[1.7] text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
            </div>
          </article>

          {/* Review 5 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-5 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="sm:col-span-4 pb-3.5 border-b border-[#DFE1E4] sm:pb-0 sm:border-b-0 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <div className="flex items-center gap-3 sm:block sm:space-y-3">
                <ReviewerAvatar initials="NH" tone="charcoal" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-base font-bold text-[#191919] leading-snug">
                    Nadia Haddad
                  </p>
                  <p className="text-xs text-[#5F6367]">Mira, Reem</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block sm:pt-1 sm:space-y-1">
                <FiveStars />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  22 Sep 2026
                </time>
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:space-y-3">
              <QuoteMarkIcon className="w-6 h-4 sm:w-7 sm:h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.68] sm:leading-[1.7] text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
            </div>
          </article>

          {/* Review 6 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-5 sm:p-8 lg:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start">
            <div className="sm:col-span-4 pb-3.5 border-b border-[#DFE1E4] sm:pb-0 sm:border-b-0 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <div className="flex items-center gap-3 sm:block sm:space-y-3">
                <ReviewerAvatar initials="RK" tone="orange" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-base font-bold text-[#191919] leading-snug">
                    Rami Khoury
                  </p>
                  <p className="text-xs text-[#5F6367]">Palm Jumeirah</p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 sm:block sm:pt-1 sm:space-y-1">
                <FiveStars />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  09 Sep 2026
                </time>
              </div>
            </div>

            <div className="sm:col-span-8 space-y-2.5 sm:space-y-3">
              <QuoteMarkIcon className="w-6 h-4 sm:w-7 sm:h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.68] sm:leading-[1.7] text-[#191919]">
                Booked them for a frond villa move on Palm Jumeirah, including
                an upright piano and outdoor dining set. Security paperwork was
                sent ahead of time and the crew worked calmly all day.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
