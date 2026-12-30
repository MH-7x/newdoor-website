import {
  ArrowLeftIcon,
  ArrowRightIcon,
  QuoteMarkIcon,
  StarIcon,
} from "@/components/Icons";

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

function InitialsAvatar({
  initials,
  variant = "charcoal",
  size = "md",
}: {
  initials: string;
  variant?: "charcoal" | "orange" | "stone" | "sand";
  size?: "md" | "lg";
}) {
  const sizeClass =
    size === "lg"
      ? "w-14 h-14 text-base"
      : "w-11 h-11 text-sm";

  const toneClass =
    variant === "orange"
      ? "bg-[#FFAD2B] text-[#191919] border border-[#E8991A]"
      : variant === "stone"
        ? "bg-[#E9EBEF] text-[#191919] border border-[#D4D7DC]"
        : variant === "sand"
          ? "bg-[#FDF6E9] text-[#191919] border border-[#EBD5B0]"
          : "bg-[#191919] text-white border border-[#2E2E2E]";

  return (
    <span
      aria-hidden="true"
      className={`${sizeClass} ${toneClass} rounded-full inline-flex items-center justify-center font-[family-name:var(--font-heading)] font-bold tracking-tight shrink-0 select-none`}
    >
      {initials}
    </span>
  );
}

