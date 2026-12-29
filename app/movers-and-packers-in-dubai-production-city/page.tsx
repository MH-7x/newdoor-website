import Link from "next/link";
import heroImg from "@/public/images/dubai-production-city-office-movers-crates.webp";
import officeImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  OfficeIcon,
  ClipboardIcon,
  ApartmentIcon,
  CalendarIcon,
  TruckIcon,
  WrenchIcon,
  TagIcon,
  StorageIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Dubai Production City (IMPZ)",
  description:
    "Movers and packers in Dubai Production City for flats, offices and studios. Permits, printing equipment, lifts and same-day options explained.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city",
  ogImage:
    "https://newdoormoversandpackers.com/images/dubai-production-city-office-movers-crates.webp",
  ogImageAlt:
    "Movers wheel labelled crates and a wrapped printer out of a low office building in Dubai Production City",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city",
      name: "Movers and Packers in Dubai Production City (IMPZ)",
      description:
        "Movers and packers in Dubai Production City for flats, offices and studios. Permits, printing equipment, lifts and same-day options explained.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/dubai-production-city-office-movers-crates.webp",
        caption:
          "Movers wheel labelled crates and a wrapped printer out of a low office building in Dubai Production City",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#service",
      name: "Movers and Packers in Dubai Production City",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city",
      description:
        "Movers and packers in Dubai Production City for flats, offices and studios. Permits, printing equipment, lifts and same-day options explained.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Dubai Production City (IMPZ)",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/dubai-production-city-office-movers-crates.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#breadcrumb",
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
          name: "Movers and Packers in Dubai Production City",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-production-city#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you move our studio at night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if the building and the community allow it. Bring us the written approval before we confirm the crew.",
          },
        },
        {
          "@type": "Question",
          name: "Do you disconnect servers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We move them, but your IT person should shut them down, label the cables and start them again.",
          },
        },
        {
          "@type": "Question",
          name: "Is one truck enough for a small office?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For five or six desks, usually. Paper stock and archives are heavy, so tell us how many shelves you have.",
          },
        },
        {
          "@type": "Question",
          name: "Do you serve Centrium Towers and Lakeside?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, and the other residential buildings in the district too.",
          },
        },
        {
          "@type": "Question",
          name: "Can I store office furniture for a few months?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We wrap and list it, and the partner facility keeps it until the new office is ready.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move media equipment to other emirates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, anywhere in the UAE. We do not take goods abroad.",
          },
        },
      ],
    },
  ],
};

