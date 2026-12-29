import Link from "next/link";
import heroImg from "@/public/images/al-ghadeer-movers-low-rise-village.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ApartmentIcon,
  CalendarIcon,
  CheckIcon,
  ClipboardIcon,
  CompassIcon,
  PianoIcon,
  ShieldIcon,
  SofaIcon,
  TagIcon,
  TruckIcon,
  VillaIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Ghadeer | Dubai Border Moves",
  description:
    "Movers and packers in Al Ghadeer for flats, townhouses and villas on the Dubai and Abu Dhabi border. See which papers you need and get a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-ghadeer-movers-low-rise-village.webp",
  ogImageAlt:
    "Movers carry a wrapped desk from a small white townhouse on a quiet lane in Al Ghadeer",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer",
      name: "Movers and Packers in Al Ghadeer | Dubai Border Moves",
      description:
        "Movers and packers in Al Ghadeer for flats, townhouses and villas on the Dubai and Abu Dhabi border. See which papers you need and get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-ghadeer-movers-low-rise-village.webp",
        caption:
          "Movers carry a wrapped desk from a small white townhouse on a quiet lane in Al Ghadeer",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#service",
      name: "Movers and Packers in Al Ghadeer",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer",
      description:
        "Movers and packers in Al Ghadeer for flats, townhouses and villas on the Dubai and Abu Dhabi border. See which papers you need and get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Ghadeer",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Emirate of Abu Dhabi",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-ghadeer-movers-low-rise-village.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#breadcrumb",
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
          name: "Movers and Packers in Al Ghadeer",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-ghadeer#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Is Al Ghadeer in Dubai or Abu Dhabi?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is in the emirate of Abu Dhabi, right beside the Dubai border. For your tenancy and utilities, follow the Abu Dhabi process.",
          },
        },
        {
          "@type": "Question",
          name: "How do packers handle a piano or a valuable antique?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "They plan it separately, with the right board or crate, extra padding and enough people. Send us photos and sizes before we quote.",
          },
        },
        {
          "@type": "Question",
          name: "How do you move large furniture and appliances out of a small home?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We take apart what we can, clear the route first, and move the biggest item while the rooms are still easy to walk through.",
          },
        },
        {
          "@type": "Question",
          name: "Do packers in Al Ghadeer help with exhibitions or events?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can move boxed displays, tables and shelves between addresses in the UAE. Building stands and event set-up are not part of our service.",
          },
        },
        {
          "@type": "Question",
          name: "Can I store things while I wait for my contract?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We collect from your old home, keep the furniture at a partner facility and deliver it once Tawtheeq and the electricity are ready. See furniture storage.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also move homes to Al Ain?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We have a separate page about moving to Al Ain, which has its own road and timing.",
          },
        },
      ],
    },
  ],
};

