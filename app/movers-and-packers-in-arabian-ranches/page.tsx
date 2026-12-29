import Link from "next/link";
import heroImg from "@/public/images/arabian-ranches-movers-spanish-villa.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import garageImg from "@/public/images/arabian-ranches-garage-packing.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ClipboardIcon,
  VillaIcon,
  BoxIcon,
  TruckIcon,
  CalendarIcon,
  PianoIcon,
  SofaIcon,
  TagIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Arabian Ranches | Villa Moves",
  description:
    "Movers and packers in Arabian Ranches for villas and townhouses. How the Emaar move-in permit works, what to pack first and how to get a free visit.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches",
  ogImage:
    "https://newdoormoversandpackers.com/images/arabian-ranches-movers-spanish-villa.webp",
  ogImageAlt:
    "Movers carry a wrapped sideboard down the path of a terracotta-roofed villa in Arabian Ranches",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches",
      name: "Movers and Packers in Arabian Ranches | Villa Moves",
      description:
        "Movers and packers in Arabian Ranches for villas and townhouses. How the Emaar move-in permit works, what to pack first and how to get a free visit.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/arabian-ranches-movers-spanish-villa.webp",
        caption:
          "Movers carry a wrapped sideboard down the path of a terracotta-roofed villa in Arabian Ranches",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#service",
      name: "Movers and Packers in Arabian Ranches",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches",
      description:
        "Movers and packers in Arabian Ranches for villas and townhouses. How the Emaar move-in permit works, what to pack first and how to get a free visit.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Arabian Ranches",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/arabian-ranches-movers-spanish-villa.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#breadcrumb",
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
          name: "Movers and Packers in Arabian Ranches",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-arabian-ranches#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What do movers in Arabian Ranches do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We pack, dismantle, load, transport, unload and rebuild. You can add unpacking, TV mounting, curtain fitting, AC removal and storage.",
          },
        },
        {
          "@type": "Question",
          name: "How can I tell if a mover is reliable?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ask for a visit, a written quote, a trade licence and an explanation of the insurance. A reliable mover will also tell you what it cannot carry.",
          },
        },
        {
          "@type": "Question",
          name: "How much notice do you need?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Two to four weeks is best for a villa. It leaves time for the visit, the permit and the packing. For urgent dates, call us and we will check the schedule.",
          },
        },
        {
          "@type": "Question",
          name: "Does your insurance cover my belongings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We have insurance, and the cover has conditions like any other. Ask us to go through them with you, and list your valuable items before the move.",
          },
        },
        {
          "@type": "Question",
          name: "Can you do both packing and unpacking?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. For a large villa, packing takes a day or more, and unpacking is usually done the day after the move.",
          },
        },
        {
          "@type": "Question",
          name: "Can I move at the weekend?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "That depends on the hours community management accepts. Ask them first, then tell us, because weekend dates fill quickly.",
          },
        },
        {
          "@type": "Question",
          name: "Will the crew bring everything it needs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes: boxes, blankets, tools, trolleys and straps. Please keep a tap, a toilet and a parking space available for the crew.",
          },
        },
      ],
    },
  ],
};

