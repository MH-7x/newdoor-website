import Link from "next/link";
import heroImg from "@/public/images/tilal-al-ghaf-villa-movers-new-home.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import storageImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  ClipboardIcon,
  ShieldIcon,
  VillaIcon,
  StorageIcon,
  CalendarIcon,
  TagIcon,
  ClockIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Tilal Al Ghaf | Villas, Townhouses",
  description:
    "Movers and packers in Tilal Al Ghaf for new townhouses, villas and mansions. How to plan around handover, fit-out and new floors, plus a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf",
  ogImage:
    "https://newdoormoversandpackers.com/images/tilal-al-ghaf-villa-movers-new-home.webp",
  ogImageAlt:
    "Movers bring a blanket-wrapped dining table into a new modern villa with large windows in Tilal Al Ghaf",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf",
      name: "Movers and Packers in Tilal Al Ghaf | Villas, Townhouses",
      description:
        "Movers and packers in Tilal Al Ghaf for new townhouses, villas and mansions. How to plan around handover, fit-out and new floors, plus a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/tilal-al-ghaf-villa-movers-new-home.webp",
        caption:
          "Movers bring a blanket-wrapped dining table into a new modern villa with large windows in Tilal Al Ghaf",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#service",
      name: "Movers and Packers in Tilal Al Ghaf",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf",
      description:
        "Movers and packers in Tilal Al Ghaf for new townhouses, villas and mansions. How to plan around handover, fit-out and new floors, plus a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Tilal Al Ghaf",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/tilal-al-ghaf-villa-movers-new-home.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#breadcrumb",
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
          name: "Movers and Packers in Tilal Al Ghaf",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-tilal-al-ghaf#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you move us while the garden is still being built?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, as long as there is a clean, hard path to the door. Loose sand and wet cement are a problem for heavy furniture.",
          },
        },
        {
          "@type": "Question",
          name: "Do you install curtains and TVs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can fit curtains and mount TVs as part of a move. Have the brackets ready, and mark the wall height you want.",
          },
        },
        {
          "@type": "Question",
          name: "Is one day enough for a four-bedroom villa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "With boxes packed in advance, sometimes. With full packing and custom furniture, plan two days.",
          },
        },
        {
          "@type": "Question",
          name: "Will you remove the packing waste?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We flatten the cartons and gather the wrap. Ask us at the quote stage if you want it taken away.",
          },
        },
        {
          "@type": "Question",
          name: "Can movers in Tilal Al Ghaf work with my interior designer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Send us the furniture plan with room names, and we will label each piece to match it.",
          },
        },
      ],
    },
  ],
};