export default function DubaiProductionCityMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Dubai Production City"
        h1="Movers and Packers in Dubai Production City for Homes and Offices"
        image={heroImg}
        imageAlt="Movers wheel labelled crates and a wrapped printer out of a low office building in Dubai Production City"
      >
        <p>
          In this district a print studio, a design office and a family of four
          can share the same street. NewDoor&apos;s movers and packers in Dubai
          Production City move all three, with different tools and at different
          hours.
        </p>
        <p className="font-semibold text-[#191919]">
          For a free quote, call 054 707 0472 and tell us if it is a home or a
          business.
        </p>
      </PageHero>

      {/* IMPZ, Production City, same place */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 lg:p-10 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                IMPZ, Production City, same place
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1 leading-relaxed">
              <p>
                The area opened as the International Media Production Zone, and
                many people still say IMPZ. If your contract uses one name and
                your map uses the other, nothing is wrong. Movers in IMPZ and
                movers in Dubai Production City are looking for the same roads.
              </p>
              <p>
                It sits beside Sheikh Mohammed bin Zayed Road, with Al Khail
                Road also within easy reach. Apartments are in mid-rise
                buildings such as Lakeside, Centrium Towers and Lago Vista.
                Offices, warehouses and media companies fill the rest.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Office movers in Dubai Production City */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <OfficeIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Office movers in Dubai Production City
                </h2>
              </div>
              <p>
                A media company has things that ordinary offices do not: large
                printers, plotters, paper stock, camera cases, sound panels,
                editing desks and servers full of client work.
              </p>
              <p className="font-semibold text-[#191919]">
                Our office movers in Dubai Production City prepare a list by
                category before giving a price:
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={officeImg}
                alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Item
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Preparation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Large printer or plotter
                </td>
                <td className="px-4 py-3.5">
                  Ask the supplier to lock moving parts and drain or secure the
                  ink. We pad and move the body
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Paper stock
                </td>
                <td className="px-4 py-3.5">
                  Kept flat, wrapped against humidity and loaded over the axle
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Editing stations
                </td>
                <td className="px-4 py-3.5">
                  Each screen, cable set and drive goes into one numbered crate
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Cameras and lenses
                </td>
                <td className="px-4 py-3.5">
                  Travel in their own cases, ideally with your team
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Meeting tables
                </td>
                <td className="px-4 py-3.5">
                  Tops wrapped, legs removed, bolts taped in a marked bag
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Archives
                </td>
                <td className="px-4 py-3.5">
                  Closed boxes with codes, plus a list that stays with you
                </td>
              </tr>
            </tbody>
          </DataTable>

          <div className="space-y-4 text-[#5F6367] nd-prose max-w-4xl">
            <p>
              Very heavy production machines need a specialist with factory
              equipment. If yours is beyond what our tools can do safely, we
              will tell you during the visit.
            </p>
            <p>
              Our{" "}
              <Link href="/office-movers-in-dubai">office moving guide</Link>{" "}
              covers floor plans, IT timing and evening work.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-3 text-[#5F6367] max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#191919]">
                Papers for a business move
              </h3>
            </div>
            <p>
              Your company may need approval from the building, from the
              community manager and, if the licence address changes, from the
              free zone. Start with the licence question. It often takes longer
              than the move. Ask your free zone contact what must be done before
              you hand back the old unit.
            </p>
          </div>
        </div>
      </section>

      {/* Apartment movers in IMPZ */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={hallwayImg}
              alt="Two movers carry sealed cardboard boxes along a bright apartment corridor with floor protection"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4 text-[#5F6367] nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in IMPZ
              </h2>
            </div>
            <p>
              Homes here are mostly studios, one-bedroom and two-bedroom flats
              of roughly 450 to 1,300 square feet. Apartment movers in IMPZ deal
              with three practical points.
            </p>
            <p>
              <strong className="text-[#191919]">Parking.</strong> Most flats
              have one covered space. Visitor parking on the street is limited
              in busy hours, so ask security where a removal truck may wait.
            </p>
            <p>
              <strong className="text-[#191919]">Lifts.</strong> In a mid-rise
              block with a pool and a gym, residents use the lifts all day.
              Reserve one and ask for the pads.
            </p>
            <p>
              <strong className="text-[#191919]">Balconies.</strong> Outdoor
              chairs, plants and storage boxes are easily forgotten. Include
              them in the photos you send.
            </p>
            <p>
              For general advice on tower rules, see{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* The rules + Same day movers */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The rules for moving in or out
              </h2>
            </div>
            <p>
              Dubai Production City is listed by Dubai Holding Community
              Management. According to its rules, residents need a permit before
              moving in and another before moving out. Requests should go in at
              least three days early, and moves are kept to the daytime between
              Monday and Saturday.
            </p>
            <p>
              Removal vehicles should not stay longer than four hours for one
              service. That is plenty for a flat. For an office, we may use two
              shorter visits or a second vehicle.
            </p>
            <p>
              Rules for commercial units can be different, so ask for the hours
              that apply to your building.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Same day movers in IMPZ
              </h2>
            </div>
            <p>
              Same day movers in IMPZ are useful for a few cases: a desk that
              must reach a client event, a fridge sold online, or boxes that
              need to go to storage today. We can often do these when a crew is
              nearby.
            </p>
            <p>
              A complete flat on the same day is less certain. It depends on the
              lift, the permit and how much is already packed. Phone us early in
              the morning. A message sent at three in the afternoon leaves very
              little time.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Step Band: House shifting in IMPZ */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <WrenchIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                House shifting in IMPZ: a plan for people who work from home
              </h2>
            </div>
            <p>
              Many residents are freelancers. They cannot lose two days of work,
              so we pack the workspace last and rebuild it first.
            </p>
          </div>

          <ol className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E] pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B]">
            <li className="py-4 pl-2 text-white">
              The evening before, back up your computer and carry the drive
              yourself.
            </li>
            <li className="py-4 pl-2 text-white">
              Take a photo of every cable while it is still connected.
            </li>
            <li className="py-4 pl-2 text-white">
              We pack bedrooms and kitchen first, while you keep working.
            </li>
            <li className="py-4 pl-2 text-white">
              The desk, chair and screens go into the truck last.
            </li>
            <li className="py-4 pl-2 text-white">
              At the new flat, the desk is standing before the wardrobe is.
            </li>
          </ol>

          <p className="max-w-3xl">
            House shifting in IMPZ planned this way usually costs you one
            afternoon offline. Ask your internet provider to transfer the line a
            week earlier.
          </p>
        </div>
      </section>

      {/* Starting prices + Storage + Working with NewDoor */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Starting prices
                </h2>
              </div>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Studio: from AED 683</li>
                <li>One bedroom: from AED 998</li>
                <li>Two bedrooms: from AED 1,418</li>
                <li>Three bedrooms: from AED 2,048</li>
                <li>Offices: priced after a visit or a video call</li>
              </ul>
              <p>
                Prices include 5% VAT. You receive a list of services with the
                price, so it is clear what the crew will and will not do.
              </p>
              <p className="font-semibold text-[#191919]">
                Moving a flat or a studio space? Call 054 707 0472 and describe
                it in a few words.
              </p>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Storage for stock, sets and furniture
                </h2>
              </div>
              <p>
                Production companies collect things: exhibition stands, props,
                spare chairs, old monitors. Families have cots and suitcases.
                Both can use a partner&apos;s storage facility with climate
                control and CCTV. We make an inventory, move the items in and
                bring them back when you call. Start with the{" "}
                <Link href="/furniture-storage-in-dubai">storage page</Link>,
                and ask about access hours if you need to visit often.
              </p>
            </div>
          </div>

          <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367] max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Working with NewDoor
              </h2>
            </div>
            <p>
              NewDoor has served homes and companies in Dubai since 2012. We
              have our own trucks, a crew of more than ten people, a trade
              licence and insurance. For business moves we agree on one contact
              person on each side. That sounds minor, but it prevents most of
              the confusion when ten colleagues all have an opinion about where
              the sofa goes.
            </p>
            <p>
              We are house movers as well as office movers, so one moving
              company in Dubai Production City can clear your flat and your
              workspace. Furniture movers can also come for a single item, such
              as an editing desk.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Dubai Production City
          </h2>
          <div className="space-y-3">
            <FaqItem question="Can you move our studio at night?" defaultOpen>
              <p>
                Yes, if the building and the community allow it. Bring us the
                written approval before we confirm the crew.
              </p>
            </FaqItem>
            <FaqItem question="Do you disconnect servers?">
              <p>
                We move them, but your IT person should shut them down, label
                the cables and start them again.
              </p>
            </FaqItem>
            <FaqItem question="Is one truck enough for a small office?">
              <p>
                For five or six desks, usually. Paper stock and archives are
                heavy, so tell us how many shelves you have.
              </p>
            </FaqItem>
            <FaqItem question="Do you serve Centrium Towers and Lakeside?">
              <p>
                Yes, and the other residential buildings in the district too.
              </p>
            </FaqItem>
            <FaqItem question="Can I store office furniture for a few months?">
              <p>
                Yes. We wrap and list it, and the partner facility keeps it
                until the new office is ready.
              </p>
            </FaqItem>
            <FaqItem question="Do you move media equipment to other emirates?">
              <p>Yes, anywhere in the UAE. We do not take goods abroad.</p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Also close by */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 text-[#5F6367] nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Also close by</h2>
          <p>
            NewDoor covers{" "}
            <Link href="/movers-and-packers-in-jvc">JVC</Link>,{" "}
            <Link href="/movers-and-packers-in-dubai-sports-city">
              Dubai Sports City
            </Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-jumeirah-golf-estates">
              Jumeirah Golf Estates
            </Link>{" "}
            too.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Arrange movers and packers in Dubai Production City"
        idPrefix="dubai-production-city-quote"
        submitLabel="Arrange your Production City move"
      >
        <p>
          For a home, send the building and floor. For a business, send the
          number of desks and a list of heavy equipment. You can reach us on 054
          707 0472 or{" "}
          <Link href="/contact-us">through the website form</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
