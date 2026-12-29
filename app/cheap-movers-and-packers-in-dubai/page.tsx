import Link from "next/link";
import heroImg from "@/public/images/cheap-movers-dubai-studio-boxes-van.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { buildPageMetadata } from "@/lib/site";
import {
  TagIcon,
  ClipboardIcon,
  BoxIcon,
  ShieldIcon,
  CheckIcon,
} from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Cheap Movers and Packers in Dubai | From AED 683",
  description:
    "Cheap movers and packers in Dubai with clear starting prices from AED 683. See what changes the cost, where to save and which cheap quotes to avoid.",
  canonical:
    "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/cheap-movers-dubai-studio-boxes-van.webp",
  ogImageAlt:
    "Two movers carry labelled boxes from a small studio flat past a neat stack ready for the truck",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai",
      name: "Cheap Movers and Packers in Dubai | From AED 683",
      description:
        "Cheap movers and packers in Dubai with clear starting prices from AED 683. See what changes the cost, where to save and which cheap quotes to avoid.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/cheap-movers-dubai-studio-boxes-van.webp",
        caption:
          "Two movers carry labelled boxes from a small studio flat past a neat stack ready for the truck",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#service",
      name: "Cheap Movers and Packers in Dubai",
      serviceType: "Budget Moving",
      url: "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai",
      description:
        "Cheap movers and packers in Dubai with clear starting prices from AED 683. See what changes the cost, where to save and which cheap quotes to avoid.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/cheap-movers-dubai-studio-boxes-van.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://newdoormoversandpackers.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cheap Movers and Packers in Dubai",
          item: "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I find cheap movers I can trust?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Get two or three written quotes for the same list of items. Compare what is included, not just the total. Then call each company and see how clearly it answers.",
          },
        },
        {
          "@type": "Question",
          name: "What should I check in a cheap moving company?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Check the trade licence, the insurance, the address and the reviews. Ask who will come to your home and whether they work for the company.",
          },
        },
        {
          "@type": "Question",
          name: "Is it cheaper to pack my own things?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually, yes. Packing takes hours. Do the simple boxes yourself and ask us to do the kitchen and breakables only.",
          },
        },
        {
          "@type": "Question",
          name: "Does a low price include insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NewDoor has insurance, but no cover pays for everything. Boxes you packed yourself may be treated differently from boxes we packed. Ask about this before you confirm.",
          },
        },
        {
          "@type": "Question",
          name: "Which day is the cheapest to move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "There is no fixed cheapest day. A weekday in the middle of the month is normally the easiest to book, and flexible dates give us more ways to help.",
          },
        },
      ],
    },
  ],
};

