import Link from "next/link";
import heroImg from "@/public/images/al-khawaneej-movers-majlis-villa.webp";
import majlisImg from "@/public/images/majlis-seating-packing-covers.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ClipboardIcon,
  CompassIcon,
  SofaIcon,
  BoxIcon,
  VillaIcon,
  TagIcon,
  ShieldIcon,
  CalendarIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Khawaneej | Family Villas",
  description:
    "Movers and packers in Al Khawaneej for large family villas with majlis rooms, outdoor kitchens and gardens. Book a free survey and get a clear plan.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-khawaneej-movers-majlis-villa.webp",
  ogImageAlt:
    "Movers carry long majlis cushions from the side entrance of a traditional walled villa in Al Khawaneej",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej",
      name: "Movers and Packers in Al Khawaneej | Family Villas",
      description:
        "Movers and packers in Al Khawaneej for large family villas with majlis rooms, outdoor kitchens and gardens. Book a free survey and get a clear plan.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-khawaneej-movers-majlis-villa.webp",
        caption:
          "Movers carry long majlis cushions from the side entrance of a traditional walled villa in Al Khawaneej",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#service",
      name: "Movers and Packers in Al Khawaneej",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej",
      description:
        "Movers and packers in Al Khawaneej for large family villas with majlis rooms, outdoor kitchens and gardens. Book a free survey and get a clear plan.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Khawaneej",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-khawaneej-movers-majlis-villa.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#breadcrumb",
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
          name: "Movers and Packers in Al Khawaneej",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-khawaneej#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What are your movers trained to do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The work calls for safe lifting, correct wrapping for each material, dismantling in the right order and securing a load in the truck. Unusual pieces are discussed with the team leader before anyone touches them.",
          },
        },
        {
          "@type": "Question",
          name: "Can you carry chemicals, paint or gas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. We do not transport dangerous materials. Ask the supplier to collect them, or use an approved disposal service.",
          },
        },
        {
          "@type": "Question",
          name: "Can a woman be present to direct the family rooms?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Of course. Tell us who will give instructions for each part of the house, and the crew will wait for that person before entering private rooms.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move homes from Al Khawaneej to Sharjah?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The two areas are close, so it can often be done in the same time as a move within Dubai. Read about papers and road hours on our Sharjah page.",
          },
        },
        {
          "@type": "Question",
          name: "How early should we call?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Two to four weeks before the move is best for a large villa. Before Ramadan, Eid and the school holidays, call earlier.",
          },
        },
      ],
    },
  ],
};