function PortraitAvatar({
  bgClass = "bg-[#191919] text-[#FFAD2B]",
}: {
  bgClass?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0 overflow-hidden border border-[#DFE1E4] ${bgClass}`}
    >
      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
        <circle cx="20" cy="15.5" r="6" fill="currentColor" />
        <path
          d="M8.5 35.5c1.6-6.2 6.1-9.5 11.5-9.5s9.9 3.3 11.5 9.5"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}

/* ============================================================================
   VARIANT 1 — Editorial Minimalist Quote Rail
   Clean white canvas, soft #F2F2F2 cards, architectural quote mark, circular
   monogram avatars, and non-numbered Prev/Next arrow anchors.
   ============================================================================ */
export function ReviewsVariantOne() {
  return (
    <section
      id="variant-1"
      aria-labelledby="reviews-v1-heading"
      className="py-16 md:py-22 bg-white border-b border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2
              id="reviews-v1-heading"
              className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#191919] leading-tight"
            >
              What Dubai families and offices say after moving day
            </h2>
            <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
              Practical feedback from recent villa, apartment and office moves
              across Dubai — covering arrival times, furniture protection and
              how the crew handled lifts and stairs.
            </p>
          </div>

          <div
            aria-label="Scroll reviews"
            className="flex items-center gap-2 shrink-0"
          >
            <a
              href="#v1-start"
              aria-label="Jump to first reviews"
              className="inline-flex items-center justify-center w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] hover:bg-[#191919] hover:text-white hover:border-[#191919] transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </a>
            <a
              href="#v1-end"
              aria-label="Jump to more reviews"
              className="inline-flex items-center justify-center w-12 h-12 bg-[#FFAD2B] border border-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel — Variant 1"
          className="nd-scroll-rail flex gap-5 overflow-x-auto pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="v1-start"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-[#F2F2F2] border border-[#DFE1E4] p-7 flex flex-col justify-between gap-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <QuoteMarkIcon className="w-6 h-5 text-[#FFAD2B]" />
              </div>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
            </div>
            <div className="pt-5 border-t border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="TA" variant="charcoal" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Tariq Al Mansoori
                  </p>
                  <p className="text-xs text-[#5F6367] truncate">
                    Arabian Ranches
                  </p>
                </div>
              </div>
              <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                14 Nov 2026
              </time>
            </div>
          </article>

          {/* Review 2 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-[#F2F2F2] border border-[#DFE1E4] p-7 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <QuoteMarkIcon className="w-6 h-5 text-[#FFAD2B]" />
              </div>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
            </div>
            <div className="pt-5 border-t border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="PM" variant="orange" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Priya Menon
                  </p>
                  <p className="text-xs text-[#5F6367] truncate">JVC</p>
                </div>
              </div>
              <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                29 Oct 2026
              </time>
            </div>
          </article>

          {/* Review 3 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-[#F2F2F2] border border-[#DFE1E4] p-7 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <QuoteMarkIcon className="w-6 h-5 text-[#FFAD2B]" />
              </div>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
            </div>
            <div className="pt-5 border-t border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="JW" variant="charcoal" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    James Whitaker
                  </p>
                  <p className="text-xs text-[#5F6367] truncate">
                    Business Bay
                  </p>
                </div>
              </div>
              <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                18 Oct 2026
              </time>
            </div>
          </article>

          {/* Review 4 */}
          <article
            id="v1-end"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-[#F2F2F2] border border-[#DFE1E4] p-7 flex flex-col justify-between gap-7"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <QuoteMarkIcon className="w-6 h-5 text-[#FFAD2B]" />
              </div>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
            </div>
            <div className="pt-5 border-t border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="FA" variant="orange" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Fatima Al Suwaidi
                  </p>
                  <p className="text-xs text-[#5F6367] truncate">Al Warqa</p>
                </div>
              </div>
              <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                04 Oct 2026
              </time>
            </div>
          </article>

          {/* Review 5 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-[#F2F2F2] border border-[#DFE1E4] p-7 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <QuoteMarkIcon className="w-6 h-5 text-[#FFAD2B]" />
              </div>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
            </div>
            <div className="pt-5 border-t border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="NH" variant="charcoal" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Nadia Haddad
                  </p>
                  <p className="text-xs text-[#5F6367] truncate">Mira, Reem</p>
                </div>
              </div>
              <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                22 Sep 2026
              </time>
            </div>
          </article>

          {/* Review 6 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-[#F2F2F2] border border-[#DFE1E4] p-7 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <FiveStars tone="light" />
                <QuoteMarkIcon className="w-6 h-5 text-[#FFAD2B]" />
              </div>
              <p className="text-[15px] sm:text-base leading-[1.7] text-[#191919]">
                Booked them for a frond villa move on Palm Jumeirah, including
                an upright piano and outdoor dining set. Security paperwork was
                sent ahead of time and the crew worked calmly all day.
              </p>
            </div>
            <div className="pt-5 border-t border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="RK" variant="orange" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Rami Khoury
                  </p>
                  <p className="text-xs text-[#5F6367] truncate">
                    Palm Jumeirah
                  </p>
                </div>
              </div>
              <time className="text-xs font-medium text-[#5F6367] tabular-nums shrink-0">
                09 Sep 2026
              </time>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   VARIANT 2 — Dark Charcoal Asymmetric Studio Band
   Full-bleed #191919 section with slanted orange roof wash, left intro column,
   arrow links (zero numbers), and elevated dark cards with bold orange avatars.
   ============================================================================ */
export function ReviewsVariantTwo() {
  return (
    <section
      id="variant-2"
      aria-labelledby="reviews-v2-heading"
      className="relative py-16 md:py-24 bg-[#191919] text-white border-t-4 border-[#FFAD2B] border-b border-b-[#2E2E2E] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-44 bg-[#FFAD2B]/8 nd-hero-slant"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h2
                id="reviews-v2-heading"
                className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-white leading-tight"
              >
                Trusted on moving day across Dubai
              </h2>
              <p className="text-base sm:text-[17px] text-[#D0D3D6] leading-relaxed">
                Straightforward notes from homeowners, tenants and office
                managers who booked NewDoor for their move.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2.5">
              <a
                href="#v2-start"
                aria-label="Scroll to start of dark reviews"
                className="inline-flex items-center justify-center w-12 h-12 bg-[#242424] border border-[#383838] text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </a>
              <a
                href="#v2-end"
                aria-label="Scroll to later dark reviews"
                className="inline-flex items-center justify-center w-12 h-12 bg-[#FFAD2B] border border-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors"
              >
                <ArrowRightIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Scroll-Snap Carousel */}
          <div className="lg:col-span-8 min-w-0">
            <div
              tabIndex={0}
              role="region"
              aria-label="Customer reviews carousel — Variant 2"
              className="nd-scroll-rail-dark flex gap-5 overflow-x-auto pb-5 max-w-full"
            >
              {/* Review 1 */}
              <article
                id="v2-start"
                className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[54%] bg-[#242424] border border-[#333333] p-7 flex flex-col justify-between gap-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars tone="dark" />
                    <time className="text-xs text-[#B5B8BB] tabular-nums">
                      14 Nov 2026
                    </time>
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#F0F1F2]">
                    The team visited our four-bedroom villa in Arabian Ranches
                    two days before the move and sent the exact truck size we
                    needed. Every wardrobe screw went into a labelled bag and
                    all four beds were rebuilt before dinner.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#333333] flex items-center gap-3.5">
                  <InitialsAvatar initials="TA" variant="orange" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-white truncate">
                      Tariq Al Mansoori
                    </p>
                    <p className="text-xs text-[#B5B8BB] truncate">
                      Villa move · Arabian Ranches
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 2 */}
              <article className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[54%] bg-[#242424] border border-[#333333] p-7 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars tone="dark" />
                    <time className="text-xs text-[#B5B8BB] tabular-nums">
                      29 Oct 2026
                    </time>
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#F0F1F2]">
                    Our building in JVC District 12 only gave us a four-hour
                    lift slot. NewDoor arrived right at 9am with padded covers,
                    wrapped the kitchen glassware first, and cleared the flat
                    with forty minutes to spare.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#333333] flex items-center gap-3.5">
                  <InitialsAvatar initials="PM" variant="orange" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-white truncate">
                      Priya Menon
                    </p>
                    <p className="text-xs text-[#B5B8BB] truncate">
                      Apartment move · JVC
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 3 */}
              <article className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[54%] bg-[#242424] border border-[#333333] p-7 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars tone="dark" />
                    <time className="text-xs text-[#B5B8BB] tabular-nums">
                      18 Oct 2026
                    </time>
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#F0F1F2]">
                    We moved eighteen workstations between two towers in
                    Business Bay on a Saturday evening. Monitors went into
                    padded crates by desk number, and our staff logged straight
                    in on Monday morning.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#333333] flex items-center gap-3.5">
                  <InitialsAvatar initials="JW" variant="orange" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-white truncate">
                      James Whitaker
                    </p>
                    <p className="text-xs text-[#B5B8BB] truncate">
                      Office move · Business Bay
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 4 */}
              <article
                id="v2-end"
                className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[54%] bg-[#242424] border border-[#333333] p-7 flex flex-col justify-between gap-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars tone="dark" />
                    <time className="text-xs text-[#B5B8BB] tabular-nums">
                      04 Oct 2026
                    </time>
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#F0F1F2]">
                    Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                    written quote matched the final invoice to the dirham,
                    including VAT, curtain rods and a heavy chest freezer.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#333333] flex items-center gap-3.5">
                  <InitialsAvatar initials="FA" variant="orange" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-white truncate">
                      Fatima Al Suwaidi
                    </p>
                    <p className="text-xs text-[#B5B8BB] truncate">
                      Villa move · Al Warqa
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 5 */}
              <article className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[54%] bg-[#242424] border border-[#333333] p-7 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars tone="dark" />
                    <time className="text-xs text-[#B5B8BB] tabular-nums">
                      22 Sep 2026
                    </time>
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#F0F1F2]">
                    Townhouse stairs in Mira are tight on the landing, so I
                    worried about our king headboard and glass dining table.
                    They padded the handrail, dismantled what needed to come
                    apart, and left zero marks on the walls.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#333333] flex items-center gap-3.5">
                  <InitialsAvatar initials="NH" variant="orange" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-white truncate">
                      Nadia Haddad
                    </p>
                    <p className="text-xs text-[#B5B8BB] truncate">
                      Townhouse move · Mira, Reem
                    </p>
                  </div>
                </div>
              </article>

              {/* Review 6 */}
              <article className="snap-start shrink-0 w-[86%] sm:w-[70%] md:w-[54%] bg-[#242424] border border-[#333333] p-7 flex flex-col justify-between gap-7">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <FiveStars tone="dark" />
                    <time className="text-xs text-[#B5B8BB] tabular-nums">
                      09 Sep 2026
                    </time>
                  </div>
                  <p className="text-[15px] sm:text-base leading-[1.7] text-[#F0F1F2]">
                    Booked them for a frond villa move on Palm Jumeirah,
                    including an upright piano and outdoor dining set. Security
                    paperwork was sent ahead of time and the crew worked calmly
                    all day.
                  </p>
                </div>
                <div className="pt-5 border-t border-[#333333] flex items-center gap-3.5">
                  <InitialsAvatar initials="RK" variant="orange" />
                  <div className="min-w-0">
                    <p className="text-[15px] font-bold text-white truncate">
                      Rami Khoury
                    </p>
                    <p className="text-xs text-[#B5B8BB] truncate">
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

/* ============================================================================
   VARIANT 3 — Structured Author-Top Cards
   Light #F2F2F2 band, centered header, crisp white cards with a distinct author
   header bar (avatar, name, date, stars) and orange-bordered quote body.
   ============================================================================ */
export function ReviewsVariantThree() {
  return (
    <section
      id="variant-3"
      aria-labelledby="reviews-v3-heading"
      className="py-16 md:py-22 bg-[#F2F2F2] border-b border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl mx-auto text-center space-y-3">
          <h2
            id="reviews-v3-heading"
            className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#191919] leading-tight"
          >
            Customer reviews from recent moves
          </h2>
          <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
            Read how NewDoor crews handled packing, dismantling, building rules
            and unloading across Dubai communities.
          </p>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel — Variant 3"
          className="nd-scroll-rail flex gap-5 overflow-x-auto pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="v3-start"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] shadow-[0_6px_20px_rgba(25,25,25,0.04)] flex flex-col"
          >
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="TA" variant="stone" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Tariq Al Mansoori
                  </p>
                  <time className="text-xs text-[#5F6367] tabular-nums block">
                    14 Nov 2026
                  </time>
                </div>
              </div>
              <FiveStars tone="light" />
            </div>
            <div className="p-6 flex-1">
              <p className="border-l-2 border-[#FFAD2B] pl-4 text-[15px] leading-[1.7] text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
            </div>
          </article>

          {/* Review 2 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] shadow-[0_6px_20px_rgba(25,25,25,0.04)] flex flex-col">
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="PM" variant="sand" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Priya Menon
                  </p>
                  <time className="text-xs text-[#5F6367] tabular-nums block">
                    29 Oct 2026
                  </time>
                </div>
              </div>
              <FiveStars tone="light" />
            </div>
            <div className="p-6 flex-1">
              <p className="border-l-2 border-[#FFAD2B] pl-4 text-[15px] leading-[1.7] text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
            </div>
          </article>

          {/* Review 3 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] shadow-[0_6px_20px_rgba(25,25,25,0.04)] flex flex-col">
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="JW" variant="stone" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    James Whitaker
                  </p>
                  <time className="text-xs text-[#5F6367] tabular-nums block">
                    18 Oct 2026
                  </time>
                </div>
              </div>
              <FiveStars tone="light" />
            </div>
            <div className="p-6 flex-1">
              <p className="border-l-2 border-[#FFAD2B] pl-4 text-[15px] leading-[1.7] text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
            </div>
          </article>

          {/* Review 4 */}
          <article
            id="v3-end"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] shadow-[0_6px_20px_rgba(25,25,25,0.04)] flex flex-col"
          >
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="FA" variant="sand" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Fatima Al Suwaidi
                  </p>
                  <time className="text-xs text-[#5F6367] tabular-nums block">
                    04 Oct 2026
                  </time>
                </div>
              </div>
              <FiveStars tone="light" />
            </div>
            <div className="p-6 flex-1">
              <p className="border-l-2 border-[#FFAD2B] pl-4 text-[15px] leading-[1.7] text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
            </div>
          </article>

          {/* Review 5 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] shadow-[0_6px_20px_rgba(25,25,25,0.04)] flex flex-col">
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="NH" variant="stone" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Nadia Haddad
                  </p>
                  <time className="text-xs text-[#5F6367] tabular-nums block">
                    22 Sep 2026
                  </time>
                </div>
              </div>
              <FiveStars tone="light" />
            </div>
            <div className="p-6 flex-1">
              <p className="border-l-2 border-[#FFAD2B] pl-4 text-[15px] leading-[1.7] text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
            </div>
          </article>

          {/* Review 6 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#DFE1E4] shadow-[0_6px_20px_rgba(25,25,25,0.04)] flex flex-col">
            <div className="px-6 py-4 bg-[#FAFAFA] border-b border-[#DFE1E4] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <InitialsAvatar initials="RK" variant="sand" />
                <div className="min-w-0">
                  <p className="text-[15px] font-bold text-[#191919] truncate">
                    Rami Khoury
                  </p>
                  <time className="text-xs text-[#5F6367] tabular-nums block">
                    09 Sep 2026
                  </time>
                </div>
              </div>
              <FiveStars tone="light" />
            </div>
            <div className="p-6 flex-1">
              <p className="border-l-2 border-[#FFAD2B] pl-4 text-[15px] leading-[1.7] text-[#191919]">
                Booked them for a frond villa move on Palm Jumeirah, including
                an upright piano and outdoor dining set. Security paperwork was
                sent ahead of time and the crew worked calmly all day.
              </p>
            </div>
          </article>
        </div>

        {/* Minimalist Hairline Bar Controls (zero numbers) */}
        <div
          aria-label="Scroll review rail"
          className="flex items-center justify-center gap-3"
        >
          <a
            href="#v3-start"
            aria-label="View first set of reviews"
            className="w-12 h-2 bg-[#191919] hover:bg-[#FFAD2B] transition-colors block"
          />
          <a
            href="#v3-end"
            aria-label="View next set of reviews"
            className="w-12 h-2 bg-[#C8CCD0] hover:bg-[#FFAD2B] transition-colors block"
          />
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   VARIANT 4 — Wide Editorial Spotlight Rail
   Generous magazine-width cards with dedicated left reviewer identity column
   (large avatar, name, stars, date) and larger quote typography on the right.
   ============================================================================ */
export function ReviewsVariantFour() {
  return (
    <section
      id="variant-4"
      aria-labelledby="reviews-v4-heading"
      className="py-16 md:py-22 bg-white border-b border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2
              id="reviews-v4-heading"
              className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#191919] leading-tight"
            >
              Real notes from customers we moved
            </h2>
            <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
              Every move is judged by how calmly the day runs and how carefully
              furniture arrives at the new address.
            </p>
          </div>

          <div
            aria-label="Scroll spotlight reviews"
            className="flex items-center gap-2 shrink-0"
          >
            <a
              href="#v4-start"
              aria-label="Scroll to first spotlight review"
              className="inline-flex items-center justify-center w-12 h-12 bg-white border border-[#191919] text-[#191919] hover:bg-[#191919] hover:text-white transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </a>
            <a
              href="#v4-mid"
              aria-label="Scroll to more spotlight reviews"
              className="inline-flex items-center justify-center w-12 h-12 bg-[#191919] border border-[#191919] text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel — Variant 4"
          className="nd-scroll-rail flex gap-6 overflow-x-auto pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="v4-start"
            className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
          >
            <div className="sm:col-span-4 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <InitialsAvatar initials="TA" variant="charcoal" size="lg" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#191919]">
                  Tariq Al Mansoori
                </p>
                <p className="text-xs text-[#5F6367]">Arabian Ranches</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <FiveStars tone="light" />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  14 Nov 2026
                </time>
              </div>
            </div>
            <div className="sm:col-span-8 space-y-3">
              <QuoteMarkIcon className="w-7 h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.7] text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
            </div>
          </article>

          {/* Review 2 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <InitialsAvatar initials="PM" variant="orange" size="lg" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#191919]">
                  Priya Menon
                </p>
                <p className="text-xs text-[#5F6367]">JVC</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <FiveStars tone="light" />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  29 Oct 2026
                </time>
              </div>
            </div>
            <div className="sm:col-span-8 space-y-3">
              <QuoteMarkIcon className="w-7 h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.7] text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
            </div>
          </article>

          {/* Review 3 */}
          <article
            id="v4-mid"
            className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start"
          >
            <div className="sm:col-span-4 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <InitialsAvatar initials="JW" variant="charcoal" size="lg" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#191919]">
                  James Whitaker
                </p>
                <p className="text-xs text-[#5F6367]">Business Bay</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <FiveStars tone="light" />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  18 Oct 2026
                </time>
              </div>
            </div>
            <div className="sm:col-span-8 space-y-3">
              <QuoteMarkIcon className="w-7 h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.7] text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
            </div>
          </article>

          {/* Review 4 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <InitialsAvatar initials="FA" variant="orange" size="lg" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#191919]">
                  Fatima Al Suwaidi
                </p>
                <p className="text-xs text-[#5F6367]">Al Warqa</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <FiveStars tone="light" />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  04 Oct 2026
                </time>
              </div>
            </div>
            <div className="sm:col-span-8 space-y-3">
              <QuoteMarkIcon className="w-7 h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.7] text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
            </div>
          </article>

          {/* Review 5 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <InitialsAvatar initials="NH" variant="charcoal" size="lg" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#191919]">
                  Nadia Haddad
                </p>
                <p className="text-xs text-[#5F6367]">Mira, Reem</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <FiveStars tone="light" />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  22 Sep 2026
                </time>
              </div>
            </div>
            <div className="sm:col-span-8 space-y-3">
              <QuoteMarkIcon className="w-7 h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.7] text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
            </div>
          </article>

          {/* Review 6 */}
          <article className="snap-start shrink-0 w-[90%] sm:w-[82%] lg:w-[62%] bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-4 sm:pr-6 sm:border-r sm:border-[#DFE1E4] space-y-3">
              <InitialsAvatar initials="RK" variant="orange" size="lg" />
              <div className="space-y-0.5">
                <p className="text-base font-bold text-[#191919]">
                  Rami Khoury
                </p>
                <p className="text-xs text-[#5F6367]">Palm Jumeirah</p>
              </div>
              <div className="pt-1 space-y-1.5">
                <FiveStars tone="light" />
                <time className="text-xs text-[#5F6367] tabular-nums block">
                  09 Sep 2026
                </time>
              </div>
            </div>
            <div className="sm:col-span-8 space-y-3">
              <QuoteMarkIcon className="w-7 h-5 text-[#FFAD2B]" />
              <p className="text-base sm:text-[18px] leading-[1.7] text-[#191919]">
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

/* ============================================================================
   VARIANT 5 — Warm Daylight Band with Charcoal-Topped Cards & Vector Avatars
   Subtle warm sand/amber band (#FDF6E9), crisp elevated white cards with dark
   top bar, warm star badge, and clean geometric portrait avatars.
   ============================================================================ */
export function ReviewsVariantFive() {
  return (
    <section
      id="variant-5"
      aria-labelledby="reviews-v5-heading"
      className="py-16 md:py-22 bg-[#FDF6E9] border-b border-[#EEDBB8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2
              id="reviews-v5-heading"
              className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#191919] leading-tight"
            >
              Feedback from homeowners and businesses
            </h2>
            <p className="text-base sm:text-[17px] text-[#5F6367] leading-relaxed">
              Honest impressions from families and teams who moved with NewDoor
              across Dubai and the UAE.
            </p>
          </div>

          <div
            aria-label="Scroll warm review cards"
            className="flex items-center gap-2 shrink-0"
          >
            <a
              href="#v5-start"
              aria-label="Scroll to first feedback cards"
              className="inline-flex items-center justify-center w-12 h-12 bg-white border border-[#E5D3B3] text-[#191919] hover:bg-[#191919] hover:text-white hover:border-[#191919] transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </a>
            <a
              href="#v5-end"
              aria-label="Scroll to more feedback cards"
              className="inline-flex items-center justify-center w-12 h-12 bg-[#191919] border border-[#191919] text-white hover:bg-[#FFAD2B] hover:text-[#191919] hover:border-[#FFAD2B] transition-colors"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-label="Customer reviews carousel — Variant 5"
          className="nd-scroll-rail flex gap-5 overflow-x-auto pb-5 max-w-full"
        >
          {/* Review 1 */}
          <article
            id="v5-start"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#EADBC1] border-t-4 border-t-[#191919] p-6 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.06)] flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center bg-[#FDF6E9] border border-[#EEDBB8] px-2.5 py-1.5">
                  <FiveStars tone="light" />
                </span>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  14 Nov 2026
                </time>
              </div>
              <p className="text-[15px] leading-[1.7] text-[#191919]">
                The team visited our four-bedroom villa in Arabian Ranches two
                days before the move and sent the exact truck size we needed.
                Every wardrobe screw went into a labelled bag and all four beds
                were rebuilt before dinner.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0E6D4] flex items-center gap-3.5">
              <PortraitAvatar bgClass="bg-[#191919] text-[#FFAD2B]" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Tariq Al Mansoori
                </p>
                <p className="text-xs text-[#5F6367] truncate">
                  Arabian Ranches
                </p>
              </div>
            </div>
          </article>

          {/* Review 2 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#EADBC1] border-t-4 border-t-[#191919] p-6 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.06)] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center bg-[#FDF6E9] border border-[#EEDBB8] px-2.5 py-1.5">
                  <FiveStars tone="light" />
                </span>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  29 Oct 2026
                </time>
              </div>
              <p className="text-[15px] leading-[1.7] text-[#191919]">
                Our building in JVC District 12 only gave us a four-hour lift
                slot. NewDoor arrived right at 9am with padded covers, wrapped
                the kitchen glassware first, and cleared the flat with forty
                minutes to spare.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0E6D4] flex items-center gap-3.5">
              <PortraitAvatar bgClass="bg-[#F2F2F2] text-[#191919]" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Priya Menon
                </p>
                <p className="text-xs text-[#5F6367] truncate">JVC</p>
              </div>
            </div>
          </article>

          {/* Review 3 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#EADBC1] border-t-4 border-t-[#191919] p-6 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.06)] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center bg-[#FDF6E9] border border-[#EEDBB8] px-2.5 py-1.5">
                  <FiveStars tone="light" />
                </span>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  18 Oct 2026
                </time>
              </div>
              <p className="text-[15px] leading-[1.7] text-[#191919]">
                We moved eighteen workstations between two towers in Business
                Bay on a Saturday evening. Monitors went into padded crates by
                desk number, and our staff logged straight in on Monday morning.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0E6D4] flex items-center gap-3.5">
              <PortraitAvatar bgClass="bg-[#FFAD2B] text-[#191919]" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  James Whitaker
                </p>
                <p className="text-xs text-[#5F6367] truncate">Business Bay</p>
              </div>
            </div>
          </article>

          {/* Review 4 */}
          <article
            id="v5-end"
            className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#EADBC1] border-t-4 border-t-[#191919] p-6 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.06)] flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center bg-[#FDF6E9] border border-[#EEDBB8] px-2.5 py-1.5">
                  <FiveStars tone="light" />
                </span>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  04 Oct 2026
                </time>
              </div>
              <p className="text-[15px] leading-[1.7] text-[#191919]">
                Moved from Warqa 1 to a five-bedroom villa in Warqa 3. The
                written quote matched the final invoice to the dirham, including
                VAT, curtain rods and a heavy chest freezer.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0E6D4] flex items-center gap-3.5">
              <PortraitAvatar bgClass="bg-[#191919] text-[#FFAD2B]" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Fatima Al Suwaidi
                </p>
                <p className="text-xs text-[#5F6367] truncate">Al Warqa</p>
              </div>
            </div>
          </article>

          {/* Review 5 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#EADBC1] border-t-4 border-t-[#191919] p-6 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.06)] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center bg-[#FDF6E9] border border-[#EEDBB8] px-2.5 py-1.5">
                  <FiveStars tone="light" />
                </span>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  22 Sep 2026
                </time>
              </div>
              <p className="text-[15px] leading-[1.7] text-[#191919]">
                Townhouse stairs in Mira are tight on the landing, so I worried
                about our king headboard and glass dining table. They padded the
                handrail, dismantled what needed to come apart, and left zero
                marks on the walls.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0E6D4] flex items-center gap-3.5">
              <PortraitAvatar bgClass="bg-[#F2F2F2] text-[#191919]" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Nadia Haddad
                </p>
                <p className="text-xs text-[#5F6367] truncate">Mira, Reem</p>
              </div>
            </div>
          </article>

          {/* Review 6 */}
          <article className="snap-start shrink-0 w-[86%] sm:w-[68%] md:w-[46%] lg:w-[calc(33.333%-14px)] bg-white border border-[#EADBC1] border-t-4 border-t-[#191919] p-6 sm:p-7 shadow-[0_10px_28px_rgba(25,25,25,0.06)] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center bg-[#FDF6E9] border border-[#EEDBB8] px-2.5 py-1.5">
                  <FiveStars tone="light" />
                </span>
                <time className="text-xs font-medium text-[#5F6367] tabular-nums">
                  09 Sep 2026
                </time>
              </div>
              <p className="text-[15px] leading-[1.7] text-[#191919]">
                Booked them for a frond villa move on Palm Jumeirah, including
                an upright piano and outdoor dining set. Security paperwork was
                sent ahead of time and the crew worked calmly all day.
              </p>
            </div>
            <div className="pt-4 border-t border-[#F0E6D4] flex items-center gap-3.5">
              <PortraitAvatar bgClass="bg-[#FFAD2B] text-[#191919]" />
              <div className="min-w-0">
                <p className="text-[15px] font-bold text-[#191919] truncate">
                  Rami Khoury
                </p>
                <p className="text-xs text-[#5F6367] truncate">Palm Jumeirah</p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
