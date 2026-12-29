import Link from "next/link";
import heroImg from "@/public/images/al-furjan-villa-movers-driveway.webp";
import stairsImg from "@/public/images/villa-staircase-furniture-carry.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CheckIcon,
  ClockIcon,
  CalendarIcon,
  VillaIcon,
  ApartmentIcon,
  ClipboardIcon,
  TruckIcon,
  TagIcon,
  BoxIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Furjan | Same-Day & Villa Moves",
  description:
    "Movers and packers in Al Furjan for villas, townhouses and flats. What is possible at short notice, how permits work, and how to get a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-furjan-villa-movers-driveway.webp",
  ogImageAlt:
    "Movers load a covered armchair from a sand-coloured villa with a wooden garage door in Al Furjan",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan",
      name: "Movers and Packers in Al Furjan | Same-Day & Villa Moves",
      description:
        "Movers and packers in Al Furjan for villas, townhouses and flats. What is possible at short notice, how permits work, and how to get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-furjan-villa-movers-driveway.webp",
        caption:
          "Movers load a covered armchair from a sand-coloured villa with a wooden garage door in Al Furjan",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#service",
      name: "Movers and Packers in Al Furjan",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan",
      description:
        "Movers and packers in Al Furjan for villas, townhouses and flats. What is possible at short notice, how permits work, and how to get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Furjan",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-furjan-villa-movers-driveway.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#breadcrumb",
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
          name: "Movers and Packers in Al Furjan",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-furjan#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you come tonight?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Call and ask. Evening collection is possible for some jobs. Community rules still limit moves into homes to the daytime.",
          },
        },
        {
          "@type": "Question",
          name: "My previous mover cancelled. Can you take over?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If we have a crew, yes. Send the inventory and the permit. The permit may need our company details instead of theirs.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move washing machines and fridges?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Empty and disconnect them first, and let the fridge dry with the door open. Stand it for a few hours before you switch it on again.",
          },
        },
        {
          "@type": "Question",
          name: "Is Discovery Gardens included?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we work there too. It has apartment buildings with their own access rules.",
          },
        },
        {
          "@type": "Question",
          name: "How do I pay?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "By cash or company bank cheque. The team leader confirms the amount with you before the work begins.",
          },
        },
      ],
    },
  ],
};

