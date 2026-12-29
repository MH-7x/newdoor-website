import Link from "next/link";
import heroImg from "@/public/images/dubailand-movers-truck-community-road.webp";
import storageImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  VillaIcon,
  ApartmentIcon,
  CalendarIcon,
  TruckIcon,
  BoxIcon,
  MapPinIcon,
  TagIcon,
  WrenchIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Dubailand | Homes in Every Area",
  description:
    "Movers and packers in Dubailand for flats, townhouses and villas. Find your community, see who gives the permit, and get a free moving quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand",
  ogImage:
    "https://newdoormoversandpackers.com/images/dubailand-movers-truck-community-road.webp",
  ogImageAlt:
    "A white moving truck waits by a landscaped community road in Dubailand while movers check the load",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand",
      name: "Movers and Packers in Dubailand | Homes in Every Area",
      description:
        "Movers and packers in Dubailand for flats, townhouses and villas. Find your community, see who gives the permit, and get a free moving quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/dubailand-movers-truck-community-road.webp",
        caption:
          "A white moving truck waits by a landscaped community road in Dubailand while movers check the load",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#service",
      name: "Movers and Packers in Dubailand",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand",
      description:
        "Movers and packers in Dubailand for flats, townhouses and villas. Find your community, see who gives the permit, and get a free moving quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Dubailand",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/dubailand-movers-truck-community-road.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#breadcrumb",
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
          name: "Movers and Packers in Dubailand",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubailand#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Which communities do you cover?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All of them. If yours is not named on this page, send a pin and we will confirm the route.",
          },
        },
        {
          "@type": "Question",
          name: "Do gated communities cost more?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The gate itself does not. Waiting does. If the permit is ready, there is nothing extra to pay for.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move me from Dubailand to Abu Dhabi or Sharjah?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We move homes between emirates, and we quote for the distance and the second building's rules.",
          },
        },
        {
          "@type": "Question",
          name: "How many trucks will I need?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "One is typical for flats and small townhouses. Large villas may need two loads or a partner vehicle.",
          },
        },
        {
          "@type": "Question",
          name: "When is the cheapest time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The middle of the month, on a weekday, outside the school holidays. You will also have more choice of lift slots.",
          },
        },
      ],
    },
  ],
};

