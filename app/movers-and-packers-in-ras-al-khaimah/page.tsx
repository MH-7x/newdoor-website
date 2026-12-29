import Link from "next/link";
import heroImg from "@/public/images/movers-packers-ras-al-khaimah-coast-villa.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  BoxIcon,
  VillaIcon,
  TruckIcon,
  TagIcon,
  ClipboardIcon,
  ShieldIcon,
  OfficeIcon,
  CompassIcon,
  StorageIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Ras Al Khaimah | RAK Home Moves",
  description:
    "Movers and packers in Ras Al Khaimah with plans to suit flats, villas and beach homes. Compare three service levels and get a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah",
  ogImage:
    "https://newdoormoversandpackers.com/images/movers-packers-ras-al-khaimah-coast-villa.webp",
  ogImageAlt:
    "Movers bring boxes to a white waterfront townhouse in Ras Al Khaimah with mountains in the distance",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah",
      name: "Movers and Packers in Ras Al Khaimah | RAK Home Moves",
      description:
        "Movers and packers in Ras Al Khaimah with plans to suit flats, villas and beach homes. Compare three service levels and get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/movers-packers-ras-al-khaimah-coast-villa.webp",
        caption:
          "Movers bring boxes to a white waterfront townhouse in Ras Al Khaimah with mountains in the distance",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#service",
      name: "Movers and Packers in Ras Al Khaimah",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah",
      description:
        "Movers and packers in Ras Al Khaimah with plans to suit flats, villas and beach homes. Compare three service levels and get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Ras Al Khaimah",
      },
      image:
        "https://newdoormoversandpackers.com/images/movers-packers-ras-al-khaimah-coast-villa.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#breadcrumb",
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
          name: "Movers and Packers in Ras Al Khaimah",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-ras-al-khaimah#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What do movers and packers do on a RAK move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "They can pack, dismantle, load, drive, unload and rebuild. You choose how much of that you need, and the quote lists it.",
          },
        },
        {
          "@type": "Question",
          name: "Do packers in Ras Al Khaimah need a licence and insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A proper company has both, so always ask. NewDoor has a trade licence and insurance of its own.",
          },
        },
        {
          "@type": "Question",
          name: "Can you help with packing and unpacking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The full service includes both. With the standard service we pack the fragile things and leave the rest to you.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer storage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, through a partner. Tell us the dates when you ask for the quote, so that we can wrap the furniture for storage and not only for the road.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move only a few pieces of furniture to RAK?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Send photos of each item. For small loads, a flexible date helps us offer a better plan.",
          },
        },
      ],
    },
  ],
};

