import Link from "next/link";
import heroImg from "@/public/images/nad-al-sheba-villa-movers-courtyard.webp";
import storageImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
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
  StorageIcon,
  SofaIcon,
  BoxIcon,
  TruckIcon,
  TagIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Nad Al Sheba | Villas & Storage",
  description:
    "Movers and packers in Nad Al Sheba 1 to 4 for family villas and new townhouses. Packing, storage and permit advice, with a free visit and quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba",
  ogImage:
    "https://newdoormoversandpackers.com/images/nad-al-sheba-villa-movers-courtyard.webp",
  ogImageAlt:
    "Movers stack labelled boxes in the walled courtyard of a large family villa in Nad Al Sheba, Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba",
      name: "Movers and Packers in Nad Al Sheba | Villas & Storage",
      description:
        "Movers and packers in Nad Al Sheba 1 to 4 for family villas and new townhouses. Packing, storage and permit advice, with a free visit and quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/nad-al-sheba-villa-movers-courtyard.webp",
        caption:
          "Movers stack labelled boxes in the walled courtyard of a large family villa in Nad Al Sheba, Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#service",
      name: "Movers and Packers in Nad Al Sheba",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba",
      description:
        "Movers and packers in Nad Al Sheba 1 to 4 for family villas and new townhouses. Packing, storage and permit advice, with a free visit and quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Nad Al Sheba",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/nad-al-sheba-villa-movers-courtyard.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#breadcrumb",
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
          name: "Movers and Packers in Nad Al Sheba",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-sheba#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you move a custom-made majlis?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We record the order of the sections and rebuild it the same way. If the new room has another shape, ask your upholsterer to adjust it.",
          },
        },
        {
          "@type": "Question",
          name: "Do you send women packers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Please ask when you book. We will tell you honestly what the available crew looks like for your date.",
          },
        },
        {
          "@type": "Question",
          name: "Can part of my furniture be stored and part delivered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We load the truck in two sections and make two lists.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a five-bedroom villa take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually two days with packing. A house with a large majlis and two kitchens may need a third.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work during Ramadan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ask us for your date. Working hours change in that month, and an evening start may suit your family better if the location permits it.",
          },
        },
        {
          "@type": "Question",
          name: "Is the Gardens project covered?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. New townhouses and villas there often need extra floor protection on the first move.",
          },
        },
      ],
    },
  ],
};

