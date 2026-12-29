import Link from "next/link";
import heroImg from "@/public/images/remraam-apartment-movers-courtyard-path.webp";
import storageImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ClipboardIcon,
  StorageIcon,
  CompassIcon,
  ApartmentIcon,
  CalendarIcon,
  TruckIcon,
  BoxIcon,
  TagIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Remraam | Moves and Storage",
  description:
    "Movers and packers in Remraam for Al Ramth and Al Thamam flats. Moving out during the building works? See storage, permit and price details.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-remraam",
  ogImage:
    "https://newdoormoversandpackers.com/images/remraam-apartment-movers-courtyard-path.webp",
  ogImageAlt:
    "Movers push a trolley of labelled boxes along a garden path between low-rise apartment blocks in Remraam",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-remraam",
      name: "Movers and Packers in Remraam | Moves and Storage",
      description:
        "Movers and packers in Remraam for Al Ramth and Al Thamam flats. Moving out during the building works? See storage, permit and price details.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/remraam-apartment-movers-courtyard-path.webp",
        caption:
          "Movers push a trolley of labelled boxes along a garden path between low-rise apartment blocks in Remraam",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#service",
      name: "Movers and Packers in Remraam",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-remraam",
      description:
        "Movers and packers in Remraam for Al Ramth and Al Thamam flats. Moving out during the building works? See storage, permit and price details.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Remraam, Dubailand",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/remraam-apartment-movers-courtyard-path.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#breadcrumb",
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
          name: "Movers and Packers in Remraam",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-remraam",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-remraam#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Is every building in Remraam affected by the works?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The news report spoke of parts of the community. Check your own notice or ask community management.",
          },
        },
        {
          "@type": "Question",
          name: "Can you store my furniture until I return?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, at our partner's facility. Tell us the expected length, and ask about the terms for a longer stay.",
          },
        },
        {
          "@type": "Question",
          name: "Will you bring everything back later?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Keep our inventory and contact us about a month before your return date.",
          },
        },
        {
          "@type": "Question",
          name: "Do you give an invoice?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, with the services listed. Ask for it at the time of booking if you need it for a claim.",
          },
        },
        {
          "@type": "Question",
          name: "Can you help at short notice?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes, if a crew is free and the permit is ready. Call us instead of writing.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also move people into Remraam?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Ask your agent if the building is open and has a valid move-in process.",
          },
        },
      ],
    },
  ],
};