export default function CheapMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Cheap Movers and Packers in Dubai"
        h1="Cheap Movers and Packers in Dubai With Clear Starting Prices"
        image={heroImg}
        imageAlt="Two movers carry labelled boxes from a small studio flat past a neat stack ready for the truck"
      >
        <p>
          A cheap move is not the one with the lowest number in an advert. It is
          the one where the final bill matches the quote. NewDoor&apos;s cheap
          movers and packers in Dubai give you a starting price, tell you what
          could raise it, and show you which jobs you can do yourself to bring
          it down.
        </p>
      </PageHero>

      {/* Our starting prices */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Our starting prices
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Home
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Starts from
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Studio
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 683
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    1-bedroom apartment
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 998
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    2-bedroom apartment
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 1,418
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3-bedroom apartment
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 2,048
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3-bedroom villa
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 2,468
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    5-bedroom villa
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 3,308
                  </td>
                </tr>
              </tbody>
            </DataTable>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <p className="text-[#191919] leading-relaxed">
              Prices include 5% VAT. A starting price fits a home with a normal
              amount of furniture and easy access. You get your own figure after
              we see your list, your floors and your two addresses.
            </p>
            <p className="font-semibold text-[#191919]">
              Want it today? Send photos on WhatsApp to 054 707 0472.
            </p>
          </div>
        </div>
      </section>

      {/* What decides your moving price */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What decides your moving price
                </h2>
              </div>
              <p>
                Moving rates look confusing until you know what is behind them.
                You are paying for people&apos;s time, a truck, and materials.
                Everything below changes one of those three.
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Volume.</strong> Count
                  large pieces and boxes, not bedrooms.
                </li>
                <li>
                  <strong className="text-[#191919]">Floors and lifts.</strong>{" "}
                  Stairs can double the carrying time.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Distance from door to truck.
                  </strong>{" "}
                  Fifty metres, repeated forty times, is a long walk.
                </li>
                <li>
                  <strong className="text-[#191919]">Heavy items.</strong> A{" "}
                  <Link href="/piano-movers-in-dubai">piano</Link> or a steel
                  safe needs extra people and equipment.
                </li>
                <li>
                  <strong className="text-[#191919]">Packing.</strong> Full
                  packing is the biggest optional cost.
                </li>
                <li>
                  <strong className="text-[#191919]">Date.</strong> The end of
                  the month is busy, and the best slots go early.
                </li>
                <li>
                  <strong className="text-[#191919]">Building rules.</strong> A
                  short lift slot can mean a larger crew.
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={siteVisitImg}
                alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 nd-prose">
            <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
              <h3 className="text-xl font-bold text-[#191919]">
                Local moving prices
              </h3>
              <p>
                For moves inside the city, distance matters very little. Access
                and volume matter a lot. Our{" "}
                <Link href="/local-movers-in-dubai">local movers</Link> page
                explains how to plan a short move well.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
              <h3 className="text-xl font-bold text-[#191919]">
                Long distance moving prices
              </h3>
              <p>
                A move from Dubai to another emirate adds driving time and fuel.
                The best way to save is to fill one truck properly. Two
                half-empty trips cost far more than one full load. We quote
                these moves one by one.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to spend less without taking risks — Dark band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <BoxIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
              Ways to spend less without taking risks
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-6 nd-prose-dark">
              <ol className="space-y-3.5 list-none pl-0">
                <li className="bg-[#242424] border border-[#333333] border-l-2 border-l-[#FFAD2B] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>
                    <strong className="text-white">
                      Clear out before you ask for a quote.
                    </strong>{" "}
                    Sell, donate or give away. You do not pay to move what you
                    no longer own.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    <strong className="text-white">
                      Pack the easy things.
                    </strong>{" "}
                    Clothes, books, toys and linen are safe to do yourself.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>
                    <strong className="text-white">
                      Leave the difficult things.
                    </strong>{" "}
                    Glass, screens and large wardrobes cost more to replace than
                    to pack.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    4
                  </span>
                  <span>
                    <strong className="text-white">
                      Move midweek and mid-month.
                    </strong>{" "}
                    You will have more choice of dates and times.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    5
                  </span>
                  <span>
                    <strong className="text-white">
                      Take beds apart in advance
                    </strong>{" "}
                    if you are confident with tools. Keep the bolts in a bag.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    6
                  </span>
                  <span>
                    <strong className="text-white">
                      Reserve parking and the lift.
                    </strong>{" "}
                    It costs little and saves the most time.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    7
                  </span>
                  <span>
                    <strong className="text-white">Be ready.</strong> When the
                    crew waits for you to finish packing, you are paying for the
                    waiting.
                  </span>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-4 flex items-start gap-3">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    8
                  </span>
                  <span>
                    <strong className="text-white">
                      Use soft items as padding.
                    </strong>{" "}
                    Towels and blankets work well around kitchen boxes.
                  </span>
                </li>
              </ol>

              <p className="text-[#E5E7E9]">
                For one or two items, do not book a full move. Our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                can quote for the pieces alone.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={packingImg}
                alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Where a cheap quote goes wrong, What you still get & How payment works */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Where a cheap quote goes wrong
                </h2>
              </div>
              <p>
                Be careful when a price is far below the others. Check for these
                gaps:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  The quote covers transport only, and dismantling is extra.
                </li>
                <li>
                  The truck is too small, so there is a second trip to pay for.
                </li>
                <li>Packing materials are charged by the roll at the end.</li>
                <li>
                  Nobody asked about your lift, your floor or your
                  building&apos;s permit.
                </li>
                <li>There is nothing in writing.</li>
              </ul>
              <p>
                A quote should say what is included, how many people are coming,
                which vehicle, and what would change the price. If it does not,
                ask. An affordable mover has no reason to hide the details.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                    <CheckIcon className="w-5 h-5" />
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                    What you still get at our lowest price
                  </h2>
                </div>
                <p>
                  The basic service covers a crew, a truck, loading, transport
                  and unloading, with furniture protected by blankets. Packing,
                  dismantling, unpacking and fittings such as TV mounting are
                  added only if you want them.
                </p>
                <p>
                  What does not change is the care. We do not leave out blankets
                  to save money, and we do not overload a truck. NewDoor has a
                  trade licence and insurance, and has been moving homes since
                  2012.
                </p>
              </div>

              <div className="border-l-4 border-[#191919] pl-6 space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How payment works
                </h2>
                <p>
                  You receive a quote before the move, and the total is agreed
                  before we begin. If the job changes on the day, for example
                  because there is another room to pack, we agree the extra cost
                  first. We accept cash and company bank cheques. If you need to
                  cancel or change the date, tell us early, because a fee can
                  apply at short notice.
                </p>
                <p>
                  There are also jobs we turn down, at any price. We do not
                  carry dangerous or illegal goods, and we stop work if a
                  staircase, a balcony or a load is not safe for the crew.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about affordable moving
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="How do I find cheap movers I can trust?"
              defaultOpen
            >
              <p>
                Get two or three written quotes for the same list of items.
                Compare what is included, not just the total. Then call each
                company and see how clearly it answers.
              </p>
            </FaqItem>
            <FaqItem question="What should I check in a cheap moving company?">
              <p>
                Check the trade licence, the insurance, the address and the
                reviews. Ask who will come to your home and whether they work
                for the company.
              </p>
            </FaqItem>
            <FaqItem question="Is it cheaper to pack my own things?">
              <p>
                Usually, yes. Packing takes hours. Do the simple boxes yourself
                and ask us to do the kitchen and breakables only.
              </p>
            </FaqItem>
            <FaqItem question="Does a low price include insurance?">
              <p>
                NewDoor has insurance, but no cover pays for everything. Boxes
                you packed yourself may be treated differently from boxes we
                packed. Ask about this before you confirm.
              </p>
            </FaqItem>
            <FaqItem question="Which day is the cheapest to move?">
              <p>
                There is no fixed cheapest day. A weekday in the middle of the
                month is normally the easiest to book, and flexible dates give
                us more ways to help.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from cheap movers and packers in Dubai"
        idPrefix="cheap-quote"
        submitLabel="Send your list for a quote"
      >
        <p>
          Tell us your budget as well as your list. We will say honestly what it
          covers and what you could do yourself. Call 054 707 0472 or{" "}
          <Link href="/contact-us">send your list for a quote</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
