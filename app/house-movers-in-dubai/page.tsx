import Link from "next/link";
import heroImg from "@/public/images/house-movers-dubai-family-living-room.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import kitchenPackingImg from "@/public/images/house-moving-kitchen-packing.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { buildPageMetadata } from "@/lib/site";
import {
  VillaIcon,
  CheckIcon,
  BoxIcon,
  SofaIcon,
  TagIcon,
  CalendarIcon,
  ShieldIcon,
} from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "House Movers and Packers in Dubai | Full Home Moves",
  description:
    "House movers and packers in Dubai for whole-family moves. Get a room-by-room packing plan, clear prices from AED 998 and one team from door to door.",
  canonical: "https://newdoormoversandpackers.com/house-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/house-movers-dubai-family-living-room.webp",
  ogImageAlt:
    "Movers fill labelled boxes in a family living room in Dubai while a wrapped bookcase waits by the door",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/house-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/house-movers-in-dubai",
      name: "House Movers and Packers in Dubai | Full Home Moves",
      description:
        "House movers and packers in Dubai for whole-family moves. Get a room-by-room packing plan, clear prices from AED 998 and one team from door to door.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/house-movers-dubai-family-living-room.webp",
        caption:
          "Movers fill labelled boxes in a family living room in Dubai while a wrapped bookcase waits by the door",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/house-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/house-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id": "https://newdoormoversandpackers.com/house-movers-in-dubai#service",
      name: "House Movers and Packers in Dubai",
      serviceType: "House Moving",
      url: "https://newdoormoversandpackers.com/house-movers-in-dubai",
      description:
        "House movers and packers in Dubai for whole-family moves. Get a room-by-room packing plan, clear prices from AED 998 and one team from door to door.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/house-movers-dubai-family-living-room.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/house-movers-in-dubai#breadcrumb",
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
          name: "House Movers and Packers in Dubai",
          item: "https://newdoormoversandpackers.com/house-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/house-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/house-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does a house move usually take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A one or two-bedroom home normally takes most of a day, including packing. A three-bedroom house often needs one long day, or a packing day and a moving day.",
          },
        },
        {
          "@type": "Question",
          name: "Can I pack my own belongings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Many families pack clothes, books and toys and leave the kitchen, glass and furniture to us. Tell us before the quote so you do not pay for work you are doing yourself.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move valuable or delicate items?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if we know about them. Point out artwork, antiques, crystal and electronics during the visit. Carry cash, jewellery, passports and laptops yourself.",
          },
        },
        {
          "@type": "Question",
          name: "Are there things house movers cannot take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Gas bottles, petrol, paint thinner, fireworks and illegal goods cannot go on the truck. Fresh and frozen food should be used or given away.",
          },
        },
        {
          "@type": "Question",
          name: "Can you help us move to another country?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. We work inside the UAE only. We can move your home to Sharjah, Al Ain, Ras Al Khaimah, Fujairah and other places in the country.",
          },
        },
      ],
    },
  ],
};

