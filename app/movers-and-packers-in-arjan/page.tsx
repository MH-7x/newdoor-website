import Link from "next/link";
import heroImg from "@/public/images/arjan-dubai-apartment-movers-entrance.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  CalendarIcon,
  ApartmentIcon,
  SofaIcon,
  TagIcon,
  StorageIcon,
  OfficeIcon,
  BoxIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Arjan Dubai | Flats From AED 683",
  description:
    "Movers and packers in Arjan for studios to three-bedroom flats and single items. Lift booking, parking and permit help, from AED 683.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-arjan",
  ogImage:
    "https://newdoormoversandpackers.com/images/arjan-dubai-apartment-movers-entrance.webp",
  ogImageAlt:
    "Movers push a mattress and boxes into the side entrance of a new mid-rise apartment block in Arjan, Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-arjan",
      name: "Movers and Packers in Arjan Dubai | Flats From AED 683",
      description:
        "Movers and packers in Arjan for studios to three-bedroom flats and single items. Lift booking, parking and permit help, from AED 683.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/arjan-dubai-apartment-movers-entrance.webp",
        caption:
          "Movers push a mattress and boxes into the side entrance of a new mid-rise apartment block in Arjan, Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#service",
      name: "Movers and Packers in Arjan",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-arjan",
      description:
        "Movers and packers in Arjan for studios to three-bedroom flats and single items. Lift booking, parking and permit help, from AED 683.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Arjan, Dubailand",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/arjan-dubai-apartment-movers-entrance.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#breadcrumb",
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
          name: "Movers and Packers in Arjan",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-arjan",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-arjan#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you do same-day moves in Arjan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes, if a crew is free and your building accepts the short notice. A single item is easier to arrange than a full flat.",
          },
        },
        {
          "@type": "Question",
          name: "Can I share a lift slot with another move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is better not to. Two families with one lift will both finish late. Ask management for the next free slot.",
          },
        },
        {
          "@type": "Question",
          name: "What if my sofa does not fit in the lift?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We check the size in advance. Many sofas come apart or stand upright. If not, the stairs may be possible in a low building, and that is agreed before the day.",
          },
        },
        {
          "@type": "Question",
          name: "Is Arjan the same as Majan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The names are similar, but Majan is a separate part of Dubailand. Please check your address.",
          },
        },
        {
          "@type": "Question",
          name: "How much notice should I give?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A week is fine for most flats. Allow two weeks at the end of the month.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move villas from Arjan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Arjan is mostly apartments, but we also move people from a flat here to a villa elsewhere. Our villa movers handle the other end.",
          },
        },
      ],
    },
  ],
};