export default function RemraamMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Remraam"
        h1="Movers and Packers in Remraam for Apartments and Temporary Moves"
        image={heroImg}
        imageAlt="Movers push a trolley of labelled boxes along a garden path between low-rise apartment blocks in Remraam"
      >
        <p>
          Moves in Remraam come in two kinds in 2026. Some residents have been
          asked to leave for building works and hope to come back. Others are
          simply changing flats. NewDoor&apos;s movers and packers in Remraam
          help with both, and with the storage in between.
        </p>
        <p className="font-semibold text-[#191919]">
          Send your building number to 054 707 0472 and we will reply with a
          free quote.
        </p>
      </PageHero>

      {/* If your building is part of the works */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                If your building is part of the works
              </h2>
            </div>
            <p>
              In June 2026, Khaleej Times reported that Dubai Holding Community
              Management was asking residents in parts of Remraam to vacate for
              a preventive repair programme. According to that report, people
              would leave in phases from 1 July 2026, for about 16 to 20 months.
              It also mentioned rent compensation and a relocation allowance,
              from AED 7,000 for a studio to AED 16,000 for a three-bedroom
              flat.
            </p>
            <p>
              We are a moving company and not part of that programme. Your own
              notice is the document that counts. Before you book anything, find
              these points in it:
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Is your building included, and what is your exit date?</li>
              <li>
                When is the allowance paid, and which receipts are needed?
              </li>
              <li>Must the flat be completely empty?</li>
              <li>Who gives the exit permit and signs the clearance?</li>
              <li>
                What happens to fitted items, such as curtains and wall units?
              </li>
            </ol>
            <p className="font-semibold text-[#191919]">
              Ask us for a detailed quote and invoice, so that you have clear
              papers for your file.
            </p>
          </div>
        </div>
      </section>

      {/* Storage and movers in Remraam: three ways to do it */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Storage and movers in Remraam: three ways to do it
              </h2>
            </div>
            <p>
              A move for a year and a half is neither short nor permanent.
              Storage and movers in Remraam can be combined in different ways.
            </p>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Plan
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Good for
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What happens
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Take everything
                </td>
                <td className="px-4 py-3.5">
                  You have rented a similar flat
                </td>
                <td className="px-4 py-3.5">
                  One normal move now and one later
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Store everything
                </td>
                <td className="px-4 py-3.5">
                  You are going to a furnished place or to family
                </td>
                <td className="px-4 py-3.5">
                  We pack for storage and keep a full list
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Half and half
                </td>
                <td className="px-4 py-3.5">The temporary flat is smaller</td>
                <td className="px-4 py-3.5">
                  Daily furniture goes with you, the rest is stored
                </td>
              </tr>
            </tbody>
          </DataTable>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-6">
              <ContentImage
                src={storageImg}
                alt="Wrapped sofas, stacked boxes and covered chairs arranged on pallets in a clean indoor storage unit"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="lg:col-span-6 space-y-4 nd-prose">
              <p>
                Our partner&apos;s facility has CCTV, climate control and fire
                protection. For a long stay, furniture must be clean and
                completely dry, and mattresses need covers that can breathe.
                Appliances should stand open for a day before we wrap them.
              </p>
              <p>
                Ask for the monthly rate, the insurance terms and the notice
                period in writing. More answers are on the{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Al Ramth and Al Thamam + Apartment movers in Remraam */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Al Ramth and Al Thamam
              </h2>
            </div>
            <p>
              Remraam has two main neighbourhoods, Al Ramth and Al Thamam.
              Low-rise apartment blocks stand around gardens and pools, with
              underground parking below. Homes go from studios to three
              bedrooms.
            </p>
            <p>
              Building numbers matter, because the blocks look very similar. For
              the crew, the important detail is the distance between your
              entrance and the nearest place where a truck may stop. In a
              courtyard layout this can be a long walk with a sofa.
            </p>
            <p className="font-semibold text-[#191919]">
              That is why we ask for a short video from your front door to the
              road. It decides the number of people and trolleys.
            </p>
          </div>

          <div className="bg-[#191919] text-[#D0D3D6] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Apartment movers in Remraam: the day in order
              </h2>
            </div>
            <p>
              Apartment movers in Remraam cannot bring the truck into the
              underground car park, so the route goes through the lobby or along
              the garden path.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">First,</strong> we cover the lift
                and the corners in the corridor.
              </li>
              <li>
                <strong className="text-white">Second,</strong> boxes go down in
                groups of five or six on trolleys.
              </li>
              <li>
                <strong className="text-white">Third,</strong> beds, sofas and
                tables follow, wrapped in blankets.
              </li>
              <li>
                <strong className="text-white">Fourth,</strong> the fridge and
                washing machine leave last.
              </li>
              <li>
                <strong className="text-white">Finally,</strong> you and the
                team leader open every cupboard and the balcony store.
              </li>
            </ul>
            <p>
              For a packed two-bedroom flat, this is normally a one-day job,
              including the trip to another part of Dubai.
            </p>
          </div>
        </div>
      </section>

      {/* Permits + House shifting to a new area */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permits for moving in and out
              </h2>
            </div>
            <p>
              Dubai Holding Community Management runs Remraam. Its rules say
              that you need approval for moving in and also for moving out.
              Requests are made at least three days ahead, and removal work
              takes place from Monday to Saturday during the day. The website
              gives 10am to 5pm for leaving.
            </p>
            <p>
              For a move-out, these things can slow you down: unpaid fees,
              missing access cards, and power or cooling accounts that are still
              open. Clear them in the same week that you book the truck.
            </p>
            <p>
              When a whole building leaves at the same time, lifts and permits
              are in demand. Choose your slot early, and avoid the last two days
              before the deadline if you can.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in Remraam to a new area
              </h2>
            </div>
            <p>
              If you want to keep the same school and the same way to work, look
              at places nearby. House shifting in Remraam often leads to{" "}
              <Link href="/movers-and-packers-in-mira">Mira</Link>,{" "}
              <Link href="/movers-and-packers-in-damac-hills-2">
                Damac Hills 2
              </Link>
              , <Link href="/movers-and-packers-in-motor-city">Motor City</Link>{" "}
              or other parts of{" "}
              <Link href="/movers-and-packers-in-dubailand">Dubailand</Link>.
            </p>
            <p>
              Think about the way back too. Keep the furniture list, the photos
              and the bag with the original screws. If you return, the same list
              makes the second move quicker and cheaper.
            </p>
            <p>
              Do not buy large furniture for the temporary home. Your old pieces
              fit your old flat, and you may soon need the space.
            </p>
          </div>
        </div>
      </section>

      {/* Cheap movers + Prices */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BoxIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Cheap movers in Remraam: keeping two moves affordable
                </h2>
              </div>
              <p>
                People who have to move twice look closely at the price, and
                they should. When you compare cheap movers in Remraam, ask for
                both parts at once: the way out, the storage and the way back.
              </p>
              <p className="font-semibold text-[#191919]">
                Ways to spend less:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Pack clothes, books, toys and linen by yourself.</li>
                <li>
                  Ask neighbours with the same date to share information about
                  lifts and slots.
                </li>
                <li>Give away what you have not used for a year.</li>
                <li>
                  Choose the first or second week of the month, and a weekday.
                </li>
                <li>
                  Leave flat-pack wardrobes that are already loose. They may not
                  survive two more moves.
                </li>
              </ul>
              <p>
                You can find more in our{" "}
                <Link href="/cheap-movers-and-packers-in-dubai">
                  guide to cheaper moves
                </Link>
                .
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

          <div className="pt-8 border-t border-[#DFE1E4] max-w-4xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices
              </h2>
            </div>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Flat
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Starting price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Studio
                  </td>
                  <td className="px-4 py-3.5">AED 683</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    One bedroom, about 760 sq ft
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two bedrooms, about 1,200 sq ft or more
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three bedrooms
                  </td>
                  <td className="px-4 py-3.5">AED 2,048</td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. Storage is charged separately. Full
              packing, a long walk to the truck and a distant new address raise
              the figure. We put every part in the quote, so you can compare it
              with your allowance.
            </p>
            <p className="font-semibold text-[#191919]">
              If you have a leaving date from your building, send it to 054 707
              0472 and we will price the move around it.
            </p>
          </div>
        </div>
      </section>

      {/* Dark checklist band: A list for people leaving for a long time */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ClipboardIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              A list for people leaving for a long time
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Documents:</strong> notice,
                tenancy contract, permit, receipts and photos of the empty flat.
              </p>
            </div>
            <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Accounts:</strong> electricity
                and water, cooling, internet, parcel addresses and school
                transport.
              </p>
            </div>
            <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">The flat:</strong> close the
                water valves if you are told to, empty the freezer, and remove
                food from every cupboard.
              </p>
            </div>
            <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">With you:</strong> passports,
                medicine, chargers, work computer, school books and one week of
                clothes.
              </p>
            </div>
            <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6 md:col-span-2 lg:col-span-2">
              <p>
                <strong className="text-white">Not in storage:</strong> food,
                plants, perfume in large amounts, batteries, paint and anything
                alive.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who you are dealing with */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Who you are dealing with
              </h2>
            </div>
            <p>
              NewDoor has moved homes in Dubai since 2012 from its base in Al
              Quoz. We have our own trucks and more than ten workers, along with
              a trade licence and insurance. Movers in Remraam may be busy while
              the works continue. A company that is honest about its next free
              day is more useful than one that says yes to everything.
            </p>
            <p>
              A moving company in Remraam should be able to handle both halves
              of your plan: the move out now and the move back later. Our local
              movers, house movers and furniture movers can be booked separately
              if you only need one part.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Remraam
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Is every building in Remraam affected by the works?"
              defaultOpen
            >
              <p>
                No. The news report spoke of parts of the community. Check your
                own notice or ask community management.
              </p>
            </FaqItem>
            <FaqItem question="Can you store my furniture until I return?">
              <p>
                Yes, at our partner&apos;s facility. Tell us the expected
                length, and ask about the terms for a longer stay.
              </p>
            </FaqItem>
            <FaqItem question="Will you bring everything back later?">
              <p>
                Yes. Keep our inventory and contact us about a month before your
                return date.
              </p>
            </FaqItem>
            <FaqItem question="Do you give an invoice?">
              <p>
                Yes, with the services listed. Ask for it at the time of booking
                if you need it for a claim.
              </p>
            </FaqItem>
            <FaqItem question="Can you help at short notice?">
              <p>
                Sometimes, if a crew is free and the permit is ready. Call us
                instead of writing.
              </p>
            </FaqItem>
            <FaqItem question="Do you also move people into Remraam?">
              <p>
                Yes. Ask your agent if the building is open and has a valid
                move-in process.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Talk to movers and packers in Remraam"
        idPrefix="remraam-quote"
        submitLabel="Send us the details"
      >
        <p>
          Tell us your building, your exit date and if you need storage. Call or
          WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">send us the details</Link>, and we will
          suggest the plan with the fewest trips.
        </p>
      </QuoteSection>
    </>
  );
}
