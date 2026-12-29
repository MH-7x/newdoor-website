import Link from "next/link";
import heroImg from "@/public/images/movers-packers-fujairah-mountain-road.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  TruckIcon,
  CompassIcon,
  BoxIcon,
  TagIcon,
  ShieldIcon,
  CalendarIcon,
  ClipboardIcon,
  OfficeIcon,
  StorageIcon,
  CheckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Fujairah | East Coast Home Moves",
  description:
    "Movers and packers in Fujairah and Dibba for flats, villas and offices. Learn how we load for mountain roads, what affects the cost and how to prepare.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah",
  ogImage:
    "https://newdoormoversandpackers.com/images/movers-packers-fujairah-mountain-road.webp",
  ogImageAlt:
    "A white moving truck drives on a wide road through the dry brown Hajar mountains near Fujairah",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah",
      name: "Movers and Packers in Fujairah | East Coast Home Moves",
      description:
        "Movers and packers in Fujairah and Dibba for flats, villas and offices. Learn how we load for mountain roads, what affects the cost and how to prepare.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/movers-packers-fujairah-mountain-road.webp",
        caption:
          "A white moving truck drives on a wide road through the dry brown Hajar mountains near Fujairah",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#service",
      name: "Movers and Packers in Fujairah",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah",
      description:
        "Movers and packers in Fujairah and Dibba for flats, villas and offices. Learn how we load for mountain roads, what affects the cost and how to prepare.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Fujairah",
      },
      image:
        "https://newdoormoversandpackers.com/images/movers-packers-fujairah-mountain-road.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#breadcrumb",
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
          name: "Movers and Packers in Fujairah",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-fujairah#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does a Fujairah move take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A small flat can be done in a day. A larger home with full packing needs two. The road is only part of it. Most of the time goes into packing and rebuilding.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer storage in Fujairah?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our storage partner's facility can keep your furniture between moves. We collect it, store it and deliver it to Fujairah later.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move fragile items over the mountains?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We wrap them twice, pack them tightly and load them where the movement is smallest, low and close to the front of the truck.",
          },
        },
        {
          "@type": "Question",
          name: "What should I ask before I book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ask how many trucks are planned, who does the dismantling, what time the truck leaves and what the insurance covers.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move garden and beach equipment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Kayaks, bicycles, barbecues and outdoor sets are common on the east coast. Wash off sand and salt, let everything dry, and empty any fuel. Tell us the length of a kayak or a board, because it can decide the truck.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also move homes from Fujairah to Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, in both directions. We also cover Sharjah and Ras Al Khaimah.",
          },
        },
      ],
    },
  ],
};

