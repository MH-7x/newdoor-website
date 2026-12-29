import Link from "next/link";
import heroImg from "@/public/images/la-mer-dubai-townhouse-movers-coast.webp";
import gardenImg from "@/public/images/villa-garden-furniture-packing-dubai.webp";
import wrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  CalendarIcon,
  VillaIcon,
  ApartmentIcon,
  StorageIcon,
  TagIcon,
  TruckIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in La Mer Dubai | Beach Villas & Flats",
  description:
    "Movers and packers in La Mer for beach villas, Sur La Mer townhouses and nearby flats. Permit days, sand and sea-air tips, plus a free quote.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer",
  ogImage:
    "https://newdoormoversandpackers.com/images/la-mer-dubai-townhouse-movers-coast.webp",
  ogImageAlt:
    "Movers bring wrapped dining chairs out of a white coastal townhouse in La Mer, Dubai, on a clear morning",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer",
      name: "Movers and Packers in La Mer Dubai | Beach Villas & Flats",
      description:
        "Movers and packers in La Mer for beach villas, Sur La Mer townhouses and nearby flats. Permit days, sand and sea-air tips, plus a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/la-mer-dubai-townhouse-movers-coast.webp",
        caption:
          "Movers bring wrapped dining chairs out of a white coastal townhouse in La Mer, Dubai, on a clear morning",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#service",
      name: "Movers and Packers in La Mer",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer",
      description:
        "Movers and packers in La Mer for beach villas, Sur La Mer townhouses and nearby flats. Permit days, sand and sea-air tips, plus a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "La Mer, Jumeirah 1",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/la-mer-dubai-townhouse-movers-coast.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#breadcrumb",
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
          name: "Movers and Packers in La Mer",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-la-mer#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Is La Mer now called J1 Beach?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The leisure strip was relaunched as J1 Beach. The homes are still known as La Mer, Sur La Mer and Port de La Mer.",
          },
        },
        {
          "@type": "Question",
          name: "Can movers enter on a Sunday?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The community rules close Sundays and public holidays for removals.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move garden statues and fountains?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if they can be lifted safely. Send the size and material. Water and electricity must be disconnected before we come.",
          },
        },
        {
          "@type": "Question",
          name: "How many people will come to a four-bedroom townhouse?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We decide after the visit. More floors usually means more hands, not more hours.",
          },
        },
        {
          "@type": "Question",
          name: "Can you store beach furniture for the summer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Clean it first, and we will wrap it, list it and take it to storage.",
          },
        },
      ],
    },
  ],
};