export default function RasAlKhaimahMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Ras Al Khaimah"
        h1="Movers and Packers in Ras Al Khaimah: Coast, City and Inland"
        image={heroImg}
        imageAlt="Movers bring boxes to a white waterfront townhouse in Ras Al Khaimah with mountains in the distance"
      >
        <p>
          Ras Al Khaimah attracts people who want more space, a beach or a
          quieter street. Getting there from Dubai means about a hundred
          kilometres of road with everything you own on a truck. NewDoor&apos;s
          movers and packers in Ras Al Khaimah load for that distance, so your
          things arrive the way they left.
        </p>
        <p className="font-semibold text-[#191919]">
          Call or WhatsApp 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* Three ways to book your move */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Three ways to book your move
              </h2>
            </div>
            <p>
              You do not need to pay for work you would rather do yourself.
              Choose the level that fits.
            </p>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold" />
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Transport only
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Standard
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Full service
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Loading and unloading
                </td>
                <td className="px-4 py-3.5">Yes</td>
                <td className="px-4 py-3.5">Yes</td>
                <td className="px-4 py-3.5">Yes</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Furniture blankets and straps
                </td>
                <td className="px-4 py-3.5">Yes</td>
                <td className="px-4 py-3.5">Yes</td>
                <td className="px-4 py-3.5">Yes</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Taking furniture apart and rebuilding
                </td>
                <td className="px-4 py-3.5">No</td>
                <td className="px-4 py-3.5">Yes</td>
                <td className="px-4 py-3.5">Yes</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Packing of fragile items
                </td>
                <td className="px-4 py-3.5">No</td>
                <td className="px-4 py-3.5">Yes</td>
                <td className="px-4 py-3.5">Yes</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Packing of the whole home
                </td>
                <td className="px-4 py-3.5">No</td>
                <td className="px-4 py-3.5">No</td>
                <td className="px-4 py-3.5">Yes</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Unpacking
                </td>
                <td className="px-4 py-3.5">No</td>
                <td className="px-4 py-3.5">No</td>
                <td className="px-4 py-3.5">Yes</td>
              </tr>
            </tbody>
          </DataTable>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="bg-[#F2F2F2] border-t-4 border-[#191919] p-6">
              <p>
                <strong className="text-[#191919]">Transport only</strong> suits
                a small flat where every box is closed and the beds are already
                flat.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border-t-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">Standard</strong> is a
                sensible middle choice for many families. You pack clothes,
                books and toys. We do the glass, the kitchen and the furniture.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border-t-4 border-[#191919] p-6">
              <p>
                <strong className="text-[#191919]">Full service</strong> is for
                people with small children, long working days or a large villa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* House movers in Ras Al Khaimah */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  House movers in Ras Al Khaimah
                </h2>
              </div>
              <p>
                Homes in the emirate vary a lot, and each type asks for a
                different plan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Waterfront communities
                </h3>
                <p>
                  Al Hamra Village has apartments, townhouses and villas, and
                  Mina Al Arab is similar. Both are managed communities. Ask the
                  management about moving permits, truck access and working
                  hours before you set a date. Sea air also rusts bolts, so
                  check bed frames and outdoor furniture. A seized bolt is
                  easier to deal with before moving day.
                </p>
              </div>

              <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Al Marjan Island
                </h3>
                <p>
                  Most homes here are flats in resort-style buildings. Expect a
                  service lift, a reception desk and rules about when boxes may
                  pass through. Ask if the guests&apos; entrance and the
                  residents&apos; entrance are separate.
                </p>
              </div>

              <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  The city and Al Nakheel
                </h3>
                <p>
                  City flats, including those in the Julphar Towers, are close
                  to shops and offices, so parking is the main concern. Early
                  morning is best.
                </p>
              </div>

              <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Villas further inland
                </h3>
                <p>
                  Older villas and family compounds often have a wide gate and
                  plenty of space for a truck. Check the last stretch of road
                  and any low cables or branches. A box truck is taller than
                  people think.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-2 border border-[#DFE1E4]">
                <ContentImage
                  src={hallwayImg}
                  alt="Two movers carry sealed cardboard boxes along a bright apartment corridor with floor protection"
                  ratio="4:3"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving from Dubai to RAK (dark architectural band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Moving from Dubai to RAK
              </h2>
            </div>
            <p>
              RAK movers who work inside the city only need a short plan. A move
              from Dubai needs a longer one.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#242424] border border-[#333333] p-6 sm:p-8">
              <ol className="space-y-4 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-white">Pack the day before.</strong>{" "}
                  It gives the crew a full day for the road and the rebuild.
                </li>
                <li>
                  <strong className="text-white">
                    Choose the departure time with care.
                  </strong>{" "}
                  Trucks are banned from some Dubai roads in the daytime and at
                  peak hours. We check the route and leave between those
                  periods.
                </li>
                <li>
                  <strong className="text-white">
                    Fill the truck properly.
                  </strong>{" "}
                  One full truck is the cheapest and safest load.
                </li>
                <li>
                  <strong className="text-white">Send someone ahead.</strong>{" "}
                  They can open the new home, switch on the AC and meet the
                  building staff.
                </li>
                <li>
                  <strong className="text-white">
                    Rebuild the beds first.
                  </strong>{" "}
                  After a long day, that is what everyone wants.
                </li>
              </ol>
            </div>
            <p className="border-l-4 border-[#FFAD2B] pl-4 text-white">
              It works in the other direction too. If you are leaving RAK for
              Dubai, ask your new building about its lift slot before you agree
              a time with us. Dubai towers are often stricter.
            </p>
          </div>
        </div>
      </section>

      {/* How to keep the cost down + What the price depends on */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How to keep the cost down
              </h2>
            </div>
            <p>
              A cheap move to Ras Al Khaimah starts with volume, not with
              bargaining.
            </p>
            <p>
              <strong className="text-[#191919]">Take less.</strong> Go through
              each room and ask if you would pay to replace the item. If not,
              sell it or give it away. An empty third of a truck is better than
              a second trip.
            </p>
            <p>
              <strong className="text-[#191919]">
                Count the real cost of doing it yourself.
              </strong>{" "}
              People compare our quote with a rented van. Add the fuel, the
              tolls, the second trip, the blankets, the meals for the friends
              who help, and a day off work. Then compare again.
            </p>
            <p>
              <strong className="text-[#191919]">Stay flexible.</strong> If you
              can move on any day in a given week, we can fit your trip into the
              schedule more easily.
            </p>
            <p>
              For more ideas, read{" "}
              <Link href="/cheap-movers-and-packers-in-dubai">
                how to plan a cheap move
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What the price depends on
              </h2>
            </div>
            <p>
              As a moving company based in Dubai, we quote each RAK move after
              seeing the list. The parts of the price are:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>The size of the truck, and if one trip is enough</li>
              <li>
                The driving time from Al Quoz to you and on to the new home
              </li>
              <li>The service level you choose</li>
              <li>Floors, lifts and stairs at both ends</li>
              <li>
                Heavy or delicate pieces, such as a marble table or a{" "}
                <Link href="/piano-movers-in-dubai">piano</Link>
              </li>
            </ul>
            <p>
              Our moves inside Dubai start from AED 683, and you should expect a
              higher figure for the longer distance. Prices include 5% VAT.
            </p>
            <p className="font-semibold text-[#191919]">
              Send the list and the service level you want to 054 707 0472, and
              you will get one clear figure.
            </p>
          </div>
        </div>
      </section>

      {/* Equipment, Offices, Utilities, Storage */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Equipment and care on the road
              </h2>
            </div>
            <p>
              Every truck carries furniture blankets, straps, trolleys and basic
              tools. For a long trip we add extra padding, fill the gaps between
              items and strap the load at more than one height.
            </p>
            <p>
              Things that travel badly in a hot truck should go in your car:
              candles, medicine, make-up, wine glasses you love, house plants
              and anything with a battery.
            </p>
            <p>
              Our company has its own insurance and trade licence. Before the
              move, ask what the cover includes, take photos of valuable
              furniture and tell us in writing about anything expensive.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Offices and holiday homes
              </h2>
            </div>
            <p>
              Small companies, clinics and shops move to RAK too. For them we
              number the desks, pack files in small boxes and work outside
              opening hours where the building agrees.
            </p>
            <p>
              If you are furnishing a holiday home, we can collect from several
              addresses in Dubai on one day and deliver in one trip. Send the
              full list first, with the size of each item, so we bring the right
              truck.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Utilities and address changes
              </h2>
            </div>
            <p>
              In Ras Al Khaimah, electricity and water are normally supplied by
              Etihad Water and Electricity, not by DEWA. Open the new account
              before you arrive. Close the Dubai account only after we have
              finished there, because the crew needs light and the lift.
            </p>
            <p>
              Tell your bank, employer, school and delivery apps about the new
              address in the same week.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Storage when dates do not match
              </h2>
            </div>
            <p>
              A beach home may need repairs after a long summer without tenants.
              If you are not ready to move in, we can place your furniture with
              a partner facility in a climate-controlled space. See{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving to RAK
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="What do movers and packers do on a RAK move?"
              defaultOpen
            >
              <p>
                They can pack, dismantle, load, drive, unload and rebuild. You
                choose how much of that you need, and the quote lists it.
              </p>
            </FaqItem>
            <FaqItem question="Do packers in Ras Al Khaimah need a licence and insurance?">
              <p>
                A proper company has both, so always ask. NewDoor has a trade
                licence and insurance of its own.
              </p>
            </FaqItem>
            <FaqItem question="Can you help with packing and unpacking?">
              <p>
                Yes. The full service includes both. With the standard service
                we pack the fragile things and leave the rest to you.
              </p>
            </FaqItem>
            <FaqItem question="Do you offer storage?">
              <p>
                Yes, through a partner. Tell us the dates when you ask for the
                quote, so that we can wrap the furniture for storage and not
                only for the road.
              </p>
            </FaqItem>
            <FaqItem question="Can you move only a few pieces of furniture to RAK?">
              <p>
                Yes. Send photos of each item. For small loads, a flexible date
                helps us offer a better plan.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Ras Al Khaimah"
        idPrefix="rak-quote"
        submitLabel="Plan your RAK move with us"
      >
        <p>
          Tell us the community, the size of the home and the service level you
          prefer. Call 054 707 0472 or{" "}
          <Link href="/contact-us">plan your RAK move with us</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
