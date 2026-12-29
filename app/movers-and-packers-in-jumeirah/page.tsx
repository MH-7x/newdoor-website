import Link from "next/link";
import heroImg from "@/public/images/jumeirah-villa-movers-white-wall-gate.webp";
import staircaseImg from "@/public/images/villa-staircase-furniture-carry.webp";
import gardenImg from "@/public/images/villa-garden-furniture-packing-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  VillaIcon,
  WrenchIcon,
  ShieldIcon,
  SofaIcon,
  PianoIcon,
  TruckIcon,
  TagIcon,
  CalendarIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Jumeirah 1, 2 & 3 | Villa Moves",
  description:
    "Movers and packers in Jumeirah 1, 2 and 3 for old and new villas near the beach. Truck parking, sea air, pianos and prices, with a free site visit.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah",
  ogImage:
    "https://newdoormoversandpackers.com/images/jumeirah-villa-movers-white-wall-gate.webp",
  ogImageAlt:
    "Movers carry a padded cabinet through the garden gate of a white villa on a quiet street in Jumeirah",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah",
      name: "Movers and Packers in Jumeirah 1, 2 & 3 | Villa Moves",
      description:
        "Movers and packers in Jumeirah 1, 2 and 3 for old and new villas near the beach. Truck parking, sea air, pianos and prices, with a free site visit.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/jumeirah-villa-movers-white-wall-gate.webp",
        caption:
          "Movers carry a padded cabinet through the garden gate of a white villa on a quiet street in Jumeirah",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#service",
      name: "Movers and Packers in Jumeirah",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah",
      description:
        "Movers and packers in Jumeirah 1, 2 and 3 for old and new villas near the beach. Truck parking, sea air, pianos and prices, with a free site visit.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Jumeirah 1, 2 and 3",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/jumeirah-villa-movers-white-wall-gate.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#breadcrumb",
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
          name: "Movers and Packers in Jumeirah",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need a permit to move on a normal street?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "There is usually no community permit for an independent villa on a public street. Compounds and apartment buildings have their own rules, so ask the manager.",
          },
        },
        {
          "@type": "Question",
          name: "Do you cover Umm Suqeim and Al Wasl too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. They are next to Jumeirah and have a similar mix of homes.",
          },
        },
        {
          "@type": "Question",
          name: "Can you work while my family still lives in the house?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We pack room by room and leave bedrooms and the kitchen until the end.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move clinics and salons?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Many villas on the main roads are businesses. We can work after closing time, as explained on the office page.",
          },
        },
        {
          "@type": "Question",
          name: "Is a weekend move possible?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often, because there is no community office to limit the day. Keep noise down early and late.",
          },
        },
      ],
    },
  ],
};