export default function AlKhawaneejMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Al Khawaneej"
        h1="Movers and Packers in Al Khawaneej for Large Family Villas"
        image={heroImg}
        imageAlt="Movers carry long majlis cushions from the side entrance of a traditional walled villa in Al Khawaneej"
      >
        <p>
          Homes in Al Khawaneej are built for family and guests. Two majlis
          rooms, two kitchens, a yard and space for three generations are normal
          here. A quote based on &quot;a five-bedroom villa&quot; misses half of
          it. NewDoor&apos;s movers and packers in Al Khawaneej come to look
          first, free of charge, and then plan the work.
        </p>
        <p className="font-semibold text-white">
          Call or WhatsApp 054 707 0472 to choose a time for the survey.
        </p>
      </PageHero>

      {/* Free survey + Al Khawaneej 1 and 2 */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What we look at during the free survey
              </h2>
            </div>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">The entrances.</strong> Many
                villas have a separate door for the men&apos;s majlis. Using
                both doors lets two teams work without crossing.
              </li>
              <li>
                <strong className="text-[#191919]">The yard.</strong> We check
                if the truck can come inside the gate, and if there is shade for
                wrapped furniture.
              </li>
              <li>
                <strong className="text-[#191919]">The outside kitchen.</strong>{" "}
                Large pots, gas cookers, freezers and shelves are heavy and
                often greasy, so they need their own packing.
              </li>
              <li>
                <strong className="text-[#191919]">The upper floor.</strong>{" "}
                Bedrooms and the family sitting room are usually upstairs, so we
                measure the staircase.
              </li>
              <li>
                <strong className="text-[#191919]">The extra rooms.</strong>{" "}
                Maid&apos;s room, driver&apos;s room, laundry, tent and store.
              </li>
              <li>
                <strong className="text-[#191919]">The new home.</strong> If
                you can send photos or a plan, we can already decide the order
                of the rooms.
              </li>
            </ul>
            <p className="font-semibold text-[#191919]">
              After the survey you have a price, the number of days and a list
              of what is included.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 self-start">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Al Khawaneej 1 and Al Khawaneej 2
              </h2>
            </div>
            <p>
              <strong className="text-[#191919]">Al Khawaneej 1</strong> is
              mainly residential, with villas on wide streets. A 3-ton truck can
              normally park near the gate.
            </p>
            <p>
              <strong className="text-[#191919]">Al Khawaneej 2</strong> has
              farms, stables and nurseries as well as homes. Some properties are
              at the end of a sand track. Tell us about the surface, any low
              gate and any overhead cables. If the ground is soft, we stop on
              the hard road and use a smaller vehicle for the last part.
            </p>
            <p>
              The main routes are Al Khawaneej Street, Al Amardi Street and
              Emirates Road. Trucks have restricted hours on several roads in
              this part of the city, including residential parts of Al Mizhar
              and Muhaisnah nearby. We check the route before we promise a start
              time.
            </p>
            <p>
              Private villas are often not under a developer, so there may be no
              community permit to request. If your home is inside a managed
              compound, ask its office about hours and gate papers.
            </p>
          </div>
        </div>
      </section>

      {/* Moving a majlis */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a majlis
              </h2>
            </div>
            <p>
              The majlis is the room guests see, so it deserves its own plan.
            </p>
            <p>
              <strong className="text-[#191919]">Seating.</strong> Long sections
              are numbered from left to right and photographed in place. Each
              one gets a cloth cover, then a blanket. We do not put film
              directly on velvet or embroidery, because heat and trapped
              moisture leave marks.
            </p>
            <p>
              <strong className="text-[#191919]">Carpets.</strong> They are
              vacuumed, rolled with the pile inside and tied in several places.
              Large carpets need three or four people. Folding them leaves lines
              that take weeks to disappear.
            </p>
            <p>
              <strong className="text-[#191919]">Coffee sets and trays.</strong>{" "}
              Dallahs, cups, incense burners and trays are wrapped one by one in
              paper and packed in a small strong box. Empty any charcoal and ash
              first.
            </p>
            <p>
              <strong className="text-[#191919]">Curtains.</strong> Heavy
              curtains are taken down, folded over a clean sheet and hung again
              at the new home if you add curtain fitting.
            </p>
            <p className="font-semibold text-[#191919]">
              We rebuild the majlis early at the new villa. In many families,
              visitors arrive before the boxes are open.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={majlisImg}
              alt="A mover slides a cloth cover over a long majlis seat section beside a rolled carpet"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Dark section: Moving services in Al Khawaneej you can choose from */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Moving services in Al Khawaneej you can choose from
          </h2>
          <ol className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E] list-decimal list-inside marker:font-bold marker:text-[#FFAD2B]">
            <li className="py-4 text-white">
              Full packing for the complete villa, with all packing materials
            </li>
            <li className="py-4 text-white">
              Packing only for kitchens, glass and majlis items
            </li>
            <li className="py-4 text-white">
              Dismantling and rebuilding of beds, wardrobes and tables
            </li>
            <li className="py-4 text-white">
              Loading, transport and unloading
            </li>
            <li className="py-4 text-white">Unpacking and placing by room</li>
            <li className="py-4 text-white">
              AC removal, TV mounting and curtain fitting
            </li>
            <li className="py-4 text-white">
              Storage with our partner if the new villa is not finished
            </li>
          </ol>
          <p className="max-w-4xl nd-prose-dark">
            Building or extending your home? Many families here do. You can move
            part of the furniture to{" "}
            <Link href="/furniture-storage-in-dubai">furniture storage</Link> and
            keep only the rooms you are using.
          </p>
        </div>
      </section>

      {/* Two kitchens, one plan */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Two kitchens, one plan
              </h2>
            </div>
            <p>
              A family kitchen and an outside kitchen should not be packed
              together.
            </p>
          </div>

          <DataTable className="border-t-4 border-t-[#191919]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Inside kitchen
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Outside kitchen
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 align-top">
                  Plates, glasses, small machines
                </td>
                <td className="px-4 py-3.5 align-top">
                  Large pots, trays, grills, gas cookers
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 align-top">
                  Packed in paper and divided boxes
                </td>
                <td className="px-4 py-3.5 align-top">
                  Washed, dried and wrapped to keep grease off other items
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 align-top">
                  Packed the evening before
                </td>
                <td className="px-4 py-3.5 align-top">
                  Packed two or three days before
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 align-top">Unpacked first</td>
                <td className="px-4 py-3.5 align-top">
                  Unpacked when the family is ready to cook for guests
                </td>
              </tr>
            </tbody>
          </DataTable>

          <p className="max-w-4xl">
            Gas cylinders cannot go in our truck. Ask your gas supplier to
            disconnect and move them. Fuel, chemicals and pool or farm products
            stay out of the load as well.
          </p>
        </div>
      </section>

      {/* Large household + What it costs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a large household comfortably
              </h2>
            </div>
            <p>
              When grandparents, children and staff all move on the same day,
              timing matters more than speed.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Prepare one finished bedroom at the new villa before the older
                relatives arrive.
              </li>
              <li>
                Move on a day when the children are at school, or ask relatives
                to host them.
              </li>
              <li>
                Give the house staff a written list of what stays, what goes and
                what is given away.
              </li>
              <li>
                Keep prayer mats, medicine, phone chargers and water in the car.
              </li>
              <li>
                Plan around prayer times and family meals. Tell the team leader,
                and we fit the breaks to them.
              </li>
            </ul>
            <p>
              Animals need separate transport. Horses, goats, birds and
              aquariums are not something a furniture mover should carry.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What it costs
              </h2>
            </div>
            <p>
              Our villa prices begin at AED 2,468 (three bedrooms) and AED 3,308
              (five bedrooms). Prices include 5% VAT. Homes in Al Khawaneej are
              often larger than that, so the survey decides the real price. The
              biggest factors are the number of truckloads, the two kitchens,
              the majlis furniture and the distance to the new home.
            </p>
            <p>
              To keep the price competitive, we show each part of the work on
              its own line. Remove what you want to do yourself. Many households
              pack clothes and linen on their own and leave the heavy and
              delicate work to us.
            </p>
            <p>
              You can read more about crews, stairs and summer moves on the{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link> page. If
              you only have a few large pieces, ask our{" "}
              <Link href="/furniture-movers-in-dubai">furniture movers</Link>.
            </p>
            <p className="font-semibold text-[#191919]">
              Call 054 707 0472 to ask for the survey, or send a video of the
              majlis and both kitchens first.
            </p>
          </div>
        </div>
      </section>

      {/* Recognise best movers + Two-day example */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How to recognise the best movers in Al Khawaneej
              </h2>
            </div>
            <p>
              The best movers in Al Khawaneej for your family will ask to see
              the house. They will notice the second kitchen, ask about the
              majlis and tell you honestly if one day is not enough.
            </p>
            <p>
              Ask how the crew has been trained to handle carpets, long seating
              and carved doors. Ask who will be the team leader and if that
              person speaks a language your parents understand. Then check the
              licence and the insurance.
            </p>
            <p>
              NewDoor has both, has worked since 2012, and has a team of more
              than ten people with its own trucks. Support does not stop when
              the truck leaves. If a bed squeaks or a door does not close the
              next day, call us.
            </p>
            <p>
              A moving company in Al Khawaneej should also be able to split a
              relocation between two homes, for example when a son or daughter
              moves out at the same time. Our house movers can load for both
              addresses and keep the lists apart.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4 self-start">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                A two-day example for a five-bedroom villa
              </h2>
            </div>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Day one, morning:</strong>{" "}
                guest rooms, storeroom and outside kitchen are packed.
              </li>
              <li>
                <strong className="text-[#191919]">Day one, afternoon:</strong>{" "}
                majlis items, books and decorations are wrapped. Unused
                wardrobes come apart.
              </li>
              <li>
                <strong className="text-[#191919]">Day two, early:</strong>{" "}
                bedrooms are dismantled and the first truck leaves.
              </li>
              <li>
                <strong className="text-[#191919]">Day two, midday:</strong> the
                first team rebuilds beds while the second load is on its way.
              </li>
              <li>
                <strong className="text-[#191919]">Day two, evening:</strong>{" "}
                majlis placed, kitchen boxes in position, final walk with the
                family.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about shifting in Al Khawaneej
          </h2>
          <div className="space-y-3">
            <FaqItem question="What are your movers trained to do?" defaultOpen>
              <p>
                The work calls for safe lifting, correct wrapping for each
                material, dismantling in the right order and securing a load in
                the truck. Unusual pieces are discussed with the team leader
                before anyone touches them.
              </p>
            </FaqItem>
            <FaqItem question="Can you carry chemicals, paint or gas?">
              <p>
                No. We do not transport dangerous materials. Ask the supplier to
                collect them, or use an approved disposal service.
              </p>
            </FaqItem>
            <FaqItem question="Can a woman be present to direct the family rooms?">
              <p>
                Of course. Tell us who will give instructions for each part of
                the house, and the crew will wait for that person before
                entering private rooms.
              </p>
            </FaqItem>
            <FaqItem question="Do you move homes from Al Khawaneej to Sharjah?">
              <p>
                Yes. The two areas are close, so it can often be done in the
                same time as a move within Dubai. Read about papers and road
                hours on our{" "}
                <Link href="/movers-and-packers-in-sharjah">Sharjah page</Link>.
              </p>
            </FaqItem>
            <FaqItem question="How early should we call?">
              <p>
                Two to four weeks before the move is best for a large villa.
                Before Ramadan, Eid and the school holidays, call earlier.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Al Khawaneej"
        idPrefix="al-khawaneej-quote"
        submitLabel="Write to us through the form"
      >
        <p>
          Send your location pin to 054 707 0472 and choose a time for the free
          survey, or{" "}
          <Link href="/contact-us">write to us through the form</Link>. We also
          cover <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link>,{" "}
          <Link href="/movers-and-packers-in-nad-al-hamar">Nad Al Hamar</Link>{" "}
          and{" "}
          <Link href="/movers-and-packers-in-dubai-silicon-oasis">
            Dubai Silicon Oasis
          </Link>
          .
        </p>
      </QuoteSection>
    </>
  );
}