export default function NadAlShebaMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Nad Al Sheba"
        h1="Movers and Packers in Nad Al Sheba for Family Villas"
        image={heroImg}
        imageAlt="Movers stack labelled boxes in the walled courtyard of a large family villa in Nad Al Sheba, Dubai"
      >
        <p>
          Homes in Nad Al Sheba are built for large families. A villa may have a
          majlis with seats for twenty, two kitchens, staff rooms and a
          courtyard full of toys. NewDoor&apos;s movers and packers in Nad Al
          Sheba bring enough people for that, and a list that makes sure the
          second kitchen is not forgotten.
        </p>
        <p className="font-semibold text-[#191919]">
          For a free visit, call 054 707 0472.
        </p>
      </PageHero>

      {/* Nad Al Sheba 1, 2, 3 and 4 + Do you need a permit? */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Nad Al Sheba 1, 2, 3 and 4
              </h2>
            </div>
            <p>The area lies along the Dubai-Al Ain Road and has four parts.</p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Nad Al Sheba 1</strong>{" "}
                includes Meydan, so it has apartments as well as villas.
              </li>
              <li>
                <strong className="text-[#191919]">Nad Al Sheba 2</strong> is
                mostly villas on quiet streets.
              </li>
              <li>
                <strong className="text-[#191919]">Nad Al Sheba 3</strong> has
                gated developments and several schools close by.
              </li>
              <li>
                <strong className="text-[#191919]">Nad Al Sheba 4</strong> is
                mainly residential, with parks and everyday shops.
              </li>
            </ul>
            <p>
              Nad Al Sheba Gardens is a newer project of townhouses and detached
              villas on two floors, with three to five bedrooms and from about
              2,600 to 5,600 square feet. Nad Al Sheba Villas is another
              separate development. Please give us the full name, since
              &ldquo;Nad Al Sheba villa&rdquo; describes thousands of homes.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Do you need a permit?
              </h2>
            </div>
            <p>It depends on your address.</p>
            <p>
              <strong className="text-[#191919]">On an open street</strong>{" "}
              there is usually no community office. You still need to keep space
              for the truck and respect your neighbours.
            </p>
            <p>
              <strong className="text-[#191919]">
                In Nad Al Sheba Villas and Meydan
              </strong>{" "}
              the answer is different. Dubai Holding Community Management lists
              both. Its rules ask for a move-in permit at least three days
              before the date, and removal work is limited to daytime from
              Monday to Saturday.
            </p>
            <p>
              <strong className="text-[#191919]">
                In other gated projects
              </strong>{" "}
              ask the security desk or the developer. Get the working hours, the
              vehicle size and the list of papers for the crew.
            </p>
            <p>
              We send our trade licence and vehicle papers as soon as you know
              who needs them.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers in Nad Al Sheba: rooms that need their own plan */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <VillaIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Villa movers in Nad Al Sheba: rooms that need their own plan
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 space-y-2">
                <h3 className="text-xl font-bold text-[#191919]">The majlis</h3>
                <p>
                  Majlis seating is often made to measure and fixed in long
                  sections. We photograph the layout, number every section from
                  left to right, and wrap the fabric before the wood. Large
                  carpets are rolled, not folded. Curtains with heavy rails come
                  down after the furniture is out.
                </p>
              </div>

              <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 space-y-2">
                <h3 className="text-xl font-bold text-[#191919]">
                  Two kitchens
                </h3>
                <p>
                  Many homes have a show kitchen inside and a working kitchen
                  outside. The outside one has the heavy pots, the freezer and
                  the gas cooker. A qualified technician must disconnect the
                  gas. We do not transport gas cylinders.
                </p>
              </div>

              <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 space-y-2">
                <h3 className="text-xl font-bold text-[#191919]">
                  Staff rooms and stores
                </h3>
                <p>
                  These rooms have beds, cupboards and boxes from the last move.
                  Open those boxes now. If nobody has missed the contents for
                  three years, they may not need to travel again.
                </p>
              </div>

              <p className="nd-prose pt-1">
                Villa movers in Nad Al Sheba should walk through all of this
                before giving you a price. You can compare our method on the
                main <Link href="/villa-movers-in-dubai">villa page</Link>.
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
        </div>
      </section>

      {/* Dark Charcoal Band: Packing and storage in Nad Al Sheba */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Packing and storage in Nad Al Sheba
              </h2>
            </div>
            <p>
              Many families here build, extend or renovate. The furniture has to
              go somewhere while the floor is replaced or the new house is
              finished. Packing and storage in Nad Al Sheba can be arranged as
              one job:
            </p>
            <ol className="space-y-3">
              <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                  1
                </span>
                <span>
                  We visit and separate what you need every week from what can
                  be stored.
                </span>
              </li>
              <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                  2
                </span>
                <span>
                  Each stored item gets a number, a photo and a line on the
                  inventory.
                </span>
              </li>
              <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                  3
                </span>
                <span>
                  Wood, fabric and electronics are packed for a long rest, with
                  room for air.
                </span>
              </li>
              <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                  4
                </span>
                <span>
                  The load goes to our partner&apos;s facility with CCTV,
                  climate control and fire protection.
                </span>
              </li>
              <li className="flex items-start gap-3.5 bg-[#242424] border border-[#2E2E2E] p-4">
                <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                  5
                </span>
                <span>
                  When the builder has really finished, we bring it back by
                  room.
                </span>
              </li>
            </ol>
            <p>
              Building work often takes longer than planned. Ask for the monthly
              terms and the notice period at the beginning, not when the delay
              happens. More answers are on the{" "}
              <Link href="/furniture-storage-in-dubai">
                furniture storage page
              </Link>
              .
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

      {/* Single pieces + Three generations */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Furniture movers in Nad Al Sheba for single pieces
              </h2>
            </div>
            <p>
              You may want to send a bedroom set to a married son, collect a
              dining table from an auction, or move gym equipment from the
              garage to the first floor. Furniture movers in Nad Al Sheba can do
              this without a full crew. Send photos, sizes and both locations.
              We will tell you if two people are enough.
            </p>
            <p>
              For treadmills and multi-gyms, look for the manual. It saves about
              half of the time needed to take them apart. The{" "}
              <Link href="/furniture-movers-in-dubai">
                furniture movers page
              </Link>{" "}
              has more examples.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in Nad Al Sheba with three generations
              </h2>
            </div>
            <p>
              Moving a home with grandparents and small children needs comfort
              as well as strength.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Prepare one finished room at the new house before the family
                arrives. A chair, a bed, cold water and a working AC are enough.
              </li>
              <li>
                Keep medicine, prayer items, baby food and documents in a bag
                that never goes into the truck.
              </li>
              <li>Choose a start time that avoids the afternoon heat.</li>
              <li>
                Give one adult the job of answering the movers&apos; questions,
                and another the job of looking after people.
              </li>
            </ul>
            <p>
              House shifting in Nad Al Sheba often happens between two homes of
              the same family, a few streets apart. In that case we can work
              over several mornings and leave the afternoons quiet.
            </p>
          </div>
        </div>
      </section>

      {/* Roads and trucks + What the move costs */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Roads and trucks
              </h2>
            </div>
            <p>
              The Dubai-Al Ain Road and Al Khail Road are the main connections.
              Al Meydan Street is on Dubai&apos;s list of roads where trucks are
              restricted, so our driver will not use it as a shortcut. Inside
              the residential streets, a 3-ton truck can normally stop beside
              the wall. If the gate is wide and the courtyard floor is strong,
              we may load inside.
            </p>
            <p>
              Check with the family that no underground tank or soft paving lies
              below the place where the truck will stand.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What the move costs
              </h2>
            </div>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Home
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    From
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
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
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    One-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. Larger villas are priced after the visit.
              The majlis, the second kitchen, the stores and the number of days
              have the biggest effect.
            </p>
            <p className="font-semibold text-[#191919]">
              To have your villa priced, call 054 707 0472 and choose a day for
              the visit.
            </p>
          </div>
        </div>
      </section>

      {/* Working with a team you can check */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Working with a team you can check
              </h2>
            </div>
            <p>
              NewDoor began in 2012 and works from Al Quoz, not far away. We
              have more than ten workers of our own, trucks, a trade licence and
              insurance. If a very large home needs extra vehicles, a partner
              supplies them and we remain responsible for the plan. Movers in
              Nad Al Sheba should be happy to explain these things before you
              pay anything.
            </p>
            <p>
              If you are choosing a moving company in Nad Al Sheba, compare how
              each one deals with the majlis and the second kitchen. Our house
              movers list both on the quote. Relocation to another emirate and
              small office moves can be arranged too.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Nad Al Sheba
          </h2>
          <div className="space-y-3">
            <FaqItem question="Can you move a custom-made majlis?" defaultOpen>
              <p>
                Yes. We record the order of the sections and rebuild it the same
                way. If the new room has another shape, ask your upholsterer to
                adjust it.
              </p>
            </FaqItem>
            <FaqItem question="Do you send women packers?">
              <p>
                Please ask when you book. We will tell you honestly what the
                available crew looks like for your date.
              </p>
            </FaqItem>
            <FaqItem question="Can part of my furniture be stored and part delivered?">
              <p>
                Yes. We load the truck in two sections and make two lists.
              </p>
            </FaqItem>
            <FaqItem question="How long does a five-bedroom villa take?">
              <p>
                Usually two days with packing. A house with a large majlis and
                two kitchens may need a third.
              </p>
            </FaqItem>
            <FaqItem question="Do you work during Ramadan?">
              <p>
                Ask us for your date. Working hours change in that month, and an
                evening start may suit your family better if the location
                permits it.
              </p>
            </FaqItem>
            <FaqItem question="Is the Gardens project covered?">
              <p>
                Yes. New townhouses and villas there often need extra floor
                protection on the first move.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Near Nad Al Sheba */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Near Nad Al Sheba
          </h2>
          <p>
            We also serve{" "}
            <Link href="/movers-and-packers-in-business-bay">Business Bay</Link>
            ,{" "}
            <Link href="/movers-and-packers-in-dubai-silicon-oasis">
              Dubai Silicon Oasis
            </Link>{" "}
            and <Link href="/movers-and-packers-in-al-barari">Al Barari</Link>.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Plan your move with movers and packers in Nad Al Sheba"
        idPrefix="nad-al-sheba-quote"
        submitLabel="Request a home visit"
      >
        <p>
          Tell us which part you live in and how many rooms need packing. Call
          054 707 0472, send a WhatsApp video, or{" "}
          <Link href="/contact-us">request a home visit</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
