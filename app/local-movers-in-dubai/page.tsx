import Link from "next/link";
import heroImg from "@/public/images/local-movers-dubai-street-truck-boxes.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  TruckIcon,
  ApartmentIcon,
  VillaIcon,
  SofaIcon,
  OfficeIcon,
  PianoIcon,
  StorageIcon,
  CalendarIcon,
  TagIcon,
  ShieldIcon,
  ClipboardIcon,
  ClockIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Local Movers in Dubai | Same-Day Moves From AED 683",
  description:
    "Local movers in Dubai for short moves between districts, buildings or floors. Same-day slots when a crew is free, prices from AED 683 and free quotes.",
  canonical: "https://newdoormoversandpackers.com/local-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/local-movers-dubai-street-truck-boxes.webp",
  ogImageAlt:
    "Two movers wheel a trolley of boxes from a small truck to a low-rise building on a Dubai street",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/local-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/local-movers-in-dubai",
      name: "Local Movers in Dubai | Same-Day Moves From AED 683",
      description:
        "Local movers in Dubai for short moves between districts, buildings or floors. Same-day slots when a crew is free, prices from AED 683 and free quotes.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/local-movers-dubai-street-truck-boxes.webp",
        caption:
          "Two movers wheel a trolley of boxes from a small truck to a low-rise building on a Dubai street",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/local-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/local-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id": "https://newdoormoversandpackers.com/local-movers-in-dubai#service",
      name: "Local Movers in Dubai",
      serviceType: "Local Moving",
      url: "https://newdoormoversandpackers.com/local-movers-in-dubai",
      description:
        "Local movers in Dubai for short moves between districts, buildings or floors. Same-day slots when a crew is free, prices from AED 683 and free quotes.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/local-movers-dubai-street-truck-boxes.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/local-movers-in-dubai#breadcrumb",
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
          name: "Local Movers in Dubai",
          item: "https://newdoormoversandpackers.com/local-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/local-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/local-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How quickly can you do a local move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A studio or one-bedroom flat often takes half a day to a full day, depending on packing and lifts. Larger homes take longer. We give you an estimate after we see the list of items.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book for today?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes. Same-day moves depend on a free crew and vehicle, and on your building letting us in. Call instead of using the form, because it is faster.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need a permit for a move within Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Many managed buildings and communities ask for one. Smaller independent buildings may only want to know the time. Your building management can tell you in one phone call.",
          },
        },
        {
          "@type": "Question",
          name: "How do I choose a good local mover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Look for a written quote, clear answers about dismantling, and a company that asks about your lift and parking. Check who will do the work and what the insurance covers.",
          },
        },
        {
          "@type": "Question",
          name: "Do local movers provide boxes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do. Boxes, tape, bubble wrap and stretch film can be delivered with the crew, or earlier if you are packing by yourself.",
          },
        },
      ],
    },
  ],
};