export default function AlFurjanMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Al Furjan"
        h1="Movers and Packers in Al Furjan for Villas, Townhouses and Flats"
        image={heroImg}
        imageAlt="Movers load a covered armchair from a sand-coloured villa with a wooden garage door in Al Furjan"
      >
        <p>
          Al Furjan has two kinds of moving day. In the villa streets, the truck
          stops at your door and the garden takes longer than the lounge. In the
          apartment blocks, everything depends on a lift. NewDoor&apos;s movers
          and packers in Al Furjan ask which one you have, then send the crew
          that suits it.
        </p>
        <p className="font-semibold text-[#191919]">
          Need help soon? Call 054 707 0472. The line is open 24 hours.
        </p>
      </PageHero>

      {/* Same day movers + Permits and days for moving */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClockIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Same day movers in Al Furjan: what is really possible
              </h2>
            </div>
            <p>
              People search for urgent movers in Al Furjan when a lease ends
              suddenly, a buyer wants the sofa tonight, or another company has
              cancelled. We can often help, but honesty saves time, so here is
              how it works.
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Request
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Same day?
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    One or two furniture items
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    Often, if a crew is free
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Packed studio or one-bedroom flat
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    Sometimes, if the building accepts it
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Move between storage and a home
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    Often, depending on access
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Villa with full packing
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    No. Plan at least a few days
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Any move that needs a new permit
                  </td>
                  <td className="px-4 py-3.5 align-top">
                    Only after the permit is issued
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Same day movers in Al Furjan cannot skip community rules. Dubai
              Holding Community Management lists Al Furjan among its
              communities, and its rules ask for a permit request at least three
              days before a move into the community. If you are already late,
              call us and the management office at the same time. There may be a
              way to collect today and deliver later, with your things in
              storage in between.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permits and days for moving
              </h2>
            </div>
            <p>
              Under the published rules, removal vehicles may enter from Monday
              to Saturday during the day. Sundays and public holidays are closed
              for moves. The website gives 9am to 5pm for moving in and 10am to
              5pm for moving out. The rule book is a little wider. The permit
              you receive is the one that counts.
            </p>
            <p>
              You will normally be asked for your Emirates ID, passport and visa
              copy, your tenancy certificate or title deed, and the details of
              the moving company. We send our trade licence and vehicle papers
              when you need them.
            </p>
            <p>
              If you live in an apartment building with its own management, ask
              it separately about the lift and the deposit.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers in Al Furjan (with stairs 4:3 image) */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Al Furjan
              </h2>
            </div>
            <p>
              The villas have three to five bedrooms, private gardens and
              garages. Two well-known styles are Quortaj and Dubai Style. For
              moving, the outside look matters less than these questions:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Is there a maid&apos;s room or a store with its own full load?
              </li>
              <li>How wide is the staircase at the turn?</li>
              <li>
                Are there pergolas, planters, swings or a barbecue in the
                garden?
              </li>
              <li>
                Can the truck use the drive, or will it stand on the road?
              </li>
            </ul>
            <p>
              Villa movers in Al Furjan often lose time in the garage. Sort it
              first. Old paint, broken chairs and empty boxes should leave
              before the movers arrive, because you pay to carry whatever stays.
            </p>
            <p>
              Townhouse owners should think about neighbours. We keep one drive
              clear at all times and finish the loud work early. You can read
              the full villa method on{" "}
              <Link href="/villa-movers-in-dubai">this page</Link>.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={stairsImg}
              alt="Two movers carry a padded chest of drawers down a wide villa staircase covered with floor protection"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Apartment movers + House shifting two-week plan */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in Al Furjan
              </h2>
            </div>
            <p>
              The apartment buildings are low to mid-rise, mostly with one to
              three bedrooms, and many stand near the metro station. Parking is
              usually in a basement or a podium, and the ceiling there may be
              too low for a removal truck. We therefore ask for the height at
              the gate and for a place on the street.
            </p>
            <p>
              Apartment movers in Al Furjan work in this order: protect the
              lift, bring down the boxes, then the soft furniture, then the
              heavy pieces. In the new flat, the order is reversed so that the
              beds are ready first.
            </p>
          </div>

          <div className="pt-10 border-t border-[#DFE1E4] space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in Al Furjan: a two-week plan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5 space-y-3">
                <p className="font-bold text-[#191919]">Fourteen days before</p>
                <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                  <li>
                    Book the crew and choose a second date in case the permit is
                    delayed.
                  </li>
                  <li>Give away or sell what you do not need.</li>
                </ul>
              </div>

              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5 space-y-3">
                <p className="font-bold text-[#191919]">Seven days before</p>
                <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                  <li>
                    Send the permit papers and check that they were received.
                  </li>
                  <li>
                    Pack the store room, the books and the winter clothes.
                  </li>
                </ul>
              </div>

              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5 space-y-3">
                <p className="font-bold text-[#191919]">Three days before</p>
                <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                  <li>Empty the freezer.</li>
                  <li>
                    Photograph the cables behind the TV and the router.
                  </li>
                </ul>
              </div>

              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-5 space-y-3">
                <p className="font-bold text-[#191919]">The last evening</p>
                <ul className="space-y-2 pl-5 list-disc marker:text-[#191919]">
                  <li>Move your cars.</li>
                  <li>
                    Put keys, passports, chargers and medicine into one bag that
                    stays with you.
                  </li>
                </ul>
              </div>
            </div>

            <p className="max-w-3xl">
              House shifting in Al Furjan is easier with this small amount of
              order, even if you leave all of the packing to us.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Band: How the truck gets here (with truck 3:2 image) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="border-l-4 border-b-4 border-[#FFAD2B]">
              <ContentImage
                src={truckImg}
                alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                How the truck gets here
              </h2>
            </div>
            <p>
              The community lies between Sheikh Zayed Road and Sheikh Mohammed
              bin Zayed Road. Since 1 October 2026, trucks have been kept off
              Sheikh Zayed Road from 6am to 10pm, so our driver normally looks
              at the other side first. That can add a few minutes, and we
              include it in the plan.
            </p>
            <p>
              Service vehicles may stay inside for up to four hours at a time.
              With a large villa we prepare the furniture before the truck
              comes, and use its hours for loading only.
            </p>
          </div>
        </div>
      </section>

      {/* Prices + Services you can combine */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices in Al Furjan
              </h2>
            </div>
            <p>
              Our lowest price for a studio is AED 683. With one bedroom it is
              AED 998, with two AED 1,418, and with three AED 2,048. Villas
              begin at AED 2,468 for three bedrooms. Prices include 5% VAT.
            </p>
            <p>
              Short notice does not have a secret fee. If a late booking needs
              an extra vehicle or evening work, you will see that line in the
              quote and can say no.
            </p>
            <p className="font-semibold text-[#191919]">
              For a price on your villa or flat, message 054 707 0472 with your
              building or street name.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Services you can combine
              </h2>
            </div>
            <ul className="divide-y divide-[#DFE1E4] border-y border-[#DFE1E4]">
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Packing, with materials supplied</span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Furniture dismantling and assembly</span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>AC removal, TV mounting and curtain fitting</span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Unpacking and placing</span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Collection of single items through our{" "}
                  <Link href="/furniture-movers-in-dubai">furniture team</Link>
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <Link href="/furniture-storage-in-dubai">
                    Storage with a partner
                  </Link>
                  , for a few days or several months
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* What makes a good crew here */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What makes a good crew here
              </h2>
            </div>
            <p>
              Al Furjan movers should be able to switch from a garden to a
              basement car park in one afternoon. Ask any company who will lead
              the job, how many people are coming, and what happens if the lift
              stops working. NewDoor has more than ten workers and over five
              trucks. We started in 2012, we are licensed and insured, and a
              real person answers the phone at night.
            </p>
            <p>
              Some people look for a moving company in Al Furjan, others for
              house movers or office movers. We do all three, along with
              relocation services for families who are leaving for another
              emirate.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Al Furjan
          </h2>
          <div className="space-y-3">
            <FaqItem question="Can you come tonight?" defaultOpen>
              <p>
                Call and ask. Evening collection is possible for some jobs.
                Community rules still limit moves into homes to the daytime.
              </p>
            </FaqItem>
            <FaqItem question="My previous mover cancelled. Can you take over?">
              <p>
                If we have a crew, yes. Send the inventory and the permit. The
                permit may need our company details instead of theirs.
              </p>
            </FaqItem>
            <FaqItem question="Do you move washing machines and fridges?">
              <p>
                Yes. Empty and disconnect them first, and let the fridge dry
                with the door open. Stand it for a few hours before you switch
                it on again.
              </p>
            </FaqItem>
            <FaqItem question="Is Discovery Gardens included?">
              <p>
                Yes, we work there too. It has apartment buildings with their
                own access rules.
              </p>
            </FaqItem>
            <FaqItem question="How do I pay?">
              <p>
                By cash or company bank cheque. The team leader confirms the
                amount with you before the work begins.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Nearby areas we serve */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Nearby areas we serve
          </h2>
          <p>
            We are also in{" "}
            <Link href="/movers-and-packers-in-jumeirah-park">
              Jumeirah Park
            </Link>
            , <Link href="/movers-and-packers-in-jlt">JLT</Link> and{" "}
            <Link href="/movers-and-packers-in-dubai-production-city">
              Dubai Production City
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Speak to movers and packers in Al Furjan"
        idPrefix="al-furjan-quote"
        submitLabel="Send your list and date"
      >
        <p>
          If it is urgent, call 054 707 0472 instead of writing. If you have
          time, <Link href="/contact-us">send your list and date</Link> and we
          will arrange a free look at your home.
        </p>
      </QuoteSection>
    </>
  );
}
