import Link from "next/link";
import heroImg from "@/public/images/jlt-movers-lakeside-tower-podium.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  ApartmentIcon,
  TagIcon,
  OfficeIcon,
  ClipboardIcon,
  ShieldIcon,
  CheckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in JLT | Cluster-by-Cluster Help",
  description:
    "Movers and packers in JLT for lakeside flats and offices. Find the right cluster entrance, book the service lift and get a free quote for your tower.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-jlt",
  ogImage:
    "https://newdoormoversandpackers.com/images/jlt-movers-lakeside-tower-podium.webp",
  ogImageAlt:
    "Movers wheel boxes along a lakeside walkway towards an apartment tower in Jumeirah Lake Towers",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jlt",
      name: "Movers and Packers in JLT | Cluster-by-Cluster Help",
      description:
        "Movers and packers in JLT for lakeside flats and offices. Find the right cluster entrance, book the service lift and get a free quote for your tower.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/jlt-movers-lakeside-tower-podium.webp",
        caption:
          "Movers wheel boxes along a lakeside walkway towards an apartment tower in Jumeirah Lake Towers",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#service",
      name: "Movers and Packers in JLT",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jlt",
      description:
        "Movers and packers in JLT for lakeside flats and offices. Find the right cluster entrance, book the service lift and get a free quote for your tower.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Jumeirah Lake Towers",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/jlt-movers-lakeside-tower-podium.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#breadcrumb",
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
          name: "Movers and Packers in JLT",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-jlt",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jlt#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How do you keep the move on time?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "By preparing before the lift slot. Boxes are closed, furniture is flat, and one person stays at the truck to load without a pause.",
          },
        },
        {
          "@type": "Question",
          name: "How do you handle confidential business papers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Your staff seal the boxes. We move them without opening them, and we can load them last so that they arrive first.",
          },
        },
        {
          "@type": "Question",
          name: "Who arranges parking and building access?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You request the permit and the lift from your tower. We provide the vehicle and crew details, and we check where the truck may stop.",
          },
        },
        {
          "@type": "Question",
          name: "What changes the price most?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The volume, the lift time and the walking distance. A short video of the route from your door to the street answers most of our questions.",
          },
        },
      ],
    },
  ],
};

