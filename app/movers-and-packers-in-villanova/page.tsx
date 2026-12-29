import Link from "next/link";
import heroImg from "@/public/images/villanova-dubai-townhouse-movers-street.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import visitImg from "@/public/images/mover-site-visit-checklist.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  CalendarIcon,
  TruckIcon,
  VillaIcon,
  BoxIcon,
  TagIcon,
  ClipboardIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Villanova Dubai | Townhouse Moves",
  description:
    "Movers and packers in Villanova, Dubailand, for Amaranta, La Rosa, La Violeta and La Quinta homes. Permit steps, stair tips and free quotes.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-villanova",
  ogImage:
    "https://newdoormoversandpackers.com/images/villanova-dubai-townhouse-movers-street.webp",
  ogImageAlt:
    "A mover rolls labelled boxes down the path of a cream townhouse with arched details in Villanova, Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-villanova",
      name: "Movers and Packers in Villanova Dubai | Townhouse Moves",
      description:
        "Movers and packers in Villanova, Dubailand, for Amaranta, La Rosa, La Violeta and La Quinta homes. Permit steps, stair tips and free quotes.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/villanova-dubai-townhouse-movers-street.webp",
        caption:
          "A mover rolls labelled boxes down the path of a cream townhouse with arched details in Villanova, Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#service",
      name: "Movers and Packers in Villanova",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-villanova",
      description:
        "Movers and packers in Villanova, Dubailand, for Amaranta, La Rosa, La Violeta and La Quinta homes. Permit steps, stair tips and free quotes.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Villanova, Dubailand",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/villanova-dubai-townhouse-movers-street.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#breadcrumb",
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
          name: "Movers and Packers in Villanova",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-villanova",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-villanova#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Villanova the same as Villa Nova?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Both spellings are used for this Dubailand community. We work in all of its clusters.",
          },
        },
        {
          "@type": "Question",
          name: "How early should I book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Two weeks is comfortable. At the end of the month, or just before school starts, three weeks is better.",
          },
        },
        {
          "@type": "Question",
          name: "Can you take apart a cot and rebuild it the same day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Tell the team leader which room comes first, and the cot and the cot mattress will be ready before bedtime.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move garden play sets?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Slides, trampolines and swing frames can be dismantled if you keep the manual or the tools. Rusted bolts may break, so check them beforehand.",
          },
        },
        {
          "@type": "Question",
          name: "Can we move on a Sunday?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The community rules do not allow it. Saturday is possible with a permit.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work outside Villanova too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, everywhere in Dubai and to the other emirates.",
          },
        },
      ],
    },
  ],
};