export default function TilalAlGhafMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Tilal Al Ghaf"
        h1="Movers and Packers in Tilal Al Ghaf for New Villas and Townhouses"
        image={heroImg}
        imageAlt="Movers bring a blanket-wrapped dining table into a new modern villa with large windows in Tilal Al Ghaf"
      >
        <p>
          Almost every move here is into a home that nobody has lived in before.
          The paint is fresh, the floor is perfect and the owner can see every
          fingerprint. NewDoor&apos;s movers and packers in Tilal Al Ghaf
          protect the building first and bring in the furniture second.
        </p>
        <p className="font-semibold text-[#191919]">
          Call or WhatsApp 054 707 0472 and tell us the name of your
          neighbourhood.
        </p>
      </PageHero>

      {/* Neighbourhoods + Handover and snagging */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The neighbourhoods and what they mean for a move
              </h2>
            </div>
            <p>
              Tilal Al Ghaf is Majid Al Futtaim&apos;s lagoon community off
              Hessa Street. The homes run from three-bedroom townhouses to very
              large mansions.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Elan:</strong> three and
                four-bedroom townhouses. The stairs decide which furniture is
                dismantled.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Aura and Aura Gardens:
                </strong>{" "}
                three and four-bedroom homes with gardens and family furniture.
              </li>
              <li>
                <strong className="text-[#191919]">Harmony and Alaya:</strong>{" "}
                four to six-bedroom villas, often two loads or two days.
              </li>
              <li>
                <strong className="text-[#191919]">Amara:</strong> twin villas,
                where one wall and part of the frontage are shared.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Elysian, Serenity and Lanai Islands:
                </strong>{" "}
                the largest homes, with art, stone tables and custom pieces.
              </li>
            </ul>
            <p>
              Some parts are finished and others are still being built. Ask
              whether the road to your house is open to trucks on the date you
              want, since a construction lorry can block a new street without
              warning.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Before you choose a date: handover and snagging
              </h2>
            </div>
            <p>
              A handover date is a plan, and plans move. We suggest that you do
              not give notice on your old home until you have the keys. Then
              allow about a week between keys and truck for these jobs:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Inspect the house and list every defect with photos.</li>
              <li>
                Test water, power, drains and air conditioning on all floors.
              </li>
              <li>
                Finish curtains, wallpaper and built-in cupboards while the
                rooms are empty.
              </li>
              <li>Clean once after the workers leave.</li>
              <li>
                Walk through with our team leader, by video if you prefer, and
                decide where each large piece goes.
              </li>
            </ol>
            <p>
              We have a simple rule for new homes. If the carpenter is still
              working in a room, no furniture goes into it. Dust gets into
              everything, and moving a sofa twice means paying twice.
            </p>
          </div>
        </div>
      </section>

      {/* Protecting a home that is still perfect */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Protecting a home that is still perfect
              </h2>
            </div>
            <p>
              New plaster marks more easily than old plaster. Our crew brings
              floor runners, corner pads and door-frame covers, and we lay them
              before the first box comes in. Furniture is wrapped at the old
              address and unwrapped only in its final position.
            </p>
            <p>
              Wooden legs get felt pads. Heavy cabinets are carried or rolled on
              soft wheels, not dragged. Glass balustrades are covered on both
              sides, and we send large pieces up the stairs with one person
              whose only job is to watch the edges.
            </p>
            <p>
              Take photos of the walls and floors with the team leader before
              and after. It takes five minutes and saves arguments with
              everyone.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={sofaWrapImg}
              alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Villa movers + Townhouse movers */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Tilal Al Ghaf for large and luxury homes
              </h2>
            </div>
            <p>
              Villa movers in Tilal Al Ghaf are often asked to handle items that
              cannot be replaced from a shop: a stone dining table, a
              chandelier, framed art or a grand piano. Tell us about each one
              before the visit. We check the weight, the door width and the
              turning space, and we bring the right equipment.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Paintings and mirrors stand upright, with corner guards and a
                rigid board on each side.
              </li>
              <li>Stone and marble tops travel on their edge, never flat.</li>
              <li>Crystal is packed piece by piece in small boxes.</li>
              <li>
                Pianos go with a specialist crew. See{" "}
                <Link href="/piano-movers-in-dubai">piano movers</Link>.
              </li>
            </ul>
            <p>
              For villas with a lift inside, ask the installer about its weight
              limit. A home lift is made for people, not for a loaded cabinet.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Townhouse movers in Tilal Al Ghaf: tight timing, close
                neighbours
              </h2>
            </div>
            <p>
              In Elan, rows of townhouses are often occupied within a few months
              of each other. Two trucks on one short street are common at the
              weekend. Townhouse movers in Tilal Al Ghaf need to be early, park
              close to the kerb and leave the neighbour&apos;s drive open.
            </p>
            <p>
              We ask for photos of the front path and the stairs. After that we
              decide what to dismantle at the old home, so that nothing gets
              stuck in the new one.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Band: If the keys are late (with storage 3:2 image) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="border-l-4 border-b-4 border-[#FFAD2B]">
              <ContentImage
                src={storageImg}
                alt="Wrapped sofas, stacked boxes and covered chairs arranged on pallets in a clean indoor storage unit"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                If the keys are late
              </h2>
            </div>
            <p>Delays are normal in new projects. Your options are simple:</p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">Move the date.</strong> We will
                find another slot if a crew is available.
              </li>
              <li>
                <strong className="text-white">Store everything.</strong> Our
                partner&apos;s facility has CCTV, climate control and fire
                protection.
              </li>
              <li>
                <strong className="text-white">Store part of it.</strong> Keep
                the beds and the kitchen box with you, and store the rest.
              </li>
            </ul>
            <p>
              Read more about{" "}
              <Link href="/furniture-storage-in-dubai">
                storing furniture between homes
              </Link>
              , and ask for the storage terms before you sign.
            </p>
          </div>
        </div>
      </section>

      {/* Rules at the gate + Prices */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Rules at the gate
              </h2>
            </div>
            <p>
              We found no public page with the community&apos;s moving hours or
              permit steps. Please ask community management for the current
              rules, and check four points: allowed days, working hours, vehicle
              size, and papers for the crew. If your contractor already has a
              permit for fit-out work, do not assume that it covers a removal
              truck.
            </p>
            <p>
              Hessa Street is the main road to the community, with connections
              to Al Khail Road, Sheikh Mohammed bin Zayed Road and Emirates
              Road. Rush hour on Hessa Street is slow, so we prefer to cross it
              before or after.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting in Tilal Al Ghaf: prices
              </h2>
            </div>
            <p>
              House shifting in Tilal Al Ghaf is quoted after a visit, because
              two villas with the same number of bedrooms can hold very
              different things. As a guide, a home with three bedrooms begins at
              AED 2,468. The starting figure for a five-bedroom one is AED
              3,308. Prices include 5% VAT.
            </p>
            <p>
              What pushes a quote up is easy to list: full packing, special
              crates, stone furniture, custom wardrobes and extra protection for
              new floors. What brings it down is packing your own books and
              clothes, and selling the pieces that belong to the old house.
            </p>
            <p className="font-semibold text-[#191919]">
              Call 054 707 0472 with your handover date and we will plan the
              visit to your current home.
            </p>
          </div>
        </div>
      </section>

      {/* A calmer first week + Why NewDoor */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClockIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                A calmer first week
              </h2>
            </div>
            <p>
              Do not try to unpack a large new house in one evening. Start with
              the bedrooms and one bathroom. Then set up the kitchen for
              breakfast. Leave the guest room and the store for the weekend. We
              can come back on another day for unpacking or for changes to the
              furniture, if you agree it in the quote.
            </p>
            <p>
              Keep the empty boxes for one week. New houses sometimes need a
              repair behind a cupboard, and you may have to pack a room again
              for a day.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why NewDoor
              </h2>
            </div>
            <p>
              NewDoor has worked in Dubai since 2012 and has more than ten
              workers, its own trucks, a trade licence and insurance. We will
              visit your current home for free, write down every service, and
              give the plan a name and a phone number. The team leader stays
              with you from the first box to the last bolt.
            </p>
            <p>
              Not sure you need a full moving company in Tilal Al Ghaf? Our
              house movers can do the heavy half, and you can do the boxes.
              Furniture movers can also bring in a new dining table or wardrobe
              after you have settled.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Tilal Al Ghaf
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you move us while the garden is still being built?"
              defaultOpen
            >
              <p>
                Yes, as long as there is a clean, hard path to the door. Loose
                sand and wet cement are a problem for heavy furniture.
              </p>
            </FaqItem>
            <FaqItem question="Do you install curtains and TVs?">
              <p>
                We can fit curtains and mount TVs as part of a move. Have the
                brackets ready, and mark the wall height you want.
              </p>
            </FaqItem>
            <FaqItem question="Is one day enough for a four-bedroom villa?">
              <p>
                With boxes packed in advance, sometimes. With full packing and
                custom furniture, plan two days.
              </p>
            </FaqItem>
            <FaqItem question="Will you remove the packing waste?">
              <p>
                We flatten the cartons and gather the wrap. Ask us at the quote
                stage if you want it taken away.
              </p>
            </FaqItem>
            <FaqItem question="Can movers in Tilal Al Ghaf work with my interior designer?">
              <p>
                Yes. Send us the furniture plan with room names, and we will
                label each piece to match it.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Close to Tilal Al Ghaf */}
      <section className="py-10 md:py-12 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Close to Tilal Al Ghaf
          </h2>
          <p>
            We also move homes in{" "}
            <Link href="/movers-and-packers-in-dubai-sports-city">
              Dubai Sports City
            </Link>
            , <Link href="/movers-and-packers-in-motor-city">Motor City</Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Talk to movers and packers in Tilal Al Ghaf"
        idPrefix="tilal-al-ghaf-quote"
        submitLabel="Ask for a free visit"
      >
        <p>
          Tell us your neighbourhood, your handover date and the pieces you
          worry about most. Ring 054 707 0472, or{" "}
          <Link href="/contact-us">ask for a free visit</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