export default function ArjanMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Arjan"
        h1="Movers and Packers in Arjan for Apartments and Single Items"
        image={heroImg}
        imageAlt="Movers push a mattress and boxes into the side entrance of a new mid-rise apartment block in Arjan, Dubai"
      >
        <p>
          New buildings open in Arjan all the time, so on any Saturday there may
          be three families waiting for one lift. NewDoor&apos;s movers and
          packers in Arjan plan the lift before the truck, because a booked hour
          with a prepared crew beats a long afternoon in the lobby.
        </p>
        <p className="font-semibold text-white">
          Prices start from AED 683 for a studio. Send your building name to 054
          707 0472, by phone or WhatsApp.
        </p>
      </PageHero>

      {/* What makes Arjan different + Your permit and your lift booking */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What makes Arjan different
              </h2>
            </div>
            <p>
              Arjan lies in Dubailand, between Al Barsha South and Motor City,
              close to the corner of Umm Suqeim Street and Sheikh Mohammed bin
              Zayed Road. It is a district of low and mid-rise apartment
              buildings, with flats from about 400 to 1,500 square feet.
            </p>
            <p>That usually leads to the same few problems:</p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Small lifts.</strong> Many
                blocks have two or three, and they serve residents, deliveries
                and movers together.
              </li>
              <li>
                <strong className="text-[#191919]">
                  One parking space per flat.
                </strong>{" "}
                The truck needs another place, and the street fills up early.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Building sites next door.
                </strong>{" "}
                A crane or a cement lorry can close half the road.
              </li>
              <li>
                <strong className="text-[#191919]">
                  First-time residents.
                </strong>{" "}
                Security teams in new blocks are often strict about papers.
              </li>
            </ul>
            <p>
              None of this is difficult. It just has to be arranged before
              moving day.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Your permit and your lift booking
              </h2>
            </div>
            <p>
              Arjan appears among the communities managed by Dubai Holding
              Community Management. Its rules ask residents for a move-in permit
              at least three days in advance, with moves on Monday to Saturday
              only. Movers should warn security in advance so that a lift can be
              set aside.
            </p>
            <p>
              Your building may be run by a different owners&apos; management
              company with its own form and deposit. So ask two questions, not
              one: &ldquo;Do I need a community permit?&rdquo; and &ldquo;What
              does the building need?&rdquo;
            </p>
            <p>Write down these answers and forward them to us:</p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>lift number, start time and end time</li>
              <li>height of the car park entrance or loading area</li>
              <li>papers required for the vehicle and the crew</li>
              <li>deposit amount and refund method</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Apartment movers in Arjan: how the day runs (with hallway 4:3 image) */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in Arjan: how the day runs
              </h2>
            </div>
            <p>For a one-bedroom flat with packing, a normal day looks like this.</p>

            <div className="space-y-3">
              <div className="bg-white border-l-4 border-[#FFAD2B] p-4 sm:p-5">
                <p>
                  <strong className="text-[#191919]">8am to 10am.</strong> The
                  team leader walks through the rooms with you. The kitchen and
                  wardrobe are packed while another mover takes the bed apart.
                </p>
              </div>
              <div className="bg-white border-l-4 border-[#FFAD2B] p-4 sm:p-5">
                <p>
                  <strong className="text-[#191919]">10am to noon.</strong>{" "}
                  Everything is stacked near the door by size. When the lift
                  slot begins, the boxes go first and the furniture follows.
                </p>
              </div>
              <div className="bg-white border-l-4 border-[#191919] p-4 sm:p-5">
                <p>
                  <strong className="text-[#191919]">After lunch.</strong> The
                  truck reaches the new building. Beds are rebuilt before
                  anything else, then the wardrobe, then the sofa and TV.
                </p>
              </div>
            </div>

            <p>
              Apartment movers in Arjan can finish a packed studio in a few
              hours. A three-bedroom flat with full packing may need a longer
              day or two visits.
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
      </section>

      {/* Furniture movers in Arjan (with sofa wrapping 4:3 image) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ContentImage
              src={sofaWrapImg}
              alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Furniture movers in Arjan for one piece or a few
              </h2>
            </div>
            <p>
              Many tenants here buy and sell furniture through neighbourhood
              groups. You do not need a whole crew and a big truck for a single
              chest of drawers.
            </p>
            <p>
              Single item movers in Arjan can collect a bed, a washing machine,
              a sofa or a desk and take it to another building. To price it, we
              need the size, a photo, both floor numbers and the lift details.
              Our furniture movers in Arjan will also dismantle and rebuild the
              item if you ask.
            </p>
            <p>
              Buying from a stranger? Measure the lift first. Sofas longer than
              about two metres are the most common surprise in smaller
              buildings.
            </p>
            <p>
              You can find more on the{" "}
              <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Band: Cheap movers in Arjan + Price guide for Arjan */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Cheap movers in Arjan: where you can really save
              </h2>
            </div>
            <p>
              A low price is useful only if it stays low. If you are comparing
              cheap movers in Arjan, check that each quote includes the same
              things: packing, dismantling, floor numbers and waiting time.
            </p>
            <p>These steps lower our price honestly:</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B] text-white">
              <li>
                Move in the middle of the month, when lifts and crews are freer.
              </li>
              <li>Choose a weekday.</li>
              <li>Pack clothes, books and bathroom items yourself.</li>
              <li>Sell the pieces that do not fit the new plan.</li>
              <li>
                Take the longest lift slot offered, so nobody works in a rush.
              </li>
            </ol>
            <p>
              There are more ideas in our guide to{" "}
              <Link href="/cheap-movers-and-packers-in-dubai">
                cheap moves in Dubai
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Price guide for Arjan
            </h2>
            <DataTable className="border-t-4 border-t-[#FFAD2B] text-[#5F6367]">
              <thead>
                <tr className="bg-[#232323] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Flat
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    From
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
                    One bedroom
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 998
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two bedrooms
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 1,418
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three bedrooms
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 2,048
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. The figure depends on the amount of
              furniture, the floors, the lift, the packing and the distance.
              Your written quote lists each part.
            </p>
            <p className="font-semibold text-white">
              Tell us your building and floor on 054 707 0472, and we will turn
              this guide into a real quote.
            </p>
          </div>
        </div>
      </section>

      {/* House shifting when new building not ready + Small offices */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in Arjan when your new building is not ready
              </h2>
            </div>
            <p>
              New projects are sometimes handed over late. If your old lease
              ends first, we can take the furniture from your flat to a
              partner&apos;s storage facility, and bring it to Arjan after the
              keys arrive. Keep out the things you will need for two weeks:
              clothes, documents, medicine, a laptop and a few kitchen items.
            </p>
            <p>
              House shifting in Arjan can also be split. Boxes go one day and
              large furniture goes the next, which suits buildings that offer
              only short lift slots. See{" "}
              <Link href="/furniture-storage-in-dubai">
                storage for furniture
              </Link>{" "}
              for how items are prepared.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Small offices, clinics and shops
              </h2>
            </div>
            <p>
              The ground floors in Arjan hold salons, clinics, nurseries and
              cafes. We can move desks, chairs, stock and display units after
              closing time if the building agrees. A larger company should look
              at our{" "}
              <Link href="/office-movers-in-dubai">office moving service</Link>,
              which covers IT equipment and floor plans.
            </p>
          </div>
        </div>
      </section>

      {/* What the crew brings */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What the crew brings
              </h2>
            </div>
            <p>
              Cartons, tape, bubble wrap, blankets, a mattress cover, straps,
              trolleys, floor protection and a full tool bag. AC removal, TV
              mounting and curtain fitting can be added. We do not carry gas
              cylinders, paint or fuel, so please arrange those separately.
            </p>
            <p>
              NewDoor has been moving homes since 2012. The company holds its
              own trade licence and insurance, and the office answers calls day
              and night.
            </p>
            <p>
              If you want a moving company in Arjan for more than furniture, ask
              about the rest as well. Our local movers handle flats, shops and
              small offices, and relocation services such as unpacking can be
              added at the end.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Arjan
          </h2>
          <div className="space-y-3">
            <FaqItem question="Do you do same-day moves in Arjan?" defaultOpen>
              <p>
                Sometimes, if a crew is free and your building accepts the short
                notice. A single item is easier to arrange than a full flat.
              </p>
            </FaqItem>
            <FaqItem question="Can I share a lift slot with another move?">
              <p>
                It is better not to. Two families with one lift will both finish
                late. Ask management for the next free slot.
              </p>
            </FaqItem>
            <FaqItem question="What if my sofa does not fit in the lift?">
              <p>
                We check the size in advance. Many sofas come apart or stand
                upright. If not, the stairs may be possible in a low building,
                and that is agreed before the day.
              </p>
            </FaqItem>
            <FaqItem question="Is Arjan the same as Majan?">
              <p>
                No. The names are similar, but{" "}
                <Link href="/movers-and-packers-in-majan">Majan</Link> is a
                separate part of Dubailand. Please check your address.
              </p>
            </FaqItem>
            <FaqItem question="How much notice should I give?">
              <p>
                A week is fine for most flats. Allow two weeks at the end of the
                month.
              </p>
            </FaqItem>
            <FaqItem question="Do you move villas from Arjan?">
              <p>
                Arjan is mostly apartments, but we also move people from a flat
                here to a villa elsewhere. Our{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> handle
                the other end.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Around Arjan */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Around Arjan</h2>
          <p>
            Our teams also serve{" "}
            <Link href="/movers-and-packers-in-al-barsha">Al Barsha</Link>,{" "}
            <Link href="/movers-and-packers-in-jvc">JVC</Link> and{" "}
            <Link href="/movers-and-packers-in-motor-city">Motor City</Link>.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Call movers and packers in Arjan"
        idPrefix="arjan-quote"
        submitLabel="Fill in the quote form"
      >
        <p>
          Tell us the building, the floor and how many large pieces you have.
          Call 054 707 0472 or{" "}
          <Link href="/contact-us">fill in the quote form</Link>, and we will
          answer with a price and a free date.
        </p>
      </QuoteSection>
    </>
  );
}