export default function JltMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in JLT"
        h1="Movers and Packers in JLT, Planned by Cluster"
        image={heroImg}
        imageAlt="Movers wheel boxes along a lakeside walkway towards an apartment tower in Jumeirah Lake Towers"
      >
        <p>
          Jumeirah Lake Towers has 26 clusters, lettered A to Z, with towers
          standing in small groups around the lakes. From the road they look the
          same, and a driver who enters at the wrong one can lose twenty
          minutes. That is why NewDoor&apos;s movers and packers in JLT start
          with your cluster letter and your tower name.
        </p>
        <p className="font-semibold text-white">
          WhatsApp both to 054 707 0472 and we will send a free quote.
        </p>
      </PageHero>

      {/* Getting the truck to the right door */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Getting the truck to the right door
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Check
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Why it matters in JLT
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Cluster letter and tower name
                  </td>
                  <td className="px-4 py-3.5">
                    Three towers often share one entrance road
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Loading area
                  </td>
                  <td className="px-4 py-3.5">
                    It may be at podium, basement or street level
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Height limit
                  </td>
                  <td className="px-4 py-3.5">
                    Basements may not accept a 3-ton box truck
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Walking distance
                  </td>
                  <td className="px-4 py-3.5">
                    A lakeside door can be far from where the truck stops
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Truck hours
                  </td>
                  <td className="px-4 py-3.5">
                    Sheikh Zayed Road next to JLT is closed to lorries in the
                    daytime
                  </td>
                </tr>
              </tbody>
            </DataTable>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 lg:mt-14">
            <p>
              Because of the last point, we use the inner side of the community
              where possible, or start at another time of day.
            </p>
            <p>
              Ask your tower&apos;s management about moving permits, papers and
              lift hours. JLT is a DMCC community, and offices in particular
              should ask if DMCC needs to be informed as well.
            </p>
          </div>
        </div>
      </section>

      {/* Inside the tower (with movers-carrying-boxes-dubai-hallway.webp) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Inside the tower
              </h2>
            </div>
            <p>
              JLT flats run from studios to four bedrooms, and many towers also
              contain offices. At eight in the morning, the lifts belong to
              people going to work. A mid-morning or evening slot is often
              better, if your tower offers one.
            </p>
            <p>
              We bring floor covers, lift padding, trolleys and all the packing
              materials. Beds and wardrobes are taken apart before the slot
              starts. Large L-shaped sofas are worth measuring twice, because
              some lifts are deep but not tall.
            </p>
            <p>
              Read more about lift planning on the{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
              page.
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

      {/* House shifting in JLT: what it costs + Office relocation services in JLT */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in JLT: what it costs
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#191919]">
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
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 683
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    1 bedroom
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 998
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    2 bedrooms
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 1,418
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3 bedrooms
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 2,048
                  </td>
                </tr>
              </tbody>
            </DataTable>

            <p>
              Prices include 5% VAT. The price for a JLT tower rises with a long
              walk to the truck, a short lift slot, full packing or heavy
              furniture. Moving from one tower to another inside JLT saves
              driving time, but not lifting time.
            </p>
            <p className="font-semibold text-[#191919]">
              Send your cluster letter, floor and home size to 054 707 0472 to
              get your own price.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#191919] text-[#D0D3D6] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Office relocation services in JLT
              </h2>
            </div>
            <p>
              Hundreds of small companies work from JLT towers, often on a floor
              above or below homes. For these moves we:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  work after hours when the tower permits it
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  pack files in small sealed boxes with codes
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  keep each person&apos;s screen, keyboard and cables together
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  deliver by desk number, not by name
                </span>
              </li>
            </ul>
            <p>
              If you are moving to several locations, give us one list for each.
              We load them separately so nothing goes to the wrong office. The{" "}
              <Link href="/office-movers-in-dubai">office movers</Link> page
              explains the full process.
            </p>
          </div>
        </div>
      </section>

      {/* A quick plan for residents + Why use NewDoor? */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                A quick plan for residents
              </h2>
            </div>
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                <strong className="text-[#191919]">Ten days before:</strong> ask
                for the permit form and the lift calendar.
              </li>
              <li>
                <strong className="text-[#191919]">Five days before:</strong>{" "}
                measure the sofa, the fridge and the lift door.
              </li>
              <li>
                <strong className="text-[#191919]">Two days before:</strong>{" "}
                pack the balcony and the storeroom.
              </li>
              <li>
                <strong className="text-[#191919]">The day before:</strong> move
                your car, so that the crew can use the closest space.
              </li>
              <li>
                <strong className="text-[#191919]">After the move:</strong>{" "}
                return parking cards and close the cooling account, if your
                tower has one.
              </li>
            </ol>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why use NewDoor?
              </h2>
            </div>
            <p>
              Movers in JLT need patience as much as strength, and a moving
              company in JLT should know that before it quotes. We check the
              entrance before the day, arrive with the right size of truck and
              keep the lobby tidy. NewDoor has moved homes and offices since
              2012 and holds its own trade licence and insurance.
            </p>
            <p>
              Going across the road or a little further? We also cover{" "}
              <Link href="/movers-and-packers-in-the-greens">The Greens</Link>,{" "}
              <Link href="/movers-and-packers-in-palm-jumeirah">
                Palm Jumeirah
              </Link>
              ,{" "}
              <Link href="/movers-and-packers-in-jumeirah-park">
                Jumeirah Park
              </Link>{" "}
              and{" "}
              <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link>.
            </p>
            <p>
              Our house movers and furniture movers can also carry a single sofa
              between clusters. If your new lease starts later, storage with a
              partner is possible.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in JLT
          </h2>
          <div className="space-y-3">
            <FaqItem question="How do you keep the move on time?" defaultOpen>
              <p>
                By preparing before the lift slot. Boxes are closed, furniture
                is flat, and one person stays at the truck to load without a
                pause.
              </p>
            </FaqItem>
            <FaqItem question="How do you handle confidential business papers?">
              <p>
                Your staff seal the boxes. We move them without opening them,
                and we can load them last so that they arrive first.
              </p>
            </FaqItem>
            <FaqItem question="Who arranges parking and building access?">
              <p>
                You request the permit and the lift from your tower. We provide
                the vehicle and crew details, and we check where the truck may
                stop.
              </p>
            </FaqItem>
            <FaqItem question="What changes the price most?">
              <p>
                The volume, the lift time and the walking distance. A short
                video of the route from your door to the street answers most of
                our questions.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in JLT"
        idPrefix="jlt-quote"
        submitLabel="Send your JLT details"
      >
        <p>
          Share your cluster, tower, floor and date. Call 054 707 0472 or{" "}
          <Link href="/contact-us">send your JLT details</Link>, and we will
          reply with a price and a plan for the entrance.
        </p>
      </QuoteSection>
    </>
  );
}