export default function LaMerMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in La Mer"
        h1="Movers and Packers in La Mer for Beach Homes"
        image={heroImg}
        imageAlt="Movers bring wrapped dining chairs out of a white coastal townhouse in La Mer, Dubai, on a clear morning"
      >
        <p>
          Living beside the sea is lovely until you have to carry a sofa past a
          beach crowd. La Mer attracts visitors in the evening and at the
          weekend, so the calm hours belong to the early risers. NewDoor&apos;s
          movers and packers in La Mer plan the truck, the lift and the family
          car around them.
        </p>
        <p className="font-semibold text-[#191919]">
          Send your address pin to 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* La Mer, Sur La Mer, Port de La Mer */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 nd-prose">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              La Mer, Sur La Mer, Port de La Mer: which one is home?
            </h2>
          </div>
          <p className="max-w-3xl">
            The names sound alike, and a wrong name sends the truck to the wrong
            entrance.
          </p>
          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Name
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What it is
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What we need from you
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Sur La Mer
                </td>
                <td className="px-4 py-3.5">
                  147 townhouses with three to five bedrooms
                </td>
                <td className="px-4 py-3.5">House number and garage access</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  La Mer Maisons
                </td>
                <td className="px-4 py-3.5">
                  Villa plots by the water, up to two floors high
                </td>
                <td className="px-4 py-3.5">Building status and road access</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Port de La Mer
                </td>
                <td className="px-4 py-3.5">
                  A separate community of apartment buildings beside a marina
                </td>
                <td className="px-4 py-3.5">
                  Building name, floor and lift slot
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  J1 Beach
                </td>
                <td className="px-4 py-3.5">
                  The newer name for the restaurant and beach club strip
                </td>
                <td className="px-4 py-3.5">Nothing. It is not residential</td>
              </tr>
            </tbody>
          </DataTable>
          <p className="max-w-4xl">
            All of them are on the coast of Jumeirah 1, and Meraas is the
            developer. If your home is an independent villa on the streets
            behind the beach, read the page about{" "}
            <Link href="/movers-and-packers-in-jumeirah">
              Jumeirah 1, 2 and 3
            </Link>{" "}
            instead.
          </p>
        </div>
      </section>

      {/* Permits, days and hours + Townhouse movers in La Mer */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permits, days and hours
              </h2>
            </div>
            <p>
              Dubai Holding Community Management lists both La Mer and Port de
              La Mer. Under its general rules you must have a permit before
              moving in, and the request should be made three or more days
              ahead. Removals happen on Monday to Saturday in the daytime. On
              Sundays and public holidays there are none.
            </p>
            <p>
              For leaving, the website allows 10am to 5pm on the approved date.
              It also expects three working days&apos; notice, returned access
              cards and paid fees.
            </p>
            <p className="font-semibold text-[#191919]">
              A practical point for this location: Saturday is allowed on paper,
              but it is also when visitors arrive. A Tuesday or Wednesday
              morning is far easier.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Townhouse movers in La Mer
              </h2>
            </div>
            <p>
              Sur La Mer homes are tall. A three-bedroom unit has about 3,700
              square feet, spread over several levels, and the garage takes two
              or three cars. Townhouse movers in La Mer spend most of the day on
              the stairs, so we put people on each floor and pass items along.
            </p>
            <p className="font-semibold text-[#191919]">
              Things to check before our visit:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Is there a lift inside the house, and what weight can it take?
              </li>
              <li>
                Does the largest sofa reach the living room by the stairs or
                only by a terrace?
              </li>
              <li>Which level will hold the boxes while you unpack?</li>
              <li>
                Is there a roof terrace with furniture, plants or a grill?
              </li>
            </ul>
            <p>
              If an item can only go over a balcony, it needs lifting equipment
              and permission from community management. We will tell you if that
              is realistic before you commit to it.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Charcoal Band: La Mer beach villa movers: working near salt and sand */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  La Mer beach villa movers: working near salt and sand
                </h2>
              </div>
              <p>
                Salt settles on everything that stands near the water. La Mer
                beach villa movers should prepare furniture differently from a
                crew in the desert suburbs.
              </p>
              <ol className="space-y-3">
                <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>
                    <strong className="text-white">Metal.</strong> Dry it, then
                    wrap it in paper before plastic. Damp under plastic makes
                    rust.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    <strong className="text-white">Wood.</strong> Wipe it with a
                    soft dry cloth. Do not seal a damp table in film.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>
                    <strong className="text-white">Electronics.</strong>{" "}
                    Speakers and TVs from an open terrace need a check before
                    packing.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    4
                  </span>
                  <span>
                    <strong className="text-white">Fabric.</strong> Beat out the
                    sand and air the cushions for a day.
                  </span>
                </li>
                <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                  <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                    5
                  </span>
                  <span>
                    <strong className="text-white">Glass.</strong> Clean off the
                    salt, or it will scratch under the wrap.
                  </span>
                </li>
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="border-l-4 border-b-4 border-[#FFAD2B]">
                <ContentImage
                  src={wrapImg}
                  alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
                  ratio="4:3"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-[#2E2E2E] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <ContentImage
                src={gardenImg}
                alt="A mover wraps outdoor chairs and stacks cushions on a villa terrace beside potted plants"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="lg:col-span-7">
              <p className="text-base sm:text-lg leading-relaxed text-[#D0D3D6]">
                Villa movers in La Mer will also meet outdoor showers, sun
                loungers and heavy planters. Give us the number of each. A large
                planter with wet soil can weigh more than a washing machine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apartment movers + Part-of-year homes */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in La Mer and Port de La Mer
              </h2>
            </div>
            <p>
              The apartment buildings by the marina have one to five bedrooms,
              terraces and shared lifts. Apartment movers in La Mer have to
              protect stone floors, polished lift cabins and long corridors.
            </p>
            <p>
              Book the service lift through the building. Ask about the height
              of the loading area, since a truck that cannot enter must unload
              on the street, and that needs a different team size. Our page for{" "}
              <Link href="/apartment-movers-in-dubai">apartment moves</Link>{" "}
              explains lift slots in more detail.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Homes that are used only part of the year
              </h2>
            </div>
            <p>
              Some owners here live abroad for months. If that is you, we can
              work with a person you trust.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>We do the survey by video with you on the call.</li>
              <li>Your representative holds the keys and the permit.</li>
              <li>Every room is photographed before and after packing.</li>
              <li>The inventory is sent to you the same evening.</li>
            </ul>
            <p>
              You can also send the contents to a partner&apos;s
              climate-controlled{" "}
              <Link href="/furniture-storage-in-dubai">storage</Link> while the
              home is rented or renovated. Humid air is a bad companion for
              books, leather and pianos, so do not leave them in a closed villa
              all summer with the AC off.
            </p>
          </div>
        </div>
      </section>

      {/* Prices + Getting the truck in and out */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices
              </h2>
            </div>
            <p>
              A studio starts from AED 683, and a flat with one bedroom from AED
              998. Three-bedroom villas start from AED 2,468, and five-bedroom
              villas from AED 3,308. Prices include 5% VAT.
            </p>
            <p>
              Tall townhouses are quoted after a visit. Stairs, terrace
              furniture and special packing have more influence on the price
              than the number of bedrooms.
            </p>
            <p className="font-semibold text-[#191919]">
              Send a few photos and your building name to 054 707 0472 for a
              quote.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Getting the truck in and out
              </h2>
            </div>
            <p>
              The approach is through Jumeirah 1, from Jumeirah Beach Road or Al
              Wasl Road. Evenings are slow. Removal vehicles may stay up to four
              hours for one service under the community rules, so we bring them
              only when the first pieces are ready to load.
            </p>
            <p>
              Tell security the vehicle plate and the driver&apos;s name the day
              before. If the guard at the gate has the same list as the driver,
              the wait is short.
            </p>
          </div>
        </div>
      </section>

      {/* Services for coastal homes */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Services for coastal homes
              </h2>
            </div>
            <p>
              You can book full packing, only the breakables, or only the
              furniture. We dismantle and rebuild beds and wardrobes, mount TVs,
              fit curtains and remove AC units. For one heavy item, such as a
              marble table, our{" "}
              <Link href="/furniture-movers-in-dubai">furniture team</Link> is
              enough. We do not move boats, jet skis or fuel.
            </p>
            <p>
              NewDoor has worked in Dubai since 2012. Our crew, our trucks, our
              trade licence and our insurance are our own, and you can call at
              any hour. Compare that with other movers in La Mer, and ask who
              will actually come to your door.
            </p>
            <p>
              If you prefer one moving company in La Mer for everything, we can
              also handle house shifting to another part of Dubai. Local movers
              save a second handover, because the crew that wraps your things
              here also places them there.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in La Mer
          </h2>
          <div className="space-y-3">
            <FaqItem question="Is La Mer now called J1 Beach?" defaultOpen>
              <p>
                The leisure strip was relaunched as J1 Beach. The homes are
                still known as La Mer, Sur La Mer and Port de La Mer.
              </p>
            </FaqItem>
            <FaqItem question="Can movers enter on a Sunday?">
              <p>
                No. The community rules close Sundays and public holidays for
                removals.
              </p>
            </FaqItem>
            <FaqItem question="Do you move garden statues and fountains?">
              <p>
                Yes, if they can be lifted safely. Send the size and material.
                Water and electricity must be disconnected before we come.
              </p>
            </FaqItem>
            <FaqItem question="How many people will come to a four-bedroom townhouse?">
              <p>
                We decide after the visit. More floors usually means more hands,
                not more hours.
              </p>
            </FaqItem>
            <FaqItem question="Can you store beach furniture for the summer?">
              <p>
                Yes. Clean it first, and we will wrap it, list it and take it to
                storage.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get in touch with movers and packers in La Mer"
        idPrefix="la-mer-quote"
        submitLabel="Send your La Mer request"
      >
        <p>
          Tell us the exact name of your community, the number of floors and
          your preferred weekday. Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">send your request by form</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