export default function ArabianRanchesMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Arabian Ranches"
        h1="Movers and Packers in Arabian Ranches for Villas and Townhouses"
        image={heroImg}
        imageAlt="Movers carry a wrapped sideboard down the path of a terracotta-roofed villa in Arabian Ranches"
      >
        <p>
          People do not move to Arabian Ranches for one year. They stay, the
          children grow, and the garage fills up. When the day comes, there is
          far more to move than the bedroom count suggests. NewDoor&apos;s
          movers and packers in Arabian Ranches start with a proper look at the
          house, including the parts behind closed doors.
        </p>
        <p className="font-semibold text-[#191919]">
          Call 054 707 0472 for a free visit and a quote.
        </p>
      </PageHero>

      {/* The Emaar move-in permit */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The Emaar move-in permit
              </h2>
            </div>
            <p>
              Arabian Ranches is an Emaar community, and Emaar&apos;s community
              management asks every new resident to complete an online Move In
              Permit before moving in. This is what its website says:
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8">
              <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Four steps:</strong> enter
                  your details, choose the community, add the property
                  information and upload your documents.
                </li>
                <li>
                  <strong className="text-[#191919]">Processing time:</strong>{" "}
                  one business day, as long as there are no unpaid service fees
                  on the home.
                </li>
                <li>
                  <strong className="text-[#191919]">Moving out:</strong> a
                  move-out permit also exists. Your access cards stop working
                  after the move-out date, once it is issued.
                </li>
              </ul>
            </div>
            <p>
              So check two things early. Ask the owner if the service charges
              are paid, because an unpaid bill can block your permit. And do not
              let your cards expire while your furniture is still inside.
            </p>
            <p>
              The website does not list truck hours, so ask community management
              which days and times are accepted, and if security needs the
              vehicle details at the gate. We send you ours as soon as the date
              is agreed.
            </p>
          </div>
        </div>
      </section>

      {/* Removals in Arabian Ranches: how homes differ */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Removals in Arabian Ranches: how homes differ
              </h2>
            </div>
            <p>
              The community has around fifteen neighbourhoods, and the homes in
              them vary widely.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">Townhouses</h3>
              <p>
                Areas such as Al Reem and Palmera are known for townhouses and
                smaller family homes. The rooms are practical, but the stairs
                are tighter than in a villa. Plan to dismantle wardrobes and
                wide beds. Parking directly in front of a middle unit can also
                affect both neighbours, so tell them the date.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">
                Family villas
              </h3>
              <p>
                Saheel, Mirador, Alma, Al Mahra, Savannah and similar areas have
                detached homes with gardens. The front door is wide and the
                truck can stand close. The work is in the volume: guest rooms,
                playrooms, a maid&apos;s room and outdoor furniture.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">
                Large villas and golf homes
              </h3>
              <p>
                Homes in Hattan, the Polo Homes and the Golf Homes are very
                large. Expect several days: one or two for packing, one or two
                for moving. We usually need partner trucks as well as our own,
                and a room list with a responsible person for each floor.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-3">
              <h3 className="text-xl font-bold text-[#191919]">
                Arabian Ranches 2 and 3
              </h3>
              <p>
                These are separate communities with their own gates. Tell us
                which one you mean. A truck at the wrong Ranches is a classic
                way to lose an hour.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[#191919]">
                Step one is a free site visit
              </h3>
              <p>
                We walk through every floor, open the garage, look at the garden
                and measure the largest pieces. After that, the price is based
                on what is there.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={siteVisitImg}
                alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shifting services in Arabian Ranches */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <BoxIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Shifting services in Arabian Ranches: what you can ask for
            </h2>
          </div>

          <DataTable className="border-t-4 border-t-[#191919]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Service
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Useful when
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Full packing
                </td>
                <td className="px-4 py-3.5">
                  You are working or have small children
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Kitchen and fragile packing
                </td>
                <td className="px-4 py-3.5">
                  You want to do the simple boxes yourself
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Dismantling and reassembly
                </td>
                <td className="px-4 py-3.5">
                  You have wardrobes, bunk beds or a large dining table
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Garden and garage packing
                </td>
                <td className="px-4 py-3.5">
                  You have bicycles, tools, patio sets or a barbecue
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Curtains, TVs and AC removal
                </td>
                <td className="px-4 py-3.5">The new home is still empty</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Unpacking
                </td>
                <td className="px-4 py-3.5">
                  You want to use the kitchen the same evening
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Storage
                </td>
                <td className="px-4 py-3.5">
                  You are renovating or waiting for the keys
                </td>
              </tr>
            </tbody>
          </DataTable>

          <p className="font-semibold text-[#191919]">
            You pay only for the lines you choose.
          </p>
        </div>
      </section>

      {/* The garage, the garden and the storeroom */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={garageImg}
              alt="A mover packs bicycles, tools and storage boxes in an open villa garage with a tidy floor"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The garage, the garden and the storeroom
              </h2>
            </div>
            <p>These three places decide how many trucks you need.</p>
            <p>
              <strong className="text-[#191919]">The garage.</strong> Hang tools
              together on one board or pack them in a small strong box. Drain
              fuel from mowers and karting toys, because we cannot carry it.
              Bicycles can go last, with the handlebars padded.
            </p>
            <p>
              <strong className="text-[#191919]">The garden.</strong> Brush the
              sand off cushions and rattan. Water plants two days before, not on
              the day. A trampoline needs at least an hour to take down, so tell
              us if you want us to do it. Built-in barbecues, pergolas and sheds
              usually stay with the house. Check your contract.
            </p>
            <p>
              <strong className="text-[#191919]">The storeroom.</strong> Empty
              it before you ask for a quote. Old paint, broken fans and boxes
              from the last move add cost and give you nothing back.
            </p>
          </div>
        </div>
      </section>

      {/* Packing a family villa + Moving with pets and helpers */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Packing a family villa without losing your week
              </h2>
            </div>
            <p>Here is an order that works well for a home with children.</p>
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                <strong className="text-[#191919]">Two weeks before:</strong>{" "}
                decorations, books, seasonal clothes, guest rooms.
              </li>
              <li>
                <strong className="text-[#191919]">One week before:</strong>{" "}
                storeroom, garage, dining room, toys that are rarely used.
              </li>
              <li>
                <strong className="text-[#191919]">Three days before:</strong>{" "}
                most of the kitchen, wardrobes of the adults.
              </li>
              <li>
                <strong className="text-[#191919]">The last day:</strong>{" "}
                children&apos;s rooms, daily kitchen items, bathroom.
              </li>
              <li>
                <strong className="text-[#191919]">In the car:</strong> school
                bags, uniforms, medicine, documents, chargers and the pets.
              </li>
            </ol>
            <p>
              Give each room a letter and number its boxes, such as K1 to K14
              for the kitchen. If K9 is missing at the new home, you will know
              at once.
            </p>
            <p>
              For furniture protection, stairs and summer heat, see our general
              guide to{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link>.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4 self-start">
            <h3 className="text-xl sm:text-2xl font-bold text-[#191919]">
              Moving with pets and helpers
            </h3>
            <p>
              Dogs and cats notice the boxes long before moving day. Keep one
              room unpacked for them until the end, with their bed and water,
              and drive them over once the crew has finished at the new house.
              Close the garden gate of the new villa before you let them out.
            </p>
            <p>
              If a nanny, driver or gardener helps you, give each person one
              clear job: one watches the children, one waits at the new gate,
              and one stays with the crew to answer questions.
            </p>
          </div>
        </div>
      </section>

      {/* Dark split: Special items + Downsizing */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="border-t-4 border-[#FFAD2B] bg-[#242424] p-6 sm:p-8 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <PianoIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Special items: pianos, antiques and fitness equipment
              </h2>
            </div>
            <p>
              A piano is common in family homes here. It needs a skid board or a
              special dolly and people who know how to use them. Our{" "}
              <Link href="/piano-movers-in-dubai">piano movers</Link> handle
              that part separately.
            </p>
            <p>
              Antiques and artwork need photos, a value list and sometimes a
              crate. Tell us about them during the visit, not on the morning of
              the move.
            </p>
            <p>
              Treadmills and multi-gyms are heavy and awkward. Keep the manual
              if you have it, since many models have to be folded or locked in a
              certain way.
            </p>
          </div>

          <div className="border-t-4 border-[#D0D3D6] bg-[#242424] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-white text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Moving from the Ranches to a smaller home
              </h2>
            </div>
            <p>
              When children leave for university, many couples choose an
              apartment or a townhouse. The hard part is not the transport. It
              is deciding what goes.
            </p>
            <p>
              Work through the house with three lists: keep, give to family, and
              sell. Measure the new living room before you choose the sofa.
              Large patio sets and oversized wardrobes seldom fit, so advertise
              them a month early. If you cannot decide on some pieces, storage
              gives you a few months to think.
            </p>
          </div>
        </div>
      </section>

      {/* What it costs + Moving in */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What it costs to move in Arabian Ranches
              </h2>
            </div>
            <p>
              A villa move starts from AED 2,468 for three bedrooms and AED
              3,308 for five. Prices include 5% VAT. The final figure depends
              on:
            </p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>the total volume, with the garden and garage included</li>
              <li>full or partial packing</li>
              <li>how much furniture must be taken apart</li>
              <li>the number of trucks and days</li>
              <li>the distance to the new home</li>
              <li>special items</li>
            </ul>
            <p>
              We put it in writing after the visit. If you want a lower price,
              we can show you which jobs are easy to do yourself.
            </p>
            <p className="font-semibold text-[#191919]">
              Want a figure for your own house? Film a slow walk through every
              room and send it to 054 707 0472 on WhatsApp.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                If you are moving in, not out
              </h2>
            </div>
            <p>
              An empty villa is easier to prepare than a full one. Before our
              truck arrives:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Have the permit confirmation on your phone and on paper.</li>
              <li>
                Switch on the AC the day before, and check that every room
                cools.
              </li>
              <li>
                Look at the walls and floors, and take photos of any marks that
                are already there.
              </li>
              <li>Decide where each bed goes. We rebuild those first.</li>
              <li>
                Ask where the bulky waste should go, and keep boxes out of the
                community bins.
              </li>
            </ul>
            <p>
              If your new home still needs work, we can hold the furniture at a
              partner facility. The{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>{" "}
              page explains how that works.
            </p>
          </div>
        </div>
      </section>

      {/* Why families here choose a planned move */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why families here choose a planned move
              </h2>
            </div>
            <p>
              A moving company in Arabian Ranches should be judged by its
              questions. Did it ask about the garage? Did it ask who has the
              permit? Did it want to see the staircase?
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">Care.</strong> We cover
                floors and door frames, wrap furniture in blankets and keep the
                route clear.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6">
              <p>
                <strong className="text-[#191919]">Quick answers.</strong>{" "}
                Movers in Arabian Ranches often hear from parents late in the
                evening. We are open 24 hours, so you can call or send a
                WhatsApp message when the children are asleep.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">A real company.</strong>{" "}
                NewDoor started in 2012 and works from Al Quoz. It has a trade
                licence, insurance, a team of more than ten workers and its own
                trucks.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            Professional movers will also talk about what happens after the
            villa. Our house movers can take part of the load to a smaller home
            and the rest to storage, and furniture movers can come back for a
            single piece.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Arabian Ranches
          </h2>
          <div className="space-y-3">
            <FaqItem question="What do movers in Arabian Ranches do?" defaultOpen>
              <p>
                We pack, dismantle, load, transport, unload and rebuild. You can
                add unpacking, TV mounting, curtain fitting, AC removal and
                storage.
              </p>
            </FaqItem>
            <FaqItem question="How can I tell if a mover is reliable?">
              <p>
                Ask for a visit, a written quote, a trade licence and an
                explanation of the insurance. A reliable mover will also tell
                you what it cannot carry.
              </p>
            </FaqItem>
            <FaqItem question="How much notice do you need?">
              <p>
                Two to four weeks is best for a villa. It leaves time for the
                visit, the permit and the packing. For urgent dates, call us and
                we will check the schedule.
              </p>
            </FaqItem>
            <FaqItem question="Does your insurance cover my belongings?">
              <p>
                We have insurance, and the cover has conditions like any other.
                Ask us to go through them with you, and list your valuable items
                before the move.
              </p>
            </FaqItem>
            <FaqItem question="Can you do both packing and unpacking?">
              <p>
                Yes. For a large villa, packing takes a day or more, and
                unpacking is usually done the day after the move.
              </p>
            </FaqItem>
            <FaqItem question="Can I move at the weekend?">
              <p>
                That depends on the hours community management accepts. Ask them
                first, then tell us, because weekend dates fill quickly.
              </p>
            </FaqItem>
            <FaqItem question="Will the crew bring everything it needs?">
              <p>
                Yes: boxes, blankets, tools, trolleys and straps. Please keep a
                tap, a toilet and a parking space available for the crew.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Areas close to Arabian Ranches */}
      <section className="py-10 md:py-12 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Areas close to Arabian Ranches
          </h2>
          <p>
            We also move families in{" "}
            <Link href="/movers-and-packers-in-mira">Mira</Link>,{" "}
            <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>,{" "}
            <Link href="/movers-and-packers-in-jvc">JVC</Link>,{" "}
            <Link href="/movers-and-packers-in-motor-city">Motor City</Link>,{" "}
            <Link href="/movers-and-packers-in-villanova">Villanova</Link> and
            other parts of{" "}
            <Link href="/movers-and-packers-in-dubailand">Dubailand</Link>. Many
            moves here are short: from a townhouse in one community to a larger
            villa in the next.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Arabian Ranches"
        idPrefix="arabian-ranches-quote"
        submitLabel="Book a visit online"
      >
        <p>
          Tell us your neighbourhood, the number of bedrooms and your target
          week. Call 054 707 0472 or{" "}
          <Link href="/contact-us">book a visit online</Link>. We will look at
          the house, the garage and the garden, and then give you a price.
        </p>
      </QuoteSection>
    </>
  );
}