export default function HouseMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="House Movers and Packers in Dubai"
        h1="House Movers and Packers in Dubai for the Whole Home"
        image={heroImg}
        imageAlt="Movers fill labelled boxes in a family living room in Dubai while a wrapped bookcase waits by the door"
      >
        <p>
          Moving a house is mostly a planning job. There are school runs, two
          sets of keys, a fridge full of food and a hundred small decisions
          about what goes where. NewDoor&apos;s house movers and packers in
          Dubai take on the packing, lifting and rebuilding, and give you a plan
          so the family can keep living normally until the last day.
        </p>
        <p className="font-semibold text-[#191919]">
          A one-bedroom home starts from AED 998 and a three-bedroom villa from
          AED 2,468. Call 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* Who this service is for & What our house moving services include */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Who this service is for
              </h2>
            </div>
            <p>
              House moving is for complete households: furniture, kitchen,
              clothes, toys, appliances and everything in the cupboards. It
              suits families, couples and housemates who want one team to look
              after the full job.
            </p>
            <p>Some homes need a more specific plan:</p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Several floors, a garden or a gated community: read about{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link>.
              </li>
              <li>
                A tower with a service lift and a loading bay: see{" "}
                <Link href="/apartment-movers-in-dubai">apartment movers</Link>.
              </li>
              <li>
                A short hop to another street or district: our{" "}
                <Link href="/local-movers-in-dubai">local movers</Link> page
                explains quick moves.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              What our house moving services include
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>A free visit or video check of the home before we quote</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Packing materials brought to your door</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Packing of every room, or only the rooms you choose</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Taking apart beds, wardrobes, cots and dining tables</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Loading, transport and unloading with the same team</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Rebuilding furniture and placing it where you want it</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Unpacking, TV mounting, curtain fitting and AC removal if you
                  add them
                </span>
              </li>
            </ul>
            <p className="pt-2 border-t border-[#DFE1E4]">
              As a house moving company we would rather hear about every job in
              advance than find it on the day. If you also need the swing set
              taken down or the baby&apos;s cot rebuilt first, say so when we
              visit.
            </p>
          </div>
        </div>
      </section>

      {/* How a house move is planned — Dark band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
            How a house move is planned
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 space-y-2.5 sm:col-span-2">
                <h3 className="text-xl font-semibold text-white">
                  Step 1: Count what you own
                </h3>
                <p>
                  Walk through the home with your phone and film each room,
                  including open cupboards. Send the video or ask for a visit.
                  This is the best way to avoid a truck that is too small.
                </p>
              </div>
              <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  Step 2: Agree the scope and the price
                </h3>
                <p>
                  We list the jobs, the crew, the vehicle and the hours. You see
                  what is included before you say yes.
                </p>
              </div>
              <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  Step 3: Fix the date around the family
                </h3>
                <p>
                  Think about school days, work, and when each set of keys
                  changes hands. Try to have both homes for at least one
                  overlapping day. It is much easier than handing back one home
                  and entering the next on the same afternoon.
                </p>
              </div>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-xl font-semibold text-white">
                Step 4: Pack in the right order
              </h3>
              <p>
                We start with rooms you use least and finish with bedrooms and
                the kitchen.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-xl font-semibold text-white">
                Step 5: Move and rebuild
              </h3>
              <p>
                Beds go together first, then the dining table and the
                children&apos;s room. Decorations can wait.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-xl font-semibold text-white">
                Step 6: Walk through both homes
              </h3>
              <p>
                Check behind doors, on top of wardrobes, inside the oven and on
                the balcony before you give back the keys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How we pack each part of the house */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <BoxIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              How we pack each part of the house
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <DataTable>
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Part of the home
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      How it is packed
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Kitchen
                    </td>
                    <td className="px-4 py-3.5">
                      Plates on their edge in strong boxes, glasses in divided
                      boxes, knives wrapped and marked
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Bedrooms
                    </td>
                    <td className="px-4 py-3.5">
                      Clothes folded in boxes or moved on hangers, mattresses in
                      covers
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Living room
                    </td>
                    <td className="px-4 py-3.5">
                      Screens in padded wrapping, cables bagged and labelled for
                      each device
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Children&apos;s rooms
                    </td>
                    <td className="px-4 py-3.5">
                      Toys by type, one open bag for the journey
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Bathroom
                    </td>
                    <td className="px-4 py-3.5">
                      Bottles closed with tape and kept upright, medicine
                      carried by you
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Books and files
                    </td>
                    <td className="px-4 py-3.5">
                      Small boxes only, because large ones become too heavy to
                      lift
                    </td>
                  </tr>
                </tbody>
              </DataTable>

              <p>
                Each box carries a room name and a short note, such as
                &quot;Kitchen, daily use&quot;. That small habit saves hours of
                searching in the first week.
              </p>
              <p>
                You can pack your own things if you like. Use new boxes, fill
                the empty space with paper and keep each box light enough for
                one person to lift. If you pack a fragile box yourself, mark it
                and tell the team leader, because we cannot see what is inside.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={kitchenPackingImg}
                alt="A mover wraps plates in paper beside a double-wall box on a kitchen counter"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Heavy furniture and appliances */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={sofaWrapImg}
              alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Heavy furniture and appliances
              </h2>
            </div>
            <p>
              A normal home has five or six pieces that need real care. These
              are the usual ones.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Fridge:</strong> empty and
                defrost it the day before. Leave it standing for a few hours at
                the new home before you switch it on.
              </li>
              <li>
                <strong className="text-[#191919]">Washing machine:</strong>{" "}
                drain the hoses. If you still have the transit bolts, keep them
                ready, since they stop the drum from moving.
              </li>
              <li>
                <strong className="text-[#191919]">Cooker:</strong> have gas
                cookers disconnected by a qualified technician before we arrive.
              </li>
              <li>
                <strong className="text-[#191919]">Wardrobes:</strong> most come
                apart into panels. We bag the fittings and tape the bag to the
                largest panel.
              </li>
              <li>
                <strong className="text-[#191919]">Dining table:</strong> the
                legs come off, and the top is padded and carried on its side.
              </li>
              <li>
                <strong className="text-[#191919]">Sofa bed:</strong> the metal
                frame must be locked shut so it cannot open on the stairs.
              </li>
            </ul>
            <p>
              One item only? Our{" "}
              <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
              can collect a single piece. A piano needs its own equipment, so
              book the <Link href="/piano-movers-in-dubai">piano movers</Link>{" "}
              for that.
            </p>
          </div>
        </div>
      </section>

      {/* House shifting costs & Keeping a household running */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  House shifting costs in Dubai
                </h2>
              </div>
              <DataTable className="border-t-4 border-t-[#FFAD2B]">
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Home
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Starting price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      1-bedroom apartment
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      From AED 998
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      2-bedroom apartment
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      From AED 1,418
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      3-bedroom apartment
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      From AED 2,048
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      3-bedroom villa
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      From AED 2,468
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      5-bedroom villa
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      From AED 3,308
                    </td>
                  </tr>
                </tbody>
              </DataTable>
              <p>
                Prices include 5% VAT. The final figure depends on volume,
                floors, parking, packing and distance. A home where three people
                have lived for eight years costs more to move than the same home
                after one year, simply because there is more in it.
              </p>
              <p>
                Two things reduce the bill most: giving away what you no longer
                use, and packing the easy boxes yourself. You will find more
                ideas on the{" "}
                <Link href="/cheap-movers-and-packers-in-dubai">
                  cheap movers
                </Link>{" "}
                page.
              </p>
              <p className="font-semibold text-[#191919]">
                Tell us your home size and both addresses on 054 707 0472 to get
                your own figure.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Keeping a household running during the move
                </h2>
              </div>
              <p>
                A home relocation affects everyone in the house, so plan for
                people as well as boxes.
              </p>
              <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Children:</strong> let them
                  pack one bag of their own. Ask a friend to look after young
                  children while the heavy pieces are moving.
                </li>
                <li>
                  <strong className="text-[#191919]">Pets:</strong> keep them in
                  a closed room with water, or with a friend. Open doors and
                  lifting crews are stressful for animals.
                </li>
                <li>
                  <strong className="text-[#191919]">Older relatives:</strong>{" "}
                  set up one bedroom at the new home first, with their chair and
                  medicine in place.
                </li>
                <li>
                  <strong className="text-[#191919]">First-night box:</strong>{" "}
                  chargers, kettle, cups, towels, bedding, toilet paper, basic
                  tools and breakfast.
                </li>
              </ul>
              <p>
                If there is a gap between the two homes, your things can wait in{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                at a partner facility.
              </p>
            </div>
          </div>

          {/* Quality checks before we leave */}
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Quality checks before we leave
              </h2>
            </div>
            <p>
              The team leader checks four things with you: the number of boxes,
              the condition of the large furniture, the fittings bags, and the
              walls and doors along the route. If something is wrong, tell us
              straight away and take a photo. It is much easier to solve while
              everyone is still in the room.
            </p>
            <p>
              Our crew has been moving homes since 2012. We hold a trade licence
              and insurance, and we will explain the cover if you ask.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about house moving
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="How long does a house move usually take?"
              defaultOpen
            >
              <p>
                A one or two-bedroom home normally takes most of a day,
                including packing. A three-bedroom house often needs one long
                day, or a packing day and a moving day.
              </p>
            </FaqItem>
            <FaqItem question="Can I pack my own belongings?">
              <p>
                Yes. Many families pack clothes, books and toys and leave the
                kitchen, glass and furniture to us. Tell us before the quote so
                you do not pay for work you are doing yourself.
              </p>
            </FaqItem>
            <FaqItem question="Can you move valuable or delicate items?">
              <p>
                Yes, if we know about them. Point out artwork, antiques, crystal
                and electronics during the visit. Carry cash, jewellery,
                passports and laptops yourself.
              </p>
            </FaqItem>
            <FaqItem question="Are there things house movers cannot take?">
              <p>
                Yes. Gas bottles, petrol, paint thinner, fireworks and illegal
                goods cannot go on the truck. Fresh and frozen food should be
                used or given away.
              </p>
            </FaqItem>
            <FaqItem question="Can you help us move to another country?">
              <p>
                No. We work inside the UAE only. We can move your home to
                Sharjah, Al Ain, Ras Al Khaimah, Fujairah and other places in
                the country.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book house movers and packers in Dubai"
        idPrefix="house-quote"
        submitLabel="Request a house moving quote"
      >
        <p>
          Tell us how many bedrooms you have, where you are going and when the
          keys change hands. Call 054 707 0472 or{" "}
          <Link href="/contact-us">request a house moving quote</Link>, and we
          will arrange a free visit.
        </p>
      </QuoteSection>
    </>
  );
}
