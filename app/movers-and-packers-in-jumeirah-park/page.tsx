import Link from "next/link";
import heroImg from "@/public/images/jumeirah-park-villa-movers-portico.webp";
import wardrobeImg from "@/public/images/wardrobe-dismantling-labelled-fittings.webp";
import gardenImg from "@/public/images/villa-garden-furniture-packing-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  VillaIcon,
  BoxIcon,
  CalendarIcon,
  TruckIcon,
  SofaIcon,
  TagIcon,
  StorageIcon,
  WrenchIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Jumeirah Park | District by District",
  description:
    "Movers and packers in Jumeirah Park for Legacy, Regional and Heritage villas and townhouses. Permit steps, garden packing and clear prices.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park",
  ogImage:
    "https://newdoormoversandpackers.com/images/jumeirah-park-villa-movers-portico.webp",
  ogImageAlt:
    "Movers load boxes from the covered portico of a two-storey family villa in Jumeirah Park, Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park",
      name: "Movers and Packers in Jumeirah Park | District by District",
      description:
        "Movers and packers in Jumeirah Park for Legacy, Regional and Heritage villas and townhouses. Permit steps, garden packing and clear prices.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/jumeirah-park-villa-movers-portico.webp",
        caption:
          "Movers load boxes from the covered portico of a two-storey family villa in Jumeirah Park, Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#service",
      name: "Movers and Packers in Jumeirah Park",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park",
      description:
        "Movers and packers in Jumeirah Park for Legacy, Regional and Heritage villas and townhouses. Permit steps, garden packing and clear prices.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Jumeirah Park",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/jumeirah-park-villa-movers-portico.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#breadcrumb",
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
          name: "Movers and Packers in Jumeirah Park",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-park#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you finish a three-bedroom villa in one day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if the boxes are packed and the permit covers the whole day. With full packing, plan for two.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to tell my neighbours?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is not a rule that we know of, but it helps. The truck will be on the street for a few hours.",
          },
        },
        {
          "@type": "Question",
          name: "Can movers enter on a public holiday?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The community rules exclude public holidays and Sundays.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move children's playhouses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Wooden ones can be moved if they come apart. Take off loose roof parts before the day.",
          },
        },
        {
          "@type": "Question",
          name: "Will you pack the kitchen the evening before?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often we can. Keep out one box with cups, a kettle and breakfast.",
          },
        },
        {
          "@type": "Question",
          name: "Which areas nearby do you serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "JLT, Al Furjan and Emirates Hills, among others.",
          },
        },
      ],
    },
  ],
};