export default function VillanovaMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Villanova"
        h1="Movers and Packers in Villanova, Dubailand, for Family Homes"
        image={heroImg}
        imageAlt="A mover rolls labelled boxes down the path of a cream townhouse with arched details in Villanova, Dubai"
      >
        <p>
          Villanova is full of young families, so a move here usually includes
          cots, toy shelves, a trampoline and at least one very important soft
          animal. NewDoor&apos;s movers and packers in Villanova pack around
          school hours and nap times, and they keep the children&apos;s rooms
          for last and first: last to be packed, first to be rebuilt.
        </p>
        <p className="font-semibold text-white">
          For a free quote, call or WhatsApp 054 707 0472 with your cluster and
          street.
        </p>
      </PageHero>

      {/* Clusters table */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Amaranta, La Rosa, La Violeta, La Quinta and La Tilia
            </h2>
          </div>
          <p className="max-w-3xl">
            The community, sometimes written Villa Nova, was built by Dubai
            Properties in Dubailand. Each part has a different type of home, and
            that changes the job.
          </p>
          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Cluster
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Homes
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What we prepare for
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Amaranta
                </td>
                <td className="px-4 py-3.5 align-top">
                  Two to four-bedroom townhouses and villas on two floors
                </td>
                <td className="px-4 py-3.5 align-top">
                  Smaller rooms and furniture that must be taken apart
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  La Rosa
                </td>
                <td className="px-4 py-3.5 align-top">
                  Three and four-bedroom townhouses
                </td>
                <td className="px-4 py-3.5 align-top">
                  Shared walls and close neighbours
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  La Violeta
                </td>
                <td className="px-4 py-3.5 align-top">
                  Three and four-bedroom townhouses, about 2,300 to 2,600 sq ft
                </td>
                <td className="px-4 py-3.5 align-top">
                  Full family households
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  La Quinta
                </td>
                <td className="px-4 py-3.5 align-top">
                  Detached villas with three to five or more bedrooms
                </td>
                <td className="px-4 py-3.5 align-top">
                  Bigger volume, gardens and carports
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  La Tilia
                </td>
                <td className="px-4 py-3.5 align-top">Townhouses and villas</td>
                <td className="px-4 py-3.5 align-top">
                  New homes and snagging visits
                </td>
              </tr>
            </tbody>
          </DataTable>
          <p className="max-w-3xl font-semibold text-[#191919]">
            Some clusters have several numbered phases. &ldquo;La Rosa&rdquo;
            alone is not enough for the driver, so please add the number and a
            map pin.
          </p>
        </div>
      </section>

      {/* Permits + Where the truck stands */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How to get your move-in permit
              </h2>
            </div>
            <p>
              Villanova is on the list of communities run by Dubai Holding
              Community Management. Its published rules ask new residents to get
              a move-in permit first and to apply at least three days ahead
              through the community app. Moves happen from Monday to Saturday in
              the daytime. There is no moving on Sundays or on UAE public
              holidays.
            </p>
            <p>
              The hours are printed in two ways. The website says 9am to 5pm,
              while the longer rule document says 8am to 6pm. We plan for the
              shorter day, and we follow the time written on your permit.
            </p>
            <p>
              Leaving the community needs a permit as well. The website gives
              10am to 5pm for move-outs, and asks for three working days&apos;
              notice so that the home can be inspected. Pay any open fees early,
              because they can delay the clearance.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Where the truck stands
              </h2>
            </div>
            <p>
              Commercial vehicles may stay for up to four hours while they
              deliver or provide a service. For a packed townhouse, that is
              enough for one side of the move if everybody is ready. For a large
              villa, we split the work so that the truck comes when the
              furniture is already wrapped.
            </p>
            <p>
              Every home has covered parking. Move your cars out the evening
              before, and the truck can stand close to your door without
              blocking the family next to you.
            </p>
            <p>
              Villanova has quick links to Emirates Road and Sheikh Mohammed bin
              Zayed Road. We choose between them on the day, depending on
              traffic and on any truck limits along the way.
            </p>
          </div>
        </div>
      </section>

      {/* Dark numbered band: Townhouse movers in Villanova */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Townhouse movers in Villanova: a floor-by-floor order
              </h2>
            </div>
            <p>
              Townhouse movers in Villanova work best from the top down. This is
              our usual order for a three-bedroom home:
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-5 space-y-2">
              <span
                aria-hidden="true"
                className="inline-flex w-8 h-8 bg-[#FFAD2B] text-[#191919] font-bold items-center justify-center text-sm"
              >
                1
              </span>
              <p className="text-[#D0D3D6]">
                <strong className="text-white">Upstairs bedrooms.</strong> Beds
                and wardrobes are dismantled, wrapped and brought down while the
                stairs are clear.
              </p>
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-5 space-y-2">
              <span
                aria-hidden="true"
                className="inline-flex w-8 h-8 bg-[#FFAD2B] text-[#191919] font-bold items-center justify-center text-sm"
              >
                2
              </span>
              <p className="text-[#D0D3D6]">
                <strong className="text-white">Children&apos;s rooms.</strong>{" "}
                One box per child stays open with pyjamas, a night light and the
                favourite book.
              </p>
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-5 space-y-2">
              <span
                aria-hidden="true"
                className="inline-flex w-8 h-8 bg-[#FFAD2B] text-[#191919] font-bold items-center justify-center text-sm"
              >
                3
              </span>
              <p className="text-[#D0D3D6]">
                <strong className="text-white">Family room.</strong> The TV, the
                console and the shelves are packed with their own cables.
              </p>
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-5 space-y-2">
              <span
                aria-hidden="true"
                className="inline-flex w-8 h-8 bg-[#FFAD2B] text-[#191919] font-bold items-center justify-center text-sm"
              >
                4
              </span>
              <p className="text-[#D0D3D6]">
                <strong className="text-white">Kitchen.</strong> Glass and
                plates go into small boxes. Heavy pans go into even smaller
                ones.
              </p>
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-5 space-y-2">
              <span
                aria-hidden="true"
                className="inline-flex w-8 h-8 bg-[#FFAD2B] text-[#191919] font-bold items-center justify-center text-sm"
              >
                5
              </span>
              <p className="text-[#D0D3D6]">
                <strong className="text-white">Garden and carport.</strong>{" "}
                Bicycles, scooters, prams and tools fill the last spaces in the
                truck.
              </p>
            </li>
          </ol>

          <p className="max-w-3xl text-[#D0D3D6]">
            We cover the stairs and pad the corner at the turn. In a terraced
            row we also keep drilling and hammering to a short period, since
            your neighbour hears all of it.
          </p>
        </div>
      </section>

      {/* La Quinta villas + Cluster-to-cluster shifting */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Villa movers in Villanova for La Quinta homes
            </h2>
            <p>
              La Quinta villas range from around 3,500 to nearly 4,900 square
              feet. The master suite is upstairs, and the largest wardrobes tend
              to be up there too. Villa movers in Villanova should measure these
              pieces before quoting, because a five-door wardrobe can take two
              people a few hours to rebuild properly.
            </p>
            <p>
              You can read how a larger home is planned on our{" "}
              <Link href="/villa-movers-in-dubai">villa movers in Dubai</Link>{" "}
              page.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              House shifting in Villanova from one cluster to another
            </h2>
            <p>
              Many families like the area and simply need another bedroom. House
              shifting in Villanova over a distance of one or two streets sounds
              easy, yet it still needs two permits, two parking spaces and a
              clear plan.
            </p>
            <p>
              What helps is time. If you have both homes for a few days, move
              the clothes, toys and dry food yourself. We come for one day to
              carry the furniture, the appliances and the fragile boxes. You pay
              for fewer hours, and the children sleep in a finished room.
            </p>
          </div>
        </div>
      </section>

      {/* Packing and extra help + The cost of a move in Villanova (alternating split images) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BoxIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Packing and extra help
                </h2>
              </div>
              <p>
                The basic service includes loading, transport and unloading. You
                can add packing materials, full or partial packing, unpacking,
                wardrobe assembly, curtain rails, TV brackets and AC removal.
                For a single piece bought second-hand, our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                can collect it alone.
              </p>
              <p>
                Between two leases? A partner facility with cameras and climate
                control can hold a few boxes or a full home. The details are on
                the{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                page.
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

          <div className="pt-10 border-t border-[#DFE1E4] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <ContentImage
                src={visitImg}
                alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  The cost of a move in Villanova
                </h2>
              </div>
              <p>
                Villas start from AED 2,468 with three bedrooms, or AED 3,308
                with five. Prices include 5% VAT. A townhouse is quoted by its
                contents, so a light two-bedroom home will not be charged like a
                full villa.
              </p>
              <p>
                Four things change the number: how much you pack yourself, how
                many wardrobes need rebuilding, how far the new home is, and how
                much is waiting in the carport. We look at all four during a
                free visit.
              </p>
              <p className="font-semibold text-[#191919]">
                Send your cluster and house type to 054 707 0472, and ask for a
                written price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Keeping children and pets + Why families call NewDoor */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Keeping children and pets out of the way
              </h2>
            </div>
            <p>
              Moving day is noisy, and doors stay open. Ask a friend or a
              neighbour to take small children for the morning. Tell the school
              bus company about the new address a week earlier. Fish tanks need
              their own plan: the fish travel with you in a sealed container,
              and we carry the empty tank.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why families call NewDoor
              </h2>
            </div>
            <p>
              There are several movers in Villanova, and many of them will give
              you a number in one minute on the phone. We ask a few more
              questions first. NewDoor has moved homes in Dubai since 2012, with
              its own team, trucks, trade licence and insurance. You will know
              the start time, the crew size and the price before the day.
            </p>
            <p>
              Our house movers also work as furniture movers when a family only
              wants the heavy pieces carried. If you need a moving company in
              Villanova for a longer relocation, for example to Sharjah or Al
              Ain, the same team does the whole trip.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Villanova
          </h2>
          <div className="space-y-3">
            <FaqItem question="Is Villanova the same as Villa Nova?" defaultOpen>
              <p>
                Yes. Both spellings are used for this Dubailand community. We
                work in all of its clusters.
              </p>
            </FaqItem>
            <FaqItem question="How early should I book?">
              <p>
                Two weeks is comfortable. At the end of the month, or just
                before school starts, three weeks is better.
              </p>
            </FaqItem>
            <FaqItem question="Can you take apart a cot and rebuild it the same day?">
              <p>
                Yes. Tell the team leader which room comes first, and the cot
                and the cot mattress will be ready before bedtime.
              </p>
            </FaqItem>
            <FaqItem question="Do you move garden play sets?">
              <p>
                Slides, trampolines and swing frames can be dismantled if you
                keep the manual or the tools. Rusted bolts may break, so check
                them beforehand.
              </p>
            </FaqItem>
            <FaqItem question="Can we move on a Sunday?">
              <p>
                No. The community rules do not allow it. Saturday is possible
                with a permit.
              </p>
            </FaqItem>
            <FaqItem question="Do you work outside Villanova too?">
              <p>Yes, everywhere in Dubai and to the other emirates.</p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Nearby communities */}
      <section className="py-10 md:py-12 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Nearby communities
          </h2>
          <p>
            We also cover{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>
            , <Link href="/movers-and-packers-in-dubailand">Dubailand</Link> and{" "}
            <Link href="/movers-and-packers-in-majan">Majan</Link>.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in Villanova"
        idPrefix="villanova-quote"
        submitLabel="Write to our team"
      >
        <p>
          Tell us the cluster, the phase and the number of bedrooms. A short
          video of each room is enough for a first price. WhatsApp 054 707 0472
          or <Link href="/contact-us">write to our team</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
