import Link from "next/link";
import heroImg from "@/public/images/damac-hills-movers-golf-townhouse.webp";
import packingMaterialsImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import boxLabelsImg from "@/public/images/moving-box-labels-room-number.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CheckIcon,
  CompassIcon,
  ClipboardIcon,
  VillaIcon,
  BoxIcon,
  TagIcon,
  ShieldIcon,
  TruckIcon,
  CalendarIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Damac Hills | Villas & Flats",
  description:
    "Movers and packers in Damac Hills for golf villas, townhouses and flats. See how to label boxes, plan the gate and get a free quote for your home.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills",
  ogImage:
    "https://newdoormoversandpackers.com/images/damac-hills-movers-golf-townhouse.webp",
  ogImageAlt:
    "Movers unload labelled boxes at a modern townhouse in Damac Hills, with a green golf course behind",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills",
      name: "Movers and Packers in Damac Hills | Villas & Flats",
      description:
        "Movers and packers in Damac Hills for golf villas, townhouses and flats. See how to label boxes, plan the gate and get a free quote for your home.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/damac-hills-movers-golf-townhouse.webp",
        caption:
          "Movers unload labelled boxes at a modern townhouse in Damac Hills, with a green golf course behind",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#service",
      name: "Movers and Packers in Damac Hills",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills",
      description:
        "Movers and packers in Damac Hills for golf villas, townhouses and flats. See how to label boxes, plan the gate and get a free quote for your home.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Damac Hills",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/damac-hills-movers-golf-townhouse.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#breadcrumb",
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
          name: "Movers and Packers in Damac Hills",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you help me unpack and set up the new home?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We unpack boxes, rebuild furniture, mount TVs and fit curtains. Tell us which rooms matter most, and we begin there.",
          },
        },
        {
          "@type": "Question",
          name: "Can I follow my belongings during the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can call or message the team leader at any time. For a short move, you can also drive behind the truck. We do not offer an online tracking system.",
          },
        },
        {
          "@type": "Question",
          name: "How do you mark boxes and furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "With a colour, a number and a few words on two sides of each box. Furniture parts carry the same number as their bag of screws.",
          },
        },
        {
          "@type": "Question",
          name: "How do you move paintings and antiques?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "They are photographed, padded, kept upright and loaded where nothing can lean on them. The most valuable pieces can travel in your own car if they fit.",
          },
        },
        {
          "@type": "Question",
          name: "How soon can you come?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A visit can often be arranged within a few days. The moving date depends on the community permit, so apply for it as early as you can.",
          },
        },
      ],
    },
  ],
};