export default function AlGhadeerMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Al Ghadeer"
        h1="Movers and Packers in Al Ghadeer, on the Dubai and Abu Dhabi Border"
        image={heroImg}
        imageAlt="Movers carry a wrapped desk from a small white townhouse on a quiet lane in Al Ghadeer"
      >
        <p>
          Al Ghadeer is close to Dubai, but it belongs to the emirate of Abu
          Dhabi. That one fact changes your tenancy papers, your utility account
          and sometimes the working hours for movers. NewDoor&apos;s movers and
          packers in Al Ghadeer help you plan a move that starts in one emirate
          and ends in the other.
        </p>
        <p className="font-semibold text-[#191919]">
          Call or WhatsApp 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* One border, two sets of papers */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              One border, two sets of papers
            </h2>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Topic
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Leaving Dubai
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Arriving in Al Ghadeer
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Tenancy contract
                </td>
                <td className="px-4 py-3.5">Ejari is closed or cancelled</td>
                <td className="px-4 py-3.5">
                  The contract is registered in Tawtheeq
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Electricity and water
                </td>
                <td className="px-4 py-3.5">
                  DEWA account closed, final bill paid
                </td>
                <td className="px-4 py-3.5">
                  A new account with the Abu Dhabi supplier
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Community permission
                </td>
                <td className="px-4 py-3.5">
                  Move-out permit from your Dubai building, if required
                </td>
                <td className="px-4 py-3.5">
                  Ask the community management about move-in rules
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919]">
                  Address changes
                </td>
                <td className="px-4 py-3.5">
                  Bank, employer, school, phone company
                </td>
                <td className="px-4 py-3.5">
                  Same list, with the new emirate
                </td>
              </tr>
            </tbody>
          </DataTable>

          <div className="max-w-4xl space-y-3">
            <p>
              If you are moving from Al Ghadeer to Dubai, read the table from
              right to left.
            </p>
            <p>
              Start with the electricity. A new account can take a few working
              days, and an empty house without AC is no place to unload
              furniture in July.
            </p>
            <p>
              We are not part of these applications, because they are tied to
              your name. We do give you the truck and crew details as soon as a
              management office asks for them.
            </p>
          </div>
        </div>
      </section>

      {/* Homes in Al Ghadeer */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Homes in Al Ghadeer and how we move them
            </h2>
            <p>
              Aldar developed the community in stages, and the homes are compact
              compared with villas in the city. They range from studios and
              flats with up to three bedrooms to two and three-bedroom
              townhouses and larger villas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Apartments
                </h3>
              </div>
              <p>
                Buildings are low, and many people know each other. Ask
                management about the lift, the closest stop for a truck and the
                hours for noisy work. Close all boxes before we arrive, since a
                long corridor with loose bags slows everybody.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Townhouses
                </h3>
              </div>
              <p>
                Stairs are the point to check. Take the wardrobe doors and
                drawers off the evening before if you are comfortable doing it.
                We dismantle the rest. Small front terraces are useful for
                wrapping furniture in the shade.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">Villas</h3>
              </div>
              <p>
                A villa here can hold as much furniture as a larger house in
                Dubai, because people come for space and stay for years. We
                suggest a free site visit and count the garden and the storage
                room too. Our{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> page
                explains the full method.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The route to and from Al Ghadeer */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The route to and from Al Ghadeer
              </h2>
            </div>
            <p>
              The community is between the two main highways, E11 and E311, near
              the southern edge of Dubai. For most Dubai addresses, plan 35 to
              40 minutes by car from the centre, and more for a loaded truck.
            </p>
            <p>This is how we use that time well:</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                We load completely in the first home, so there is only one trip
                where possible.
              </li>
              <li>
                We check the truck hours on the Dubai roads that we need.
              </li>
              <li>
                We avoid the commuter peaks, because many residents drive to
                work in one of the two cities.
              </li>
              <li>
                We call you before arrival, so someone can open the gate and
                switch on the AC.
              </li>
            </ol>
            <p>
              If the home needs two loads, we decide in advance which rooms go
              first. Beds, kitchen and children&apos;s things should be in the
              first truck.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ContentImage
              src={truckImg}
              alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
              ratio="3:2"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Moving services in Al Ghadeer (Dark Band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Moving services in Al Ghadeer
          </h2>
          <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white">Packing:</strong> the entire home
                or selected rooms, with materials
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white">Furniture:</strong> dismantling,
                wrapping and rebuilding
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white">Transport:</strong> 3-ton trucks
                and smaller vehicles
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white">Placing and unpacking:</strong>{" "}
                by room, from your plan
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white">Fittings:</strong> TV mounting,
                curtains, AC removal
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span>
                <strong className="text-white">Storage:</strong> with a partner,
                for a gap between contracts
              </span>
            </li>
          </ul>
          <p className="max-w-3xl nd-prose-dark">
            Shifting only a few pieces? Our{" "}
            <Link href="/furniture-movers-in-dubai">furniture movers</Link> can
            take a bed, a fridge or a sofa between Al Ghadeer and Dubai. For a
            single item, a flexible day helps us combine the trip and offer a
            better price.
          </p>
        </div>
      </section>

      {/* Bulky items and appliances + Pianos, artwork and antiques */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Bulky items and appliances
                </h2>
              </div>
              <p>
                In smaller homes, one large item can block the whole operation.
                We deal with those pieces first.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
                <p>
                  <strong className="text-[#191919]">Fridge.</strong> Empty it
                  the day before, dry it and tape the doors. It travels upright
                  and rests for a few hours before you turn it on.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
                <p>
                  <strong className="text-[#191919]">Washing machine.</strong>{" "}
                  Run a short empty cycle, close the tap and drain the hose.
                  Transit bolts are best, if you kept them.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
                <p>
                  <strong className="text-[#191919]">Cooker.</strong> Gas
                  cookers need a qualified person for the disconnection. We
                  carry the cooker, not the cylinder.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
                <p>
                  <strong className="text-[#191919]">Corner sofa.</strong>{" "}
                  Separate the sections and count the clips. Photograph how they
                  connect.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
                <p>
                  <strong className="text-[#191919]">Wardrobe.</strong> Measure
                  the new bedroom&apos;s ceiling. Tall wardrobes sometimes fit
                  when standing but cannot be raised in the room.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
                <p>
                  <strong className="text-[#191919]">
                    Water dispenser and filters.
                  </strong>{" "}
                  Drain them completely, since water leaks into the boxes below.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 max-w-4xl space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <PianoIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Pianos, artwork and antiques
              </h2>
            </div>
            <p>
              These need more time and information. For pianos, give us the
              type, the size and the number of steps, and our{" "}
              <Link href="/piano-movers-in-dubai">piano movers</Link> will plan
              that part. Paintings stand upright between padded panels. Antiques
              are photographed, wrapped in soft cloth and carried from their
              strongest point.
            </p>
            <p>
              On a longer drive, vibration is the risk. We place delicate pieces
              low, near the front of the truck, and fill the space around them.
            </p>
          </div>
        </div>
      </section>

      {/* Costs + Tips + Why NewDoor */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What a move to Al Ghadeer costs
                </h2>
              </div>
              <p>
                We price these moves from the volume and the distance. Within
                Dubai, our prices start at AED 683 for a studio and AED 1,418
                for a two-bedroom flat. Prices include 5% VAT. A trip across the
                border costs more, mainly because the truck and the crew are on
                the road longer.
              </p>
              <p>You can bring the cost down:</p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Fit everything into one truck.</li>
                <li>Pack the ordinary boxes before the day.</li>
                <li>Avoid the last two days of the month.</li>
                <li>Leave behind what the smaller rooms cannot hold.</li>
                <li>Have both homes ready, so nobody waits for keys.</li>
              </ul>
              <p>
                The quote names each job, so you can compare it fairly with
                others.
              </p>
              <p className="font-semibold text-[#191919]">
                Send both addresses to 054 707 0472 and we will price the whole
                trip, border included.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CompassIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Tips for living between two cities
                </h2>
              </div>
              <p>
                People often choose Al Ghadeer because one partner works in
                Dubai and the other in Abu Dhabi. In that case, nobody has much
                time to pack. A few ideas can help.
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Pack for thirty minutes each evening, one shelf at a time.</li>
                <li>
                  Ask us to do the kitchen and the glass on the day before the
                  move.
                </li>
                <li>
                  Order groceries and drinking water to the new address in
                  advance.
                </li>
                <li>Keep work laptops, passes and uniforms in your cars.</li>
                <li>
                  Plan the move for a day when at least one of you can stay with
                  the crew.
                </li>
              </ul>
              <p>
                There are fewer shops nearby than in the middle of the city, so
                bring light bulbs, extension leads and basic tools with you.
              </p>
            </div>
          </div>

          <div className="bg-white border-l-4 border-[#191919] p-6 sm:p-8 max-w-4xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why NewDoor for this kind of move?
              </h2>
            </div>
            <p>
              A moving company in Al Ghadeer has to be comfortable on both sides
              of the border. NewDoor is based in Al Quoz, Dubai, and moves homes
              to other emirates regularly. We have our own trucks, a trade
              licence and insurance, and we have been in business since 2012.
            </p>
            <p>
              We do not have an office in the community, and we say so. What you
              get is one crew from start to finish, a clear quote and a phone
              number that is answered day and night.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
              <ClipboardIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Frequently asked questions about moving in Al Ghadeer
            </h2>
          </div>
          <div className="space-y-3">
            <FaqItem
              question="Is Al Ghadeer in Dubai or Abu Dhabi?"
              defaultOpen
            >
              <p>
                It is in the emirate of Abu Dhabi, right beside the Dubai
                border. For your tenancy and utilities, follow the Abu Dhabi
                process.
              </p>
            </FaqItem>
            <FaqItem question="How do packers handle a piano or a valuable antique?">
              <p>
                They plan it separately, with the right board or crate, extra
                padding and enough people. Send us photos and sizes before we
                quote.
              </p>
            </FaqItem>
            <FaqItem question="How do you move large furniture and appliances out of a small home?">
              <p>
                We take apart what we can, clear the route first, and move the
                biggest item while the rooms are still easy to walk through.
              </p>
            </FaqItem>
            <FaqItem question="Do packers in Al Ghadeer help with exhibitions or events?">
              <p>
                We can move boxed displays, tables and shelves between addresses
                in the UAE. Building stands and event set-up are not part of
                our service.
              </p>
            </FaqItem>
            <FaqItem question="Can I store things while I wait for my contract?">
              <p>
                Yes. We collect from your old home, keep the furniture at a
                partner facility and deliver it once Tawtheeq and the
                electricity are ready. See{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>
                .
              </p>
            </FaqItem>
            <FaqItem question="Do you also move homes to Al Ain?">
              <p>
                Yes. We have a separate page about{" "}
                <Link href="/movers-and-packers-in-al-ain">
                  moving to Al Ain
                </Link>
                , which has its own road and timing.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Al Ghadeer"
        idPrefix="al-ghadeer-quote"
        submitLabel="Send your border move details"
      >
        <p>
          Tell us which city you are coming from or going to, the size of the
          home and the day that suits you. Call 054 707 0472 or{" "}
          <Link href="/contact-us">send your border move details</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