export default function FujairahMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Fujairah"
        h1="Movers and Packers in Fujairah, From Dubai to the East Coast"
        image={heroImg}
        imageAlt="A white moving truck drives on a wide road through the dry brown Hajar mountains near Fujairah"
      >
        <p>
          Fujairah sits on the other side of the mountains, on the Gulf of Oman.
          For a moving truck, that means a long drive with bends, slopes and a
          full load behind the driver. NewDoor&apos;s movers and packers in
          Fujairah prepare your furniture for that road, not just for the lift.
        </p>
        <p>
          We move homes and offices between Dubai and Fujairah, Dibba and the
          towns nearby. Movers in Fujairah who know the mountain road pack for
          it, and so do we. Call 054 707 0472, day or night, for a free quote.
        </p>
      </PageHero>

      {/* Why the route matters + Moving to Fujairah: which area? */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why the route matters
              </h2>
            </div>
            <p>
              On a flat city road, a load mostly stays where you put it. On a
              mountain highway it leans in every bend and presses forward on
              every downhill. That is when badly packed boxes collapse and doors
              swing open.
            </p>
            <p className="font-semibold text-[#191919]">
              This is how we prepare:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Doors and drawers are tied or taped shut, with cloth under the
                  tape on finished wood.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Tall furniture stands against the front wall, strapped high
                  and low.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Boxes are packed full. A half-empty box folds under the one
                  above it.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Fridges stand upright and are held on both sides.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Glass and mirrors stand along the length of the truck, never
                  across it.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  The driver leaves with time to spare, so there is no reason to
                  rush.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving to Fujairah: which area?
              </h2>
            </div>
            <p>
              <strong className="text-[#191919]">Fujairah city.</strong> Flats
              near the corniche and the main streets need a lift check and a
              place to park. Al Faseel, close to the sea, has villas as well as
              apartments.
            </p>
            <p>
              <strong className="text-[#191919]">
                Sakamkam and the northern side.
              </strong>{" "}
              Homes here are mostly apartments and family houses, with easier
              parking than the centre.
            </p>
            <p>
              <strong className="text-[#191919]">Merashid.</strong> A mix of
              flats and villas. Ask if the truck can stop at the gate, because
              some streets are narrow.
            </p>
            <p>
              <strong className="text-[#191919]">Dibba.</strong> It is further
              north, so we add travel time. For a large home, plan to unload the
              same evening or early the next day.
            </p>
            <p>
              <strong className="text-[#191919]">
                Beach and mountain homes.
              </strong>{" "}
              Holiday houses may have steps, gravel or a steep drive. Send a
              video of the last fifty metres before you ask for a price.
            </p>
          </div>
        </div>
      </section>

      {/* Services our house movers offer */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Services our house movers offer
              </h2>
            </div>
            <p>Three levels cover almost every move.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">Basic</h3>
              <p>
                You do the packing and take the beds apart. We bring the truck,
                the blankets and the people to load, drive and unload. It suits
                single people and small flats.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">Standard</h3>
              <p>
                We dismantle the furniture, wrap it, pack the fragile things and
                rebuild everything in the new home. You pack the ordinary boxes.
                For many families it is the best balance between cost and
                effort.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">Complete</h3>
              <p>
                We pack the whole home and unpack it at the other end. You carry
                your personal bag and your documents. It suits large villas and
                people who cannot take time off.
              </p>
            </div>
          </div>

          <p className="font-semibold text-[#191919]">
            You can mix the levels. For example, take the basic service and add
            the kitchen.
          </p>
        </div>
      </section>

      {/* What does a moving company in Fujairah cost? */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What does a moving company in Fujairah cost?
              </h2>
            </div>
            <p>
              The distance is fixed, so the volume decides the price. A studio
              that fills a quarter of a truck and a villa that needs two trucks
              travel the same road at very different costs.
            </p>
            <p className="font-semibold text-[#191919]">We look at:</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>The list of furniture and the number of boxes</li>
              <li>The number of trucks and trips</li>
              <li>The service level</li>
              <li>Stairs, lifts and walking distance at both homes</li>
              <li>
                Special pieces, such as a{" "}
                <Link href="/safe-movers-in-dubai">steel safe</Link> or a stone
                table
              </li>
              <li>The date</li>
            </ol>
            <p>
              Our prices for moves within Dubai begin at AED 683 for a studio
              and AED 2,468 for a small villa. Prices include 5% VAT. A Fujairah
              move costs more, because the truck and the crew are away for most
              of the day. You will have the exact figure in writing before you
              decide.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <h3 className="text-xl sm:text-2xl font-bold text-[#191919]">
              How to find cheap movers and packers in Fujairah
            </h3>
            <p>
              Ask for quotes that describe the same job. One company may include
              dismantling, and another may not. Then ask if the truck will be
              yours alone or shared with another customer&apos;s goods. Sharing
              can be cheaper, but your items may be handled more often and
              arrive later. With NewDoor, the quote states what you are getting.
            </p>
            <p>
              The best saving is to move less. Freezers, old wardrobes and gym
              machines are often worth less than the space they take in the
              truck.
            </p>
            <p className="font-semibold text-[#191919]">
              Call 054 707 0472 with your list, and we will price the drive and
              the work together.
            </p>
          </div>
        </div>
      </section>

      {/* Move with friends or book a crew? (dark charcoal band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Move with friends or book a crew?
              </h2>
            </div>
            <p>
              Some people hire a pickup and ask friends to help. For a few
              boxes, that is fine. For a full home on a mountain road, think
              about three things.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Security.</strong> An open
                vehicle leaves everything visible and exposed to sun and wind
                for the whole trip. A closed truck does not.
              </p>
            </div>
            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Effort.</strong> After loading,
                driving and unloading, someone still has to rebuild the beds.
              </p>
            </div>
            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Responsibility.</strong> A
                company with a trade licence and insurance has to answer for its
                work. NewDoor has both. Ask how the cover works before you book.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A timetable for a Dubai to Fujairah move */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              A timetable for a Dubai to Fujairah move
            </h2>
          </div>
          <p>
            This is an example for a two-bedroom flat. Your day may differ.
          </p>
          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Time
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What happens
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Day before
                </td>
                <td className="px-4 py-3.5">
                  Fragile items, kitchen and books are packed
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Early morning
                </td>
                <td className="px-4 py-3.5">
                  Beds and wardrobes come apart, loading starts
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Late morning
                </td>
                <td className="px-4 py-3.5">
                  The truck leaves, outside the restricted hours for trucks in
                  Dubai
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Afternoon
                </td>
                <td className="px-4 py-3.5">
                  Arrival, unloading and floor protection at the new home
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Early evening
                </td>
                <td className="px-4 py-3.5">
                  Beds rebuilt, boxes in their rooms, final check with you
                </td>
              </tr>
            </tbody>
          </DataTable>
          <p className="font-semibold text-[#191919]">
            A three-bedroom villa is more comfortable over two days.
          </p>
        </div>
      </section>

      {/* How to prepare for the movers (with packing-materials-boxes-bubble-wrap.webp) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <ContentImage
                src={packingImg}
                alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How to prepare for the movers
                </h2>
              </div>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Arrange the electricity and water. In Fujairah, this is
                  normally done with Etihad Water and Electricity, not with
                  DEWA.
                </li>
                <li>Ask your Dubai building about its move-out permit.</li>
                <li>
                  Tell us about steps, gravel or narrow gates at the new
                  address.
                </li>
                <li>
                  Empty the fridge two days before. Food will not survive the
                  trip in a closed truck.
                </li>
                <li>
                  Pack a car box with water, snacks, chargers, medicine, tools
                  and clean sheets.
                </li>
                <li>
                  Take meter readings and photos in the old home before you hand
                  over the keys.
                </li>
                <li>
                  Keep children and pets in the car with you, with extra time
                  for stops.
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#DFE1E4]">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <OfficeIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Offices, shops and hotels
                </h2>
              </div>
              <p>
                Fujairah has a busy port, hotels and many small businesses. We
                can move office desks, files, display units and boxed stock.
                Tell us your working hours and we will try to keep the move
                outside them. The{" "}
                <Link href="/office-movers-in-dubai">office movers</Link> page
                has a checklist you can use.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  If the new home is not ready
                </h2>
              </div>
              <p>
                We can hold your things at our partner&apos;s facility and drive
                them over when you call. Prepare them as our{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                page explains, since long storage and a long drive both punish
                poor wrapping.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving to Fujairah
          </h2>
          <div className="space-y-3">
            <FaqItem question="How long does a Fujairah move take?" defaultOpen>
              <p>
                A small flat can be done in a day. A larger home with full
                packing needs two. The road is only part of it. Most of the time
                goes into packing and rebuilding.
              </p>
            </FaqItem>
            <FaqItem question="Do you offer storage in Fujairah?">
              <p>
                Our storage partner&apos;s facility can keep your furniture
                between moves. We collect it, store it and deliver it to
                Fujairah later.
              </p>
            </FaqItem>
            <FaqItem question="Can you move fragile items over the mountains?">
              <p>
                Yes. We wrap them twice, pack them tightly and load them where
                the movement is smallest, low and close to the front of the
                truck.
              </p>
            </FaqItem>
            <FaqItem question="What should I ask before I book?">
              <p>
                Ask how many trucks are planned, who does the dismantling, what
                time the truck leaves and what the insurance covers.
              </p>
            </FaqItem>
            <FaqItem question="Can you move garden and beach equipment?">
              <p>
                Yes. Kayaks, bicycles, barbecues and outdoor sets are common on
                the east coast. Wash off sand and salt, let everything dry, and
                empty any fuel. Tell us the length of a kayak or a board,
                because it can decide the truck.
              </p>
            </FaqItem>
            <FaqItem question="Do you also move homes from Fujairah to Dubai?">
              <p>
                Yes, in both directions. We also cover{" "}
                <Link href="/movers-and-packers-in-sharjah">Sharjah</Link> and{" "}
                <Link href="/movers-and-packers-in-ras-al-khaimah">
                  Ras Al Khaimah
                </Link>
                .
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in Fujairah"
        idPrefix="fujairah-quote"
        submitLabel="Send your Fujairah moving request"
      >
        <p>
          Send us your list, photos of the large items and a video of the
          entrance at the new home. Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">send your Fujairah moving request</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