export default function DamacHillsMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Damac Hills"
        h1="Movers and Packers in Damac Hills for Villas, Townhouses and Flats"
        image={heroImg}
        imageAlt="Movers unload labelled boxes at a modern townhouse in Damac Hills, with a green golf course behind"
      >
        <p>
          Damac Hills has studios in apartment towers, family townhouses in long
          rows and large villas facing the golf course. The address alone does
          not tell a mover much. NewDoor&apos;s movers and packers in Damac
          Hills ask for the cluster, the home type and the gate before we
          suggest a crew.
        </p>
        <p className="font-semibold text-[#191919]">
          Call or WhatsApp 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* Damac Hills or Damac Hills 2 + Community management */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose self-start">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Damac Hills or Damac Hills 2?
              </h2>
            </div>
            <p>
              Please check this first. Damac Hills is the original golf
              community off Hessa Street.{" "}
              <Link href="/movers-and-packers-in-damac-hills-2">
                Damac Hills 2
              </Link>{" "}
              is a separate development much further out. They have different
              gates, and driving to the wrong one can use up your moving slot.
              We move homes in both.
            </p>
            <p className="font-semibold text-[#191919]">
              When you write to us, include the cluster name, the unit number
              and a map pin.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What to ask community management
              </h2>
            </div>
            <p>
              Moving rules can change, and a neighbour may remember the old
              ones. Contact DAMAC&apos;s community team, or use the resident
              portal, and ask:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Do I need a move-in or move-out permit, and how long does it
                take?
              </li>
              <li>Which hours and days are allowed for trucks?</li>
              <li>Which gate should a 3-ton truck use?</li>
              <li>What documents must the moving company provide?</li>
              <li>Is there a deposit for apartments?</li>
              <li>Where can the crew park while unloading?</li>
            </ul>
            <p>
              Do this at least a week before the date. We send the vehicle
              details, crew details and company papers you are asked for.
            </p>
          </div>
        </div>
      </section>

      {/* Moving services in Damac Hills by home type */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <VillaIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Moving services in Damac Hills by home type
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-3 nd-prose">
              <h3 className="text-xl font-bold text-[#191919]">
                Golf course villas
              </h3>
              <p>
                The larger homes have three to six bedrooms, terraces and
                gardens. We begin with a free visit and count everything,
                including the outdoor sofa, the barbecue and the storeroom. Plan
                a packing day and a moving day. Our{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> page
                describes the process in detail.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">Townhouses</h3>
              <p>
                Townhouses share walls and driveways with neighbours. Stand the
                truck where it does not block the next garage, and finish noisy
                dismantling early. Wardrobes and king beds nearly always come
                apart for the stairs.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-3 nd-prose">
              <h3 className="text-xl font-bold text-[#191919]">Apartments</h3>
              <p>
                Flats run from studios to three bedrooms. Ask about the service
                lift, the loading area and basement height. The rest is the same
                as for any tower, so read our{" "}
                <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
                guide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packing company section */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                A packing company in Damac Hills that starts with a list
              </h2>
            </div>
            <p>
              You can book the packing alone. Some people do that when they have
              their own transport, or when a relative is helping to drive. This
              is what our packing service covers:
            </p>
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                <strong className="text-[#191919]">Materials.</strong> New boxes
                in several sizes, paper, bubble wrap, film, tape and covers.
              </li>
              <li>
                <strong className="text-[#191919]">Sorting.</strong> Items for
                the new home, for storage and for donation go into separate
                groups.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Room-by-room packing.
                </strong>{" "}
                One room is finished before the next is started.
              </li>
              <li>
                <strong className="text-[#191919]">Fragile work.</strong>{" "}
                Glass, china, lamps and screens are packed separately, by one
                person from start to finish.
              </li>
              <li>
                <strong className="text-[#191919]">A list.</strong> You
                receive the number of boxes for each room.
              </li>
            </ol>
            <p className="font-semibold text-[#191919]">
              Pack your own jewellery, documents, cash and medicine. We ask you
              to keep these with you.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={packingMaterialsImg}
              alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* How we label boxes */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={boxLabelsImg}
              alt="Sealed moving boxes in a row with coloured tape and blank number stickers on two sides"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How we label boxes
              </h2>
            </div>
            <p>
              Good labelling is the difference between one hard day and two bad
              weeks. The system is simple.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Colour:</strong> one colour
                of tape for each floor or room.
              </li>
              <li>
                <strong className="text-[#191919]">Number:</strong> K1, K2, K3
                for the kitchen, B1 and so on for the main bedroom.
              </li>
              <li>
                <strong className="text-[#191919]">Content:</strong> three words
                at most, such as &quot;pans, lids, trays&quot;.
              </li>
              <li>
                <strong className="text-[#191919]">Priority:</strong> a star on
                boxes you need the first evening.
              </li>
              <li>
                <strong className="text-[#191919]">Two sides:</strong> the label
                goes on the top and on one long side.
              </li>
            </ul>
            <p>
              At the new home, put the same colours on the door frames. The crew
              follows the colours, and you do not have to answer the same
              question fifty times.
            </p>
            <p>
              Furniture gets the same treatment. The headboard, the side rails
              and the bag of bolts for one bed all carry the same code. If you
              own two similar beds, this is what stops the parts from getting
              mixed.
            </p>
            <p>
              Take one photo of each finished stack before it is loaded. It
              takes a minute, and it answers most questions about what was
              packed and where it was.
            </p>
          </div>
        </div>
      </section>

      {/* Artwork & Route */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Artwork, antiques and other valuable pieces
              </h2>
            </div>
            <p>
              Large walls and high ceilings invite large pictures. We wrap
              framed art in soft paper and padding, protect the corners, and
              carry it upright between two people. Glass in a frame gets a tape
              cross under the padding, so that it holds together if it cracks.
            </p>
            <p>
              For antiques, tell us about old repairs. A chair that has been
              glued once will break at the same place again. We lift it from the
              seat frame and never from the arms.
            </p>
            <p>
              Sculptures and very large canvases may need a wooden crate. That
              takes a few days to prepare, so mention them when you first call.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The route in and out
              </h2>
            </div>
            <p>
              Hessa Street and Sheikh Mohammed bin Zayed Road are the main
              connections. Both can be slow at school and office hours. Some
              Dubai roads also have daytime limits for trucks, so we check the
              route again in the week of the move.
            </p>
            <p>
              If you are coming from the coast, expect a longer drive than the
              distance suggests. It is another reason to have everything packed
              before the truck arrives.
            </p>
          </div>
        </div>
      </section>

      {/* Dark section: Shifting in Damac Hills with NewDoor */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Shifting in Damac Hills with NewDoor
          </h2>
          <div className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
            <div className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <p>
                <strong className="text-white">A crew that prepares.</strong>{" "}
                The team leader sees your list and photos before the day.
              </p>
            </div>
            <div className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <p>
                <strong className="text-white">
                  Our own trucks, and honest extra capacity.
                </strong>{" "}
                NewDoor has more than five trucks, including 3-ton models. If
                your villa needs more, we use partner companies and tell you so.
              </p>
            </div>
            <div className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <p>
                <strong className="text-white">Open day and night.</strong> You
                can reach us at any hour. Moves at night are possible if the
                community agrees.
              </p>
            </div>
            <div className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <p>
                <strong className="text-white">Prices you can check.</strong>{" "}
                Every job has its own line in the quote.
              </p>
            </div>
            <div className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <p>
                <strong className="text-white">Company basics.</strong> A trade
                licence, insurance, an address in Al Quoz and work in Dubai
                since 2012.
              </p>
            </div>
          </div>
          <div className="max-w-4xl space-y-3 pt-2">
            <p>
              The best movers for your home are the ones who understand it. Ask
              any moving company to explain how it would get your largest item
              out of the front door, and compare the answers.
            </p>
            <p>
              Local movers, house movers and furniture movers are often listed
              as separate services. In our case they are one team, so a
              relocation within the community can include a flat, a townhouse
              and a single sofa on the same quote.
            </p>
          </div>
        </div>
      </section>

      {/* Prices + Settling in */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices for Damac Hills homes
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Home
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
                  <td className="px-4 py-3.5">AED 683</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    1-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    2-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 2,048</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 2,468</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    5-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 3,308</td>
                </tr>
              </tbody>
            </DataTable>

            <p>
              Prices include 5% VAT. Townhouses are priced after a visit or a
              video, since a three-floor townhouse can hold as much as a villa.
              Add-ons such as TV mounting, curtain fitting, AC removal and
              unpacking are listed separately.
            </p>
            <p>
              If your keys are delayed, our partner&apos;s{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>{" "}
              is quoted by volume and time.
            </p>
            <p className="font-semibold text-[#191919]">
              For your own total, call 054 707 0472 with your cluster and the
              size of your home.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 self-start">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Settling in after the move
              </h2>
            </div>
            <p>
              The first evening is easier if you do these five things in order:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Make the beds.</li>
              <li>Find the starred boxes.</li>
              <li>
                Connect the fridge once it has been standing upright for a few
                hours.
              </li>
              <li>Break down empty boxes so the rooms stay usable.</li>
              <li>
                Take photos of anything you are unhappy with, and send them to
                us the same day.
              </li>
            </ol>
            <p>
              We can stay to unpack the kitchen and the wardrobes. If you can
              only add one extra, choose the kitchen, because it is the room you
              need three times a day.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Damac Hills
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you help me unpack and set up the new home?"
              defaultOpen
            >
              <p>
                Yes. We unpack boxes, rebuild furniture, mount TVs and fit
                curtains. Tell us which rooms matter most, and we begin there.
              </p>
            </FaqItem>
            <FaqItem question="Can I follow my belongings during the move?">
              <p>
                You can call or message the team leader at any time. For a short
                move, you can also drive behind the truck. We do not offer an
                online tracking system.
              </p>
            </FaqItem>
            <FaqItem question="How do you mark boxes and furniture?">
              <p>
                With a colour, a number and a few words on two sides of each
                box. Furniture parts carry the same number as their bag of
                screws.
              </p>
            </FaqItem>
            <FaqItem question="How do you move paintings and antiques?">
              <p>
                They are photographed, padded, kept upright and loaded where
                nothing can lean on them. The most valuable pieces can travel in
                your own car if they fit.
              </p>
            </FaqItem>
            <FaqItem question="How soon can you come?">
              <p>
                A visit can often be arranged within a few days. The moving date
                depends on the community permit, so apply for it as early as you
                can.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Nearby places we cover */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Nearby places we cover
          </h2>
          <p>
            Our crews also work in{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>
            , <Link href="/movers-and-packers-in-mira">Mira</Link>,{" "}
            <Link href="/movers-and-packers-in-jvc">JVC</Link>,{" "}
            <Link href="/movers-and-packers-in-remraam">Remraam</Link>,{" "}
            <Link href="/movers-and-packers-in-tilal-al-ghaf">
              Tilal Al Ghaf
            </Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-jumeirah-golf-estates">
              Jumeirah Golf Estates
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in Damac Hills"
        idPrefix="damac-hills-quote"
        submitLabel="Get a free quote"
      >
        <p>
          Send the cluster, the home type and your date to 054 707 0472, or{" "}
          <Link href="/contact-us">fill in the form</Link>. If you live in a
          villa or townhouse, ask for the free visit.
        </p>
      </QuoteSection>
    </>
  );
}