export default function JumeirahMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Jumeirah"
        h1="Movers and Packers in Jumeirah for Villas Old and New"
        image={heroImg}
        imageAlt="Movers carry a padded cabinet through the garden gate of a white villa on a quiet street in Jumeirah"
      >
        <p>
          There is no single gate into Jumeirah and no single manager to call.
          Most villas stand on ordinary streets behind their own walls, and
          every house has its own story. NewDoor&apos;s movers and packers in
          Jumeirah visit first, because a home built decades ago and a new villa
          next door can need two different plans.
        </p>
        <p className="font-semibold text-white">
          Book a free visit on 054 707 0472.
        </p>
      </PageHero>

      {/* What changes when there is no community office */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 lg:p-10 space-y-5 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What changes when there is no community office
              </h2>
            </div>
            <p>
              In a gated community, you ask for a permit. On an open street in
              Jumeirah, nobody gives you one, and that brings other tasks.
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 list-none p-0">
              <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-4">
                <strong className="text-[#191919]">
                  Parking is your job.
                </strong>{" "}
                Keep the space in front of your gate free with your own cars
                from the evening before.
              </li>
              <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-4">
                <strong className="text-[#191919]">
                  The street belongs to everyone.
                </strong>{" "}
                The truck must leave room for cars, school buses and bins.
              </li>
              <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-4">
                <strong className="text-[#191919]">Neighbours matter.</strong> A
                short message to the houses on both sides avoids most
                complaints.
              </li>
              <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-4">
                <strong className="text-[#191919]">
                  Compounds are the exception.
                </strong>{" "}
                Places such as Garden Villas or The Terraces in Jumeirah 2, and
                Arenco Villas in Jumeirah 3, have their own managers. Ask them
                about hours and papers.
              </li>
            </ul>
            <p>
              If your villa is rented through an agent, check if they need
              notice before large furniture leaves.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers in Jumeirah 1, 2, 3 */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-4 text-[#5F6367] nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
                Villa movers in Jumeirah 1
              </h2>
            </div>
            <p>
              Jumeirah 1 is the end closest to the old city, with La Mer and
              Pearl Jumeira on its coast. Villas are mixed with clinics, salons
              and cafes, so the streets are busy in working hours. Villa movers
              in Jumeirah 1 do best with an early start, before the clinics open
              and the parking fills.
            </p>
            <p>
              The beach homes at{" "}
              <Link href="/movers-and-packers-in-la-mer">La Mer</Link> follow
              different rules, so they have a separate page.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
                Villa movers in Jumeirah 2
              </h2>
            </div>
            <p>
              This is mainly an area of independent villas. Three-bedroom homes
              start at about 1,800 square feet, while five-bedroom houses often
              have 5,000 to 7,000. Some are much larger. Villa movers in
              Jumeirah 2 therefore cannot price a job from the bedroom count. We
              look at the majlis, the outside kitchen, the driver&apos;s room
              and the roof before giving a figure.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
                Villa movers in Jumeirah 3
              </h2>
            </div>
            <p>
              Large family homes stand between Al Wasl Road and Jumeirah Beach
              Road, and some have more than ten bedrooms. Villa movers in
              Jumeirah 3 may need two crews working on two floors at once. We
              give each crew one leader and one colour of label, so that the
              boxes for the family wing do not end up in the guest wing.
            </p>
          </div>
        </div>
      </section>

      {/* Older villas: measure twice */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={staircaseImg}
              alt="Two movers carry a padded chest of drawers down a wide villa staircase covered with floor protection"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <WrenchIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Older villas: measure twice
              </h2>
            </div>
            <p>
              Many houses have been extended over the years. A room that was
              once a terrace may have a narrow door. A staircase may have been
              moved. The large wardrobe upstairs may have been built in the room
              and never carried through any door.
            </p>
            <p>
              During the visit we measure the doors, the stairs and the biggest
              ten pieces. If something cannot leave the normal way, we discuss
              the choices with you: take it apart, remove a door, or leave it
              for the next owner.
            </p>
            <p className="font-semibold text-[#191919]">
              Built-in cupboards belong to the house. Ask your landlord what
              must stay.
            </p>
          </div>
        </div>
      </section>

      {/* Beachfront villa movers in Jumeirah */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Beachfront villa movers in Jumeirah
              </h2>
            </div>
            <p>
              Sea air is kind to people and hard on furniture. Beachfront villa
              movers in Jumeirah see the same things often: rusted bolts on
              garden sets, swollen drawers and salt on glass.
            </p>
            <p className="font-semibold text-[#191919]">
              We suggest a few steps:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Rinse outdoor furniture and let it dry for a full day before
                packing.
              </li>
              <li>
                Spray rusted bolts two days earlier. We bring spare ones for
                common sizes.
              </li>
              <li>
                Wrap metal lamps and mirrors in paper first, then in bubble
                wrap, so no damp is trapped.
              </li>
              <li>Wash and dry cushions before they go into bags.</li>
              <li>Empty sand from planters, toys and beach boxes.</li>
            </ol>
            <p>
              Water sports equipment travels separately. Tell us the length of
              kayaks and boards when you ask for the quote.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={gardenImg}
              alt="A mover wraps outdoor chairs and stacks cushions on a villa terrace beside potted plants"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Dark section: Luxury villa movers + Piano movers */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Luxury villa movers in Jumeirah: art, carpets and pianos
              </h2>
            </div>
            <p>
              Homes here often hold things with a history. Luxury villa movers
              in Jumeirah should handle a hand-knotted carpet or a family
              painting with the same patience as a new sofa.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B] text-white">
              <li>
                Carpets are cleaned if needed, rolled around a tube and wrapped.
                They are never folded.
              </li>
              <li>Paintings are photographed, numbered and packed upright.</li>
              <li>
                Chandeliers are taken down by an electrician you trust. We pack
                the arms and crystals and make a drawing of their order.
              </li>
              <li>
                Dining tables with stone tops are carried on edge by four
                people.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#232323] border border-[#2E2E2E] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose-dark self-start">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <PianoIcon className="w-5 h-5" />
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Piano movers in Jumeirah
              </h3>
            </div>
            <p>
              A piano in a villa usually stands in a hall with a step at the
              door. Piano movers in Jumeirah need a board, straps, a ramp and
              enough hands for that step. After the move, let the instrument
              rest for about two weeks before tuning. Our{" "}
              <Link href="/piano-movers-in-dubai">piano page</Link> explains
              what we need for a quote and gives advice on humidity.
            </p>
          </div>
        </div>
      </section>

      {/* Trucks and roads + Prices for villas in Jumeirah */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Trucks and roads near the coast
              </h2>
            </div>
            <p>
              Al Wasl Road and Jumeirah Beach Road carry most of the traffic.
              Streets between them are quiet, but cars park on both sides, and a
              long truck may not make the turn. We use our 3-ton trucks and can
              add a smaller vehicle from a partner when the last corner is
              tight.
            </p>
            <p>
              Sheikh Zayed Road is close, but trucks have been banned there from
              6am to 10pm since 1 October 2026. The driver plans another way
              into the area.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices for villas in Jumeirah
              </h2>
            </div>
            <p>
              Moving a villa with three bedrooms costs from AED 2,468. For five,
              the lowest price is AED 3,308. Prices include 5% VAT. Flats start
              from AED 683.
            </p>
            <p>
              These are starting points. The visit adds the things that a phone
              call misses: the roof store, the number of carpets, the distance
              from the gate to the front door and the time needed for delicate
              packing.
            </p>
            <p>
              If you are renovating the next house, some rooms can go straight
              to the new address and the rest to{" "}
              <Link href="/furniture-storage-in-dubai">
                storage with a partner
              </Link>
              .
            </p>
            <p className="font-semibold text-[#191919]">
              Call 054 707 0472 to arrange a visit to your villa. It is free,
              and so is the quote.
            </p>
          </div>
        </div>
      </section>

      {/* A plan for a large family home */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-[#5F6367] nd-prose">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              A plan for a large family home
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-5">
              <p>
                <strong className="text-[#191919]">Week one:</strong> choose
                what goes, what is sold and what is given away. Start with the
                roof and the store.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-[#191919]">Week two:</strong> we pack
                the guest rooms, the library and the rarely used kitchen items.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-5">
              <p>
                <strong className="text-[#191919]">Two days before:</strong>{" "}
                clothes, linen and children&apos;s rooms.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-[#191919]">Moving day:</strong>{" "}
                furniture, kitchen and the last boxes. Someone from the family
                should be at each house.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            This is slower than a one-day move, but the household keeps working.
            See the{" "}
            <Link href="/villa-movers-in-dubai">villa movers page</Link> for the
            steps in detail.
          </p>
        </div>
      </section>

      {/* Why ask NewDoor? */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367] max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why ask NewDoor?
              </h2>
            </div>
            <p>
              We are based in Al Quoz, a short drive inland. The company has
              worked in Dubai since 2012, with its own crew and trucks, a trade
              licence and insurance. There are many movers in Jumeirah, so ask
              each of them for a written list of what is included, and compare
              the lists before the prices.
            </p>
            <p>
              What should a moving company in Jumeirah be able to show you? A
              licence, a clear insurance answer and a plan for your largest
              piece. Our house movers bring all three to the visit. Furniture
              movers and relocation services for a villa office can be added.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Jumeirah
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Do I need a permit to move on a normal street?"
              defaultOpen
            >
              <p>
                There is usually no community permit for an independent villa on
                a public street. Compounds and apartment buildings have their
                own rules, so ask the manager.
              </p>
            </FaqItem>
            <FaqItem question="Do you cover Umm Suqeim and Al Wasl too?">
              <p>
                Yes. They are next to Jumeirah and have a similar mix of homes.
              </p>
            </FaqItem>
            <FaqItem question="Can you work while my family still lives in the house?">
              <p>
                Yes. We pack room by room and leave bedrooms and the kitchen
                until the end.
              </p>
            </FaqItem>
            <FaqItem question="Do you move clinics and salons?">
              <p>
                Yes. Many villas on the main roads are businesses. We can work
                after closing time, as explained on the{" "}
                <Link href="/office-movers-in-dubai">office page</Link>.
              </p>
            </FaqItem>
            <FaqItem question="Is a weekend move possible?">
              <p>
                Often, because there is no community office to limit the day.
                Keep noise down early and late.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Jumeirah"
        idPrefix="jumeirah-quote"
        submitLabel="Arrange your Jumeirah visit"
      >
        <p>
          Tell us if you are in Jumeirah 1, 2 or 3, and send a photo of the
          street in front of your gate. Call 054 707 0472 or{" "}
          <Link href="/contact-us">arrange the visit online</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
