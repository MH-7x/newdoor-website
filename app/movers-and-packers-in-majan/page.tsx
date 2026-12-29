import Link from "next/link";
import heroImg from "@/public/images/majan-dubailand-apartment-movers-ramp.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  ClockIcon,
  CalendarIcon,
  ApartmentIcon,
  TagIcon,
  BoxIcon,
  SofaIcon,
  StorageIcon,
  ShieldIcon,
  CheckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Majan Dubai | Apartment Moves",
  description:
    "Movers and packers in Majan, Dubailand, for studios and family flats. See clear starting prices, lift tips and permit steps, then ask for a free quote.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-majan",
  ogImage:
    "https://newdoormoversandpackers.com/images/majan-dubailand-apartment-movers-ramp.webp",
  ogImageAlt:
    "A mover steers a wrapped washing machine up a ramp beside a mid-rise apartment building in Majan, Dubailand",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-majan#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-majan",
      name: "Movers and Packers in Majan Dubai | Apartment Moves",
      description:
        "Movers and packers in Majan, Dubailand, for studios and family flats. See clear starting prices, lift tips and permit steps, then ask for a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/majan-dubailand-apartment-movers-ramp.webp",
        caption:
          "A mover steers a wrapped washing machine up a ramp beside a mid-rise apartment building in Majan, Dubailand",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-majan#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-majan#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-majan#service",
      name: "Movers and Packers in Majan",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-majan",
      description:
        "Movers and packers in Majan, Dubailand, for studios and family flats. See clear starting prices, lift tips and permit steps, then ask for a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Majan, Dubailand",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/majan-dubailand-apartment-movers-ramp.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-majan#breadcrumb",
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
          name: "Movers and Packers in Majan",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-majan",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-majan#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-majan#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How long does a studio take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "About half a day, including the drive inside Dubai, if your boxes are ready and the lift is free.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work in Liwan as well?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is next to Majan, and we cover both.",
          },
        },
        {
          "@type": "Question",
          name: "Can you bring only two people?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For a few items, yes. For a full flat, two people make the job slow and heavy lifting unsafe. We suggest a crew size after seeing photos.",
          },
        },
        {
          "@type": "Question",
          name: "What happens to old furniture I do not want?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can move it to a new owner. We do not leave it by the bins, because the community does not allow that.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move me from Majan to Sharjah?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. See our page about moving to Sharjah for the truck hours and tenancy papers.",
          },
        },
        {
          "@type": "Question",
          name: "Do you take the AC and the curtains down?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Both can be added to the quote, with curtain fitting at the new flat.",
          },
        },
      ],
    },
  ],
};