export default function LocalMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Local Movers in Dubai"
        h1="Local Movers in Dubai for Short and Simple Moves"
        image={heroImg}
        imageAlt="Two movers wheel a trolley of boxes from a small truck to a low-rise building on a Dubai street"
      >
        <p>
          A move from one part of the city to another should not take over your
          week. NewDoor&apos;s local movers in Dubai handle short moves: a new
          flat two streets away, a different floor in the same tower, or a full
          home going from Deira to Al Barsha.
        </p>
        <p className="font-semibold text-[#191919]">
          Studio moves start from AED 683. If a crew and a truck are free, we
          can move you the same day. Call 054 707 0472 to check.
        </p>
      </PageHero>

      {/* What counts as a local move */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 nd-prose">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <TruckIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              What counts as a local move?
            </h2>
          </div>
          <p className="max-w-3xl">
            A local move starts and ends inside Dubai. That sounds obvious, but
            it changes how the job is planned:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="bg-white border border-[#DFE1E4] p-5">
              One crew can usually do both ends on the same day.
            </li>
            <li className="bg-white border border-[#DFE1E4] p-5">
              Two small trips can be better than one large truck, if parking is
              tight.
            </li>
            <li className="bg-white border border-[#DFE1E4] p-5">
              You can move in stages, with furniture today and boxes tomorrow.
            </li>
            <li className="bg-white border border-[#DFE1E4] p-5">
              Packing can be lighter for some items, because they spend less
              time on the road.
            </li>
          </ul>
          <p className="max-w-3xl">
            If your new address is in another emirate, the route and the timing
            are different. Our pages for{" "}
            <Link href="/movers-and-packers-in-sharjah">Sharjah</Link> and{" "}
            <Link href="/movers-and-packers-in-al-ain">Al Ain</Link> explain
            those moves.
          </p>
        </div>
      </section>

      {/* Local moving services we offer */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Local moving services we offer
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 nd-prose">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#191919]">
                Homes and apartments
              </h3>
              <p>
                Our local movers and packers in Dubai can do the complete job or
                only part of it. We pack, take furniture apart, move it and
                rebuild it. For a tower, the lift booking sets the pace, so read
                about{" "}
                <Link href="/apartment-movers-in-dubai">apartment moves</Link>{" "}
                too.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#191919]">Villas</h3>
              <p>
                A villa moving to a nearby street is still a villa. The distance
                is short, but the garden, the stairs and the wardrobes are the
                same. We plan it with a site visit. See{" "}
                <Link href="/villa-movers-in-dubai">villa moves in Dubai</Link>.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#191919]">
                Furniture and single items
              </h3>
              <p>
                Bought a sofa from a neighbour? Swapping beds with your sister?
                A local crew can collect one item or a small group of items. Our{" "}
                <Link href="/furniture-movers-in-dubai">furniture moving</Link>{" "}
                page explains how we price this.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#191919]">
                Small offices and shops
              </h3>
              <p>
                A few desks, a printer and some shelves can go in one evening.
                For anything with a server or more than a handful of staff, use
                the <Link href="/office-movers-in-dubai">office moving</Link>{" "}
                service.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center">
                <PianoIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#191919]">
                Special pieces
              </h3>
              <p>
                A piano is a special job even when it only travels one
                kilometre. Our{" "}
                <Link href="/piano-movers-in-dubai">piano movers</Link> use
                boards, straps and ramps made for it.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl font-semibold text-[#191919]">
                Storage between two local homes
              </h3>
              <p>
                Keys do not always match. If you must leave before the new home
                is ready, we can hold your things at a partner facility and
                deliver them later. Read about{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Moving inside the same building + Why short distance does not mean small job */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving inside the same building
              </h2>
              <p>
                This is the most underestimated move of all. There is no truck,
                so people assume it is easy. In practice you still need the
                service lift, and you still need permission from the building.
              </p>
              <p>
                Ask the management three questions: which lift may be used, for
                how long, and whether the floor needs protection. Then label
                each box with the new flat number, because boxes left in a
                corridor on the wrong floor cause the most confusion. We bring
                trolleys and blankets, and dismantle only what will not fit
                through the doors.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={hallwayImg}
                alt="Two movers carry sealed cardboard boxes along a bright apartment corridor with floor protection"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#DFE1E4]">
            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-bold text-[#191919]">
                Why a short distance does not mean a small job
              </h2>
              <p>
                Loading and unloading take the same effort whether the truck
                drives one kilometre or thirty. Most of the time goes into
                packing, carrying and rebuilding. That is why a quote based on
                distance alone is usually wrong.
              </p>
              <p className="font-semibold text-[#191919]">
                What saves real time on a local move:
              </p>
              <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
                <li>
                  <strong className="text-[#191919]">
                    Parking close to both doors.
                  </strong>{" "}
                  Reserve a space if your building allows it.
                </li>
                <li>
                  <strong className="text-[#191919]">Closed boxes.</strong>{" "}
                  Loose bags and open baskets double the number of trips.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    A clear plan for the new rooms.
                  </strong>{" "}
                  Stick a paper sign on each door.
                </li>
                <li>
                  <strong className="text-[#191919]">Empty drawers.</strong>{" "}
                  Full drawers make furniture heavy and can break the runners.
                </li>
              </ol>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Routes, trucks and timing in the city
                </h2>
              </div>
              <p>
                Since October 2026, lorries have been kept off Sheikh Zayed Road
                during the day, and several other roads close to them at peak
                times. A local route that looks simple in a car may not be open
                to a moving truck. Limits can also depend on the weight of the
                vehicle, so we check them for the truck we plan to send.
              </p>
              <p>
                Evening and night moves are possible with our crews when both
                buildings agree. Older low-rise buildings are often flexible.
                Managed towers and gated communities usually are not.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Why use local movers */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How much do local movers cost?
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Size of move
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
                  <td className="px-4 py-3.5 font-bold text-[#191919]">
                    From AED 683
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    1-bedroom flat
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#191919]">
                    From AED 998
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    2-bedroom flat
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#191919]">
                    From AED 1,418
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3-bedroom flat
                  </td>
                  <td className="px-4 py-3.5 font-bold text-[#191919]">
                    From AED 2,048
                  </td>
                </tr>
              </tbody>
            </DataTable>

            <p>
              Prices include 5% VAT. Single items and small loads are quoted
              from a photo and the two addresses. Send them on WhatsApp to 054
              707 0472.
            </p>
            <p>
              The price goes up with stairs, long corridors, heavy furniture and
              full packing. It goes down when boxes are ready, lifts are booked
              and the truck can stop near the door. We give free quotes with
              each job listed, so you can remove what you do not need.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why use local movers instead of doing it yourself?
              </h2>
            </div>
            <p>
              You can move a studio with two friends and a borrowed van. Many
              people do. The trouble starts with the wardrobe that needs taking
              apart, the sofa that will not turn into the lift, and the friend
              who hurts their back.
            </p>
            <p>
              A local moving company brings what a borrowed van does not have:
              furniture blankets, straps, trolleys, tools and people who lift
              for a living. It also gives you one party to speak to if something
              is damaged. We have worked in Dubai since 2012 from our base in Al
              Quoz, and we hold a trade licence and insurance.
            </p>
            <p>
              If you want to spend less, do the packing yourself and hire us for
              the lifting and transport. That mix works well for small homes.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Band: Sample timetable + Checklist with packing photo */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ClockIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              A sample timetable for a one-bedroom flat
            </h2>
          </div>
          <p className="max-w-3xl">
            This shows how a local day usually runs. Yours will follow the lift
            times you are given.
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-5">
              <strong className="text-white">Morning, first hour:</strong> the
              crew covers the route, starts on the kitchen and takes the bed
              apart.
            </li>
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-5">
              <strong className="text-white">Late morning:</strong> boxes and
              furniture go down in one group, heavy pieces first.
            </li>
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-5">
              <strong className="text-white">Midday:</strong> the truck moves
              across town, outside the restricted hours for that road.
            </li>
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-5">
              <strong className="text-white">Afternoon:</strong> unloading, bed
              rebuilt, sofa placed, boxes in their rooms.
            </li>
          </ol>
        </div>
      </section>

      {/* What to do before a short move */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What to do before a short move
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Ask both buildings about permits and lift times.</li>
              <li>Take photos of large items and send them to us.</li>
              <li>Empty the fridge and defrost it overnight.</li>
              <li>Keep screws, remotes and cables in one marked bag.</li>
              <li>
                Set aside keys, documents, medicine and chargers to travel with
                you.
              </li>
              <li>
                Return library books, borrowed tools and your neighbour&apos;s
                ladder.
              </li>
            </ul>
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
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about local moving
          </h2>
          <div className="space-y-3">
            <FaqItem question="How quickly can you do a local move?" defaultOpen>
              <p>
                A studio or one-bedroom flat often takes half a day to a full
                day, depending on packing and lifts. Larger homes take longer.
                We give you an estimate after we see the list of items.
              </p>
            </FaqItem>
            <FaqItem question="Can I book for today?">
              <p>
                Sometimes. Same-day moves depend on a free crew and vehicle, and
                on your building letting us in. Call instead of using the form,
                because it is faster.
              </p>
            </FaqItem>
            <FaqItem question="Do I need a permit for a move within Dubai?">
              <p>
                Many managed buildings and communities ask for one. Smaller
                independent buildings may only want to know the time. Your
                building management can tell you in one phone call.
              </p>
            </FaqItem>
            <FaqItem question="How do I choose a good local mover?">
              <p>
                Look for a written quote, clear answers about dismantling, and a
                company that asks about your lift and parking. Check who will do
                the work and what the insurance covers.
              </p>
            </FaqItem>
            <FaqItem question="Do local movers provide boxes?">
              <p>
                We do. Boxes, tape, bubble wrap and stretch film can be
                delivered with the crew, or earlier if you are packing by
                yourself.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      <QuoteSection
        heading="Get a quote from local movers in Dubai"
        idPrefix="local-quote"
      >
        <p>
          Tell us both addresses, the floors and your best date. Call or
          WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">send your local move details</Link> for a
          free quote.
        </p>
      </QuoteSection>
    </>
  );
}