export default function DubailandMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Dubailand"
        h1="Movers and Packers in Dubailand for Flats, Townhouses and Villas"
        image={heroImg}
        imageAlt="A white moving truck waits by a landscaped community road in Dubailand while movers check the load"
      >
        <p>
          &ldquo;Dubailand&rdquo; on its own is not an address. It is a huge
          district along Emirates Road and Sheikh Mohammed bin Zayed Road, with
          dozens of communities that have different gates, managers and homes.
          NewDoor&apos;s movers and packers in Dubailand begin with one
          question: which community are you in?
        </p>
        <p className="font-semibold text-[#191919]">
          Tell us on 054 707 0472. The quote is free.
        </p>
      </PageHero>

      {/* Find your part of Dubailand */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-[#5F6367] nd-prose">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Find your part of Dubailand
            </h2>
          </div>
          <p>These communities have their own pages with local advice:</p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0">
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-4">
              <Link href="/movers-and-packers-in-villanova">Villanova</Link>:
              townhouses and villas for families
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-4">
              <Link href="/movers-and-packers-in-remraam">Remraam</Link>:
              apartment buildings around green courtyards
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-4">
              <Link href="/movers-and-packers-in-arjan">Arjan</Link>: new
              mid-rise flats close to Al Barsha South
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-4">
              <Link href="/movers-and-packers-in-majan">Majan</Link>: practical
              flats beside Liwan
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-4">
              <Link href="/movers-and-packers-in-arabian-ranches">
                Arabian Ranches
              </Link>
              : older villas and newer townhouses
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-4">
              <Link href="/movers-and-packers-in-al-barari">Al Barari</Link>:
              large villas in a garden setting
            </li>
          </ul>
          <p className="bg-[#F2F2F2] border-l-4 border-[#191919] p-5">
            We also work in places without a separate page. Mudon has townhouses
            and family villas. Rukan has smaller townhouses, some with roof
            terraces. The Villa and Al Waha have detached homes with private
            gardens. Skycourts and Liwan are apartment areas. Living Legends has
            both houses and flats.
          </p>
        </div>
      </section>

      {/* Three homes, three types of job */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Three homes, three types of job
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-4 text-[#5F6367]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold text-[#191919]">
                  Townhouse movers in Dubailand
                </h3>
              </div>
              <p>
                A townhouse has two or three floors and one narrow staircase.
                The main cost is time spent on the stairs. Townhouse movers in
                Dubailand should ask for a photo of the turn and the ceiling
                above it, because that is where bed bases and wardrobes get
                stuck.
              </p>
              <p>
                Roof terraces need attention too. If your sofa set was lifted up
                there in pieces, it must come down in pieces.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-4 text-[#5F6367] nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold text-[#191919]">
                  Villa movers in Dubailand
                </h3>
              </div>
              <p>
                Detached homes have wide doors and hidden volume. Garages,
                maid&apos;s rooms and garden stores can add a third to the load.
                Villa movers in Dubailand should open every door during the
                visit, including the pump room.
              </p>
              <p>
                For larger houses we prefer two days: one for packing, one for
                moving. The{" "}
                <Link href="/villa-movers-in-dubai">villa moving page</Link>{" "}
                shows how that works.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-4 text-[#5F6367]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-bold text-[#191919]">
                  Apartment movers in Dubailand
                </h3>
              </div>
              <p>
                Flats range from about 400 to 1,300 square feet, mostly from
                studios to three bedrooms. The lift sets the speed. Apartment
                movers in Dubailand need the lift slot, the loading place and
                the walking distance between them. That walk can be long in
                developments built around a courtyard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who gives you the permit? */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-[#5F6367]">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Who gives you the permit?
            </h2>
          </div>
          <p>
            This is the part that confuses people most, because the answer
            changes from one gate to the next.
          </p>
          <DataTable className="border-t-4 border-t-[#191919]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Community
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Who to ask
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Villanova, Remraam, Mudon, The Villa, Al Waha, Arjan, Majan,
                  Liwan
                </td>
                <td className="px-4 py-3.5">
                  On the list of Dubai Holding Community Management
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Arabian Ranches
                </td>
                <td className="px-4 py-3.5">
                  Emaar&apos;s community management
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Damac Hills and Damac Hills 2
                </td>
                <td className="px-4 py-3.5">DAMAC&apos;s community team</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Other places
                </td>
                <td className="px-4 py-3.5">
                  Your landlord, the security desk or the owners&apos;
                  association
                </td>
              </tr>
            </tbody>
          </DataTable>
          <p className="max-w-4xl">
            For the first group, the public rules want a permit request three
            days before moving in, with no removals on Sundays or public
            holidays. For the others, get the current rules directly. We do not
            guess, because a wrong guess means a truck that cannot pass the
            gate.
          </p>
        </div>
      </section>

      {/* Dark split: Same day movers in Dubailand */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Same day movers in Dubailand
              </h2>
            </div>
            <p>
              Distances inside the district are bigger than they look on a map.
              Going from Remraam to Majan can take longer than crossing a whole
              neighbourhood in the city. Same day movers in Dubailand are
              therefore possible mainly for small loads: a sofa, a few boxes, a
              washing machine, or a packed studio.
            </p>
            <p className="font-semibold text-white">
              Before you call, have this ready:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B] text-white">
              <li>the two community names and location pins</li>
              <li>a photo of each large item</li>
              <li>the floor and the lift situation at both ends</li>
              <li>a yes or no from the building</li>
            </ol>
            <p>
              If the new home is not open yet, we may be able to collect today
              and place everything in{" "}
              <Link href="/furniture-storage-in-dubai">storage</Link> with a
              partner.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="border-l-4 border-b-4 border-[#FFAD2B]">
              <ContentImage
                src={storageImg}
                alt="Wrapped sofas, stacked boxes and covered chairs arranged on pallets in a clean indoor storage unit"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* House shifting inside the district + Roads and timing */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting inside the district
              </h2>
            </div>
            <p>
              A common story: a couple rents a studio in Skycourts, moves to a
              two-bedroom flat in Remraam, and later buys a townhouse in
              Villanova. Each step needs a different kind of help.
            </p>
            <div className="space-y-3 pt-1">
              <p className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-4">
                <strong className="text-[#191919]">
                  From flat to larger flat.
                </strong>{" "}
                Keep it simple. Pack the small things yourself and let us take
                the furniture.
              </p>
              <p className="bg-[#F2F2F2] border-l-4 border-[#191919] p-4">
                <strong className="text-[#191919]">
                  From flat to townhouse.
                </strong>{" "}
                Your furniture will look lost at first. Do not buy new pieces
                until you have lived there for a month. Do buy a ladder, a
                garden hose and extra bulbs.
              </p>
              <p className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-4">
                <strong className="text-[#191919]">
                  From villa to townhouse.
                </strong>{" "}
                Measure everything. This is where people carry a ten-seat table
                across the desert and then sell it a week later.
              </p>
            </div>
            <p>
              House shifting between two communities also means two sets of
              rules. We make one page with both addresses, both permits and both
              time limits, and the team leader carries it on the day.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 text-[#5F6367] self-start">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Roads and timing
              </h2>
            </div>
            <p>
              Emirates Road and Sheikh Mohammed bin Zayed Road are the long
              routes through the district. Al Qudra Road connects its southern
              side, and it is one of the roads where trucks face restrictions.
              The driver checks the route for your date.
            </p>
            <p>
              Summer matters here. There is little shade in newer communities,
              and a closed truck heats up quickly. From June to September we
              suggest a start as early as the gate permits. Put candles,
              medicine, make-up and batteries in your own car.
            </p>
          </div>
        </div>
      </section>

      {/* What a move costs */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What a move costs
              </h2>
            </div>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Home
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Price from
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
                    One-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 2,048</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 2,468</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Five-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 3,308</td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. A townhouse falls somewhere in between,
              depending on its contents. Packing, long carries, extra stops and
              special items are written as separate lines.
            </p>
            <p className="font-semibold text-[#191919]">
              Give us the community name and the unit type on 054 707 0472, and
              we will quote for that address.
            </p>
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
      </section>

      {/* Services in every community + Why local knowledge */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <WrenchIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Services in every community
              </h2>
            </div>
            <p>
              Packing materials and packing, furniture dismantling and
              rebuilding, loading, transport, unpacking, AC removal, TV mounting
              and curtain fitting are available across the whole district.
              Pianos and steel safes need special equipment, so mention them at
              the start. You can compare everything on the{" "}
              <Link href="/services">services page</Link>.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why local knowledge is about questions
              </h2>
            </div>
            <p>
              Nobody remembers the lift size of every building. Good movers in
              Dubailand know what to ask, and they ask before the day. NewDoor
              has done this in Dubai since 2012. We have more than ten workers,
              trucks of our own, a licence and insurance. If something about
              your street is unusual, we would like to hear it on the phone and
              not from the driver.
            </p>
            <p>
              When you search for a moving company in Dubailand, check that it
              covers your exact community and not only the district name. Our
              local movers also take on small jobs, such as furniture movers for
              one wardrobe or an office relocation for a few desks.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Dubailand
          </h2>
          <div className="space-y-3">
            <FaqItem question="Which communities do you cover?" defaultOpen>
              <p>
                All of them. If yours is not named on this page, send a pin and
                we will confirm the route.
              </p>
            </FaqItem>
            <FaqItem question="Do gated communities cost more?">
              <p>
                The gate itself does not. Waiting does. If the permit is ready,
                there is nothing extra to pay for.
              </p>
            </FaqItem>
            <FaqItem question="Can you move me from Dubailand to Abu Dhabi or Sharjah?">
              <p>
                Yes. We move homes between emirates, and we quote for the
                distance and the second building&apos;s rules.
              </p>
            </FaqItem>
            <FaqItem question="How many trucks will I need?">
              <p>
                One is typical for flats and small townhouses. Large villas may
                need two loads or a partner vehicle.
              </p>
            </FaqItem>
            <FaqItem question="When is the cheapest time?">
              <p>
                The middle of the month, on a weekday, outside the school
                holidays. You will also have more choice of lift slots.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in Dubailand"
        idPrefix="dubailand-quote"
        submitLabel="Get your Dubailand quote"
      >
        <p>
          Name your community, your home size and your date. A two-minute video
          helps more than a long list. Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">send a message here</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