export default function JumeirahParkMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Jumeirah Park"
        h1="Movers and Packers in Jumeirah Park for Villas and Townhouses"
        image={heroImg}
        imageAlt="Movers load boxes from the covered portico of a two-storey family villa in Jumeirah Park, Dubai"
      >
        <p>
          Jumeirah Park is one of the easier places in Dubai for a removal
          truck, if you know which end to enter. NewDoor&apos;s movers and
          packers in Jumeirah Park start with your district number, because it
          tells us the entrance, the likely villa type and how early to come.
        </p>
        <p className="font-semibold text-[#191919]">
          Send that number to 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* Nine districts, three villa styles */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Nine districts, three villa styles
              </h2>
            </div>
            <p>
              The community has nine districts. Homes come in three main styles
              called Legacy, Regional and Heritage. Most have two floors, with
              all bedrooms upstairs.
            </p>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Where
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Typical home
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Size guide
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Districts 1 and 2
                </td>
                <td className="px-4 py-3.5">Five-bedroom villas</td>
                <td className="px-4 py-3.5">About 5,450 to 5,480 sq ft</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Districts 3 and 4
                </td>
                <td className="px-4 py-3.5">Four-bedroom villas</td>
                <td className="px-4 py-3.5">About 4,850 to 5,070 sq ft</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Most other districts
                </td>
                <td className="px-4 py-3.5">Three-bedroom villas</td>
                <td className="px-4 py-3.5">About 3,570 to 4,035 sq ft</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  District 6
                </td>
                <td className="px-4 py-3.5">
                  Jumeirah Park Homes with four bedrooms
                </td>
                <td className="px-4 py-3.5">Depends on the plot</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  District 7
                </td>
                <td className="px-4 py-3.5">
                  Royal Park townhouses with four bedrooms
                </td>
                <td className="px-4 py-3.5">Depends on the type</td>
              </tr>
            </tbody>
          </DataTable>

          <p className="font-semibold text-[#191919] max-w-3xl">
            The style changes the arches and the windows, not the moving plan.
            The number of bedrooms upstairs changes everything.
          </p>
        </div>
      </section>

      {/* Villa movers in Jumeirah Park: the upstairs problem */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Jumeirah Park: the upstairs problem
              </h2>
            </div>
            <p>
              When three, four or five bedrooms are on one floor, nearly all of
              the heavy furniture has to pass one staircase. Villa movers in
              Jumeirah Park should treat that staircase as the most valuable
              hour of the day.
            </p>
            <p className="font-semibold text-[#191919]">How we organise it:</p>
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Two people stay upstairs, dismantle and wrap.</li>
              <li>
                Two people carry, and nobody else uses the stairs during that
                time.
              </li>
              <li>
                One person receives everything in the porch and sorts it by
                room.
              </li>
              <li>
                The truck is loaded only after the first bedroom is complete.
              </li>
            </ol>
            <p>
              This avoids the usual traffic jam, when a mattress coming down
              meets a box going up. Screws for every bed and wardrobe go into a
              bag with the room name.
            </p>
            <p>
              For the general process and more prices, see the{" "}
              <Link href="/villa-movers-in-dubai">villa movers page</Link>.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={wardrobeImg}
              alt="A mover drops screws into a labelled clear bag beside the stacked panels of a dismantled wardrobe"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Use the portico + Permits and hours */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Use the portico
              </h2>
            </div>
            <p>
              Most villas have a covered porch for at least two cars. On moving
              day it is the best room in the house. It is shaded, close to the
              truck and easy to watch.
            </p>
            <p>
              Park your cars somewhere else the evening before. If you are
              packing by yourself, build the box wall here, with heavy cartons
              at the bottom and labels facing out. Do not store anything outside
              your own plot, because community rules do not allow private goods
              in shared areas, even for a short time.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permits and hours
              </h2>
            </div>
            <p>
              Jumeirah Park was developed by Nakheel, and today the community is
              on the list of Dubai Holding Community Management. The published
              rules ask for these things:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                a permit before you move in, requested at least three days ahead
                through the community app
              </li>
              <li>
                a second permit and a clearance before you move out, with three
                working days&apos; notice
              </li>
              <li>daytime work only, Monday to Saturday</li>
              <li>payment by the resident for any damage to shared areas</li>
            </ul>
            <p>
              Have your identity papers, your tenancy certificate or title deed
              and the mover&apos;s details ready before you open the form. We
              send our licence and vehicle papers on request.
            </p>
            <p>
              The exact hours are written slightly differently on the website
              and in the rule book. Follow the ones on your approval.
            </p>
          </div>
        </div>
      </section>

      {/* Dark band: Which way in? */}
      <section className="py-12 md:py-16 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <TruckIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Which way in?
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 border-l-4 border-[#FFAD2B] pl-5 sm:pl-6">
            <p>
              Homes at the northern end are close to Sheikh Zayed Road. For the
              southern districts, Garn Al Sabkha Street and Sheikh Mohammed bin
              Zayed Road are more practical. Trucks may not use Sheikh Zayed
              Road between 6am and 10pm, a rule that began on 1 October 2026, so
              we normally arrive from the other side, even for northern
              addresses.
            </p>
            <p className="text-white font-semibold">
              Tell us about closed gates or roadworks near your street.
              Residents always know first.
            </p>
          </div>
        </div>
      </section>

      {/* Gardens, barbecues and swimming pools */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={gardenImg}
              alt="A mover wraps outdoor chairs and stacks cushions on a villa terrace beside potted plants"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Gardens, barbecues and swimming pools
              </h2>
            </div>
            <p>
              Gardens here are used all winter, and they fill up. Make a
              separate list for outside.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">
                  Dining sets and loungers:
                </strong>{" "}
                cleaned, dried and stacked with padding.
              </li>
              <li>
                <strong className="text-[#191919]">Barbecues:</strong> cold
                and empty, without the gas cylinder.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Trampolines and swings:
                </strong>{" "}
                taken apart, with springs counted into a bag.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Pool toys, covers and robots:
                </strong>{" "}
                rinsed and dried, or they will smell.
              </li>
              <li>
                <strong className="text-[#191919]">Pool chemicals:</strong> not
                in our truck. Give them to the new tenant or a pool company.
              </li>
              <li>
                <strong className="text-[#191919]">Plants in pots:</strong>{" "}
                watered two days earlier and placed near the truck door.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Townhouse movers + House shifting */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Townhouse movers in Jumeirah Park
              </h2>
            </div>
            <p>
              The Royal Park townhouses in District 7 have four bedrooms and
              shared walls. Townhouse movers in Jumeirah Park need to think
              about the neighbours&apos; cars and about noise. We place the
              truck in front of your own home, keep the ramp short and rebuild
              beds with hand tools where possible.
            </p>
            <p>
              Townhouse stairs are often narrower than villa stairs. Send a
              photo of the turn, with a person standing on it for scale.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in Jumeirah Park, from one district to another
              </h2>
            </div>
            <p>
              Plenty of families go from a three-bedroom villa to a four-bedroom
              one without leaving the community. House shifting in Jumeirah Park
              over such a short distance can be spread over two or three days if
              you have both keys.
            </p>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-4 space-y-2">
              <p>
                <strong className="text-[#191919]">Day one:</strong> garage,
                garden and store.
              </p>
              <p>
                <strong className="text-[#191919]">Day two:</strong> kitchen
                boxes and children&apos;s rooms, once school starts.
              </p>
              <p>
                <strong className="text-[#191919]">Day three:</strong> beds,
                wardrobes, sofas and appliances.
              </p>
            </div>
            <p>
              You need an exit permit for the old villa and an entry permit for
              the new one. Apply for both at the same time and check that the
              dates match.
            </p>
          </div>
        </div>
      </section>

      {/* Prices + Storage + Extra help */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices and what affects them
              </h2>
            </div>
            <p>
              Three-bedroom villas start from AED 2,468. The five-bedroom villas
              in Districts 1 and 2 start from AED 3,308. Prices include 5% VAT.
              A four-bedroom home is quoted between these two after we have seen
              it.
            </p>
            <p>
              The biggest factors are full or partial packing, the number of
              wardrobes, garden items and the distance to the next home. The
              visit is free, so use it to ask about each of these.
            </p>
            <p className="font-semibold text-[#191919]">
              Message your district number to 054 707 0472 and we will suggest a
              day for the free visit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Storage for the months between
                </h2>
              </div>
              <p>
                If you are selling here and building somewhere else, there may
                be a gap of half a year. Our partner&apos;s storage has CCTV,
                climate control and fire protection. Put the winter garden set,
                the spare bedroom and the archive there, and keep the family
                furniture with you. More under{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>
                .
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <WrenchIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Extra help you can add
                </h2>
              </div>
              <p>
                Curtains are a large job in these villas, because the windows
                are tall. We can take them down, label them by room and hang
                them again. TV mounting, AC removal, unpacking and furniture
                assembly are also available. If you need only one of these with
                a small move, just ask.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dark callout: Choosing between movers in Jumeirah Park */}
      <section className="py-12 md:py-16 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl border-l-4 border-[#FFAD2B] pl-5 sm:pl-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Choosing between movers in Jumeirah Park
              </h2>
            </div>
            <p>
              Ask how many people will be upstairs. It is a simple question, and
              the answer tells you if the company has thought about your villa.
              NewDoor has moved homes since 2012, with its own trucks and crew,
              a trade licence and insurance. We confirm the price in writing and
              we answer the phone at any hour.
            </p>
            <p>
              You may also be comparing a moving company in Jumeirah Park with a
              man who owns a pickup. For a few boxes, either can work. For a
              full relocation, professional movers bring enough people for the
              upper floor, along with blankets, tools and insurance.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Jumeirah Park
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you finish a three-bedroom villa in one day?"
              defaultOpen
            >
              <p>
                Yes, if the boxes are packed and the permit covers the whole
                day. With full packing, plan for two.
              </p>
            </FaqItem>
            <FaqItem question="Do I need to tell my neighbours?">
              <p>
                It is not a rule that we know of, but it helps. The truck will
                be on the street for a few hours.
              </p>
            </FaqItem>
            <FaqItem question="Can movers enter on a public holiday?">
              <p>
                No. The community rules exclude public holidays and Sundays.
              </p>
            </FaqItem>
            <FaqItem question="Do you move children's playhouses?">
              <p>
                Wooden ones can be moved if they come apart. Take off loose roof
                parts before the day.
              </p>
            </FaqItem>
            <FaqItem question="Will you pack the kitchen the evening before?">
              <p>
                Often we can. Keep out one box with cups, a kettle and
                breakfast.
              </p>
            </FaqItem>
            <FaqItem question="Which areas nearby do you serve?">
              <p>
                <Link href="/movers-and-packers-in-jlt">JLT</Link>,{" "}
                <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-emirates-hills">
                  Emirates Hills
                </Link>
                , among others.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Reserve movers and packers in Jumeirah Park"
        idPrefix="jumeirah-park-quote"
        submitLabel="Complete the short form"
      >
        <p>
          Give us your district, villa type and moving week. Call 054 707 0472
          or <Link href="/contact-us">complete the short form</Link>, and we
          will arrange a visit.
        </p>
      </QuoteSection>
    </>
  );
}