export default function MajanMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Majan"
        h1="Movers and Packers in Majan for Studios and Family Flats"
        image={heroImg}
        imageAlt="A mover steers a wrapped washing machine up a ramp beside a mid-rise apartment building in Majan, Dubailand"
      >
        <p>
          People choose Majan because the flats are practical and the rent makes
          sense. They want the same from a moving company. NewDoor&apos;s movers
          and packers in Majan give you a starting price, tell you what could
          change it, and let you do the easy parts yourself.
        </p>
        <p className="font-semibold text-white">
          A studio move starts from AED 683. For your own figure, message 054
          707 0472 on WhatsApp or call.
        </p>
      </PageHero>

      {/* Majan in short */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 lg:p-10 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Majan in short
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-1 text-[#5F6367] leading-relaxed">
              <p>
                Majan is part of Dubailand, just off Sheikh Mohammed bin Zayed
                Road. Most homes are apartments in low and mid-rise buildings,
                from studios to three bedrooms. Shops are usually on the ground
                floor.{" "}
                <Link href="/movers-and-packers-in-dubai-silicon-oasis">
                  Dubai Silicon Oasis
                </Link>{" "}
                is about ten minutes away by car, and Liwan is right beside it.
              </p>
              <p>
                The name causes confusion. Arjan is a different district near
                Motor City, and it is easy to drive to the wrong one. Always
                send a pin with the building name.
              </p>
              <p>
                There is little public transport inside the area, so nearly
                everyone drives. This is good to know for moving day: parking in
                front of the entrance is taken early, and a truck that arrives
                at nine may find no space at all.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Take the early lift */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={hallwayImg}
              alt="Two movers carry sealed cardboard boxes along a bright apartment corridor with floor protection"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClockIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Take the early lift
              </h2>
            </div>
            <p>
              The best advice for Majan is to start in the morning. By late
              morning the service lift is busy with deliveries, maintenance
              workers and other movers.
            </p>
            <p className="font-semibold text-[#191919]">
              Our plan for an average flat:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Pack the day before, or let us do it.</li>
              <li>
                Keep the hall free, with boxes stacked no higher than your
                chest.
              </li>
              <li>
                Meet security ten minutes before the slot and check that the
                lift pads are up.
              </li>
              <li>
                Send down boxes first. They fill the front of the truck and give
                the furniture something solid to stand against.
              </li>
              <li>
                Bring the mattress and the sofa last, since they are the first
                things you want in the new home.
              </li>
            </ol>
            <p>
              If your building has only one working lift, tell us. We may add a
              person at the bottom so the lift never waits.
            </p>
          </div>
        </div>
      </section>

      {/* Dark band: Permission to move + Apartment movers in Majan */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Permission to move
              </h2>
            </div>
            <p>
              Dubai Holding Community Management names Majan on its community
              list. Its general rules require a permit before you move in, ask
              for the request three days earlier, and keep moves to daytime
              hours from Monday to Saturday. You are responsible for damage in
              shared areas while moving.
            </p>
            <p>
              Not every block works through the same office. Ask your
              landlord&apos;s agent who manages the building, and get the lift
              and deposit rules from them in writing. A short email is enough.
            </p>
            <p>
              Rubbish is another rule worth knowing. Old furniture must not be
              left next to the community bins. If a wardrobe is not coming with
              you, sell it, give it away or arrange a paid collection before the
              day.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#232323] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Apartment movers in Majan: what you get
              </h2>
            </div>
            <p>
              Apartment movers in Majan can take on the full job or only the
              heavy half.
            </p>
            <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">Full service:</strong> we pack
                  every room, protect the furniture, move it, rebuild it and
                  unpack the kitchen.
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">Shared work:</strong> you fill
                  the boxes and we do the fragile things, the furniture and the
                  truck.
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">
                    Transport and lifting:
                  </strong>{" "}
                  everything is ready when we come. We load, drive and carry.
                </span>
              </li>
            </ul>
            <p>
              The third option is the cheapest. It works only if the boxes are
              really closed and the bed is empty when the crew arrives.
            </p>
          </div>
        </div>
      </section>

      {/* Cheap movers + Starting prices */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4 text-[#5F6367] nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Cheap movers in Majan without bad surprises
              </h2>
            </div>
            <p>
              When people compare cheap movers in Majan, the gap between two
              quotes is often hidden in small words. One includes packing tape
              and assembly. The other charges for them at your door.
            </p>
            <p className="font-semibold text-[#191919]">
              Ask each company these questions:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Is the price for the whole job or per hour?</li>
              <li>Are boxes, wrapping and tools included?</li>
              <li>Who pays if the lift is late?</li>
              <li>Is VAT inside the price?</li>
            </ul>
            <p>
              Ours is. Prices include 5% VAT. More advice is on the page about{" "}
              <Link href="/cheap-movers-and-packers-in-dubai">
                saving money on a move
              </Link>
              .
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4 text-[#5F6367]">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Starting prices
            </h2>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Size
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Starts from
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
                    1 bedroom
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    2 bedrooms
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3 bedrooms
                  </td>
                  <td className="px-4 py-3.5">AED 2,048</td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              A long walk from the truck, many wardrobes, full packing or a
              distant new address will raise the amount. We tell you before you
              agree.
            </p>
            <p className="font-semibold text-[#191919]">
              WhatsApp your building name and floor to 054 707 0472 to have your
              price in writing.
            </p>
          </div>
        </div>
      </section>

      {/* Packing by yourself */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Packing by yourself? Do it like this
              </h2>
            </div>
            <p>
              You can save a good part of the cost with a few evenings of work.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Use small boxes for books and tins, and large ones for pillows
                and toys.
              </li>
              <li>Close the bottom of each carton with two strips of tape.</li>
              <li>Stand plates on their edge with paper between them.</li>
              <li>
                Put one towel at the bottom of the box with glasses, and one on
                top.
              </li>
              <li>
                Write the room on the side of the box, not on the lid.
              </li>
              <li>
                Leave liquids out. One open bottle of oil can ruin a whole load.
              </li>
            </ul>
            <p>
              We can deliver boxes and tape before the move. Use the ones we
              bring for heavy things, and old supermarket cartons only for light
              ones.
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
      </section>

      {/* Furniture movers + House shifting + About the team */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Furniture movers in Majan for one or two pieces
                </h2>
              </div>
              <p>
                If you have found a dining set in Liwan or sold a fridge to
                someone in Mirdif, you do not need a full move. Furniture movers
                in Majan can collect single pieces, wrap them, and take them up
                to the flat. Send us the size, the floors and a photo. The{" "}
                <Link href="/furniture-movers-in-dubai">
                  furniture moving page
                </Link>{" "}
                explains how items are prepared.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  House shifting in Majan with a gap between leases
                </h2>
              </div>
              <p>
                Sometimes the old flat must be empty on the 30th and the new one
                opens on the 5th. House shifting in Majan can include a stop at
                a partner&apos;s storage facility for those days. It has CCTV
                and climate control. We make a list of what goes in, so you can
                check it on the way out. Here is{" "}
                <Link href="/furniture-storage-in-dubai">
                  how storage works
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367] max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                About the team
              </h2>
            </div>
            <p>
              NewDoor started in 2012 and is based in Al Quoz. We have our own
              workers and trucks, a trade licence and insurance. Movers in Majan
              may promise many things on the phone, so ask for a written list
              and compare it with ours. If you find something missing, tell us
              and we will explain it.
            </p>
            <p>
              We are a small moving company, and Majan is a short list of
              buildings, so details matter. Local movers who ask about your lift
              time are already ahead. Our house movers and office movers can
              also help if your next address is outside the district.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Majan
          </h2>
          <div className="space-y-3">
            <FaqItem question="How long does a studio take?" defaultOpen>
              <p>
                About half a day, including the drive inside Dubai, if your
                boxes are ready and the lift is free.
              </p>
            </FaqItem>
            <FaqItem question="Do you work in Liwan as well?">
              <p>Yes. It is next to Majan, and we cover both.</p>
            </FaqItem>
            <FaqItem question="Can you bring only two people?">
              <p>
                For a few items, yes. For a full flat, two people make the job
                slow and heavy lifting unsafe. We suggest a crew size after
                seeing photos.
              </p>
            </FaqItem>
            <FaqItem question="What happens to old furniture I do not want?">
              <p>
                We can move it to a new owner. We do not leave it by the bins,
                because the community does not allow that.
              </p>
            </FaqItem>
            <FaqItem question="Can you move me from Majan to Sharjah?">
              <p>
                Yes. See our page about{" "}
                <Link href="/movers-and-packers-in-sharjah">
                  moving to Sharjah
                </Link>{" "}
                for the truck hours and tenancy papers.
              </p>
            </FaqItem>
            <FaqItem question="Do you take the AC and the curtains down?">
              <p>
                Yes. Both can be added to the quote, with curtain fitting at the
                new flat.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* More areas nearby */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 text-[#5F6367] nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            More areas nearby
          </h2>
          <p>
            We also cover{" "}
            <Link href="/movers-and-packers-in-villanova">Villanova</Link> and
            the rest of{" "}
            <Link href="/movers-and-packers-in-dubailand">Dubailand</Link>.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get your price from movers and packers in Majan"
        idPrefix="majan-quote"
        submitLabel="Get your Majan quote"
      >
        <p>
          Film a slow walk through your flat, including the inside of the
          wardrobes and the balcony. Send it to 054 707 0472, or{" "}
          <Link href="/contact-us">use our contact form</Link> if you prefer to
          write.
        </p>
      </QuoteSection>
    </>
  );
}
