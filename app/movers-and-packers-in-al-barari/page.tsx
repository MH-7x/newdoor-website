import Link from "next/link";
import heroImg from "@/public/images/al-barari-villa-movers-green-garden.webp";
import gardenImg from "@/public/images/villa-garden-furniture-packing-dubai.webp";
import surveyImg from "@/public/images/mover-site-visit-checklist.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  ClipboardIcon,
  CalendarIcon,
  VillaIcon,
  PianoIcon,
  TruckIcon,
  ApartmentIcon,
  TagIcon,
  StorageIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Barari | Villas, Pianos, Gardens",
  description:
    "Movers and packers in Al Barari for large villas and garden apartments. Planning for art, pianos and outdoor furniture. Book a free site visit.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-barari-villa-movers-green-garden.webp",
  ogImageAlt:
    "Movers carry a wrapped garden bench along a stone path through dense greenery at a villa in Al Barari",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari",
      name: "Movers and Packers in Al Barari | Villas, Pianos, Gardens",
      description:
        "Movers and packers in Al Barari for large villas and garden apartments. Planning for art, pianos and outdoor furniture. Book a free site visit.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-barari-villa-movers-green-garden.webp",
        caption:
          "Movers carry a wrapped garden bench along a stone path through dense greenery at a villa in Al Barari",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#service",
      name: "Movers and Packers in Al Barari",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari",
      description:
        "Movers and packers in Al Barari for large villas and garden apartments. Planning for art, pianos and outdoor furniture. Book a free site visit.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Barari",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-barari-villa-movers-green-garden.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#breadcrumb",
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
          name: "Movers and Packers in Al Barari",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-barari#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you pack art and antiques?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We use corner guards, boards and custom boxes. For very valuable works, ask your insurer if a specialist crate is required.",
          },
        },
        {
          "@type": "Question",
          name: "Do you dig up trees?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. A landscaping company should do that. We can transport plants in pots.",
          },
        },
        {
          "@type": "Question",
          name: "How far ahead should I book a large villa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Three to four weeks gives time for a survey, a permit and a calm packing plan.",
          },
        },
        {
          "@type": "Question",
          name: "Can you bring furniture through a garden door?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often that is the best way in. We check the path, the steps and the door width at the visit.",
          },
        },
        {
          "@type": "Question",
          name: "Will you work with my house staff?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It helps when one of them knows which boxes belong to which room.",
          },
        },
      ],
    },
  ],
};

export default function AlBarariMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Al Barari"
        h1="Movers and Packers in Al Barari for Large Villas and Garden Homes"
        image={heroImg}
        imageAlt="Movers carry a wrapped garden bench along a stone path through dense greenery at a villa in Al Barari"
      >
        <p>
          About sixty percent of Al Barari is green. Paths wind between lakes,
          streams and thick planting, and some front doors are a real walk from
          the road. NewDoor&apos;s movers and packers in Al Barari plan that
          walk as carefully as the drive.
        </p>
        <p className="font-semibold text-white">
          Ask for a free site visit on 054 707 0472.
        </p>
      </PageHero>

      {/* The homes and their size */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              The homes and their size
            </h2>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Neighbourhood
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Homes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  The Residences
                </td>
                <td className="px-4 py-3.5">
                  Villas with five or six bedrooms and more than 12,700 square
                  feet
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  The Reserve
                </td>
                <td className="px-4 py-3.5">
                  28 very large villas on plots from about 31,000 square feet
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  The Nest
                </td>
                <td className="px-4 py-3.5">55 villas with four bedrooms</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Seventh Heaven
                </td>
                <td className="px-4 py-3.5">
                  Apartments with one to three bedrooms, some with private lifts
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Ashjar
                </td>
                <td className="px-4 py-3.5">
                  120 homes in nine low buildings of five floors
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  The Neighbourhood
                </td>
                <td className="px-4 py-3.5">Studios to two-bedroom flats</td>
              </tr>
            </tbody>
          </DataTable>

          <p className="max-w-4xl">
            These numbers explain why a price over the phone is not serious
            here. A six-bedroom villa may hold a normal family household or a
            private collection.
          </p>
        </div>
      </section>

      {/* The site visit: two hours well spent */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The site visit: two hours well spent
              </h2>
            </div>
            <p>
              A survey for a large villa is slower than for a flat. Our team
              leader walks through every room, the staff rooms, the garage, the
              plant room and the garden. We write down:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>pieces that need a crate or more than two people</li>
              <li>items that belong to the house and must stay</li>
              <li>the distance from each terrace to the nearest road</li>
              <li>glass doors that could be opened wide for large furniture</li>
              <li>
                rooms that can be packed early without disturbing the family
              </li>
            </ul>
            <p>
              You get a plan with the days, the crew size and the order of
              rooms. For the general method, see{" "}
              <Link href="/villa-movers-in-dubai">villa movers in Dubai</Link>.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={surveyImg}
              alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Dark Charcoal Band: Luxury villa movers in Al Barari: a two or three-day plan */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Luxury villa movers in Al Barari: a two or three-day plan
            </h2>
          </div>
          <p className="max-w-3xl">
            Luxury villa movers in Al Barari should not try to do everything in
            one long shift. Tired people drop things.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-6 space-y-2">
              <p>
                <strong className="text-white">Day one.</strong> Library, guest
                rooms, formal dining room, glass and art. The family still uses
                the kitchen and the bedrooms.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-6 space-y-2">
              <p>
                <strong className="text-white">Day two.</strong> Wardrobes,
                bedrooms, office and the rest of the kitchen. Large furniture is
                dismantled and wrapped.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-6 space-y-2">
              <p>
                <strong className="text-white">Day three.</strong> Loading,
                transport and rebuilding. Beds first, then the family room, then
                everything else.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            One person from your household should have the last word on where
            things go. Ten opinions in a large hallway cost more time than any
            staircase.
          </p>
        </div>
      </section>

      {/* Garden furniture movers in Al Barari */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={gardenImg}
              alt="A mover wraps outdoor chairs and stacks cushions on a villa terrace beside potted plants"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Garden furniture movers in Al Barari
              </h2>
            </div>
            <p>
              Here the garden is a room of its own, and sometimes the largest
              one. Garden furniture movers in Al Barari deal with teak tables,
              stone benches, umbrellas with heavy bases, hammocks, lanterns and
              outdoor kitchens.
            </p>
            <p className="font-semibold text-[#191919]">
              What helps before the day:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Turn off the sprinklers two days earlier. Wet soil and paving
                are slippery.
              </li>
              <li>
                Clean leaves and algae from the furniture and let it dry.
              </li>
              <li>
                Mark the route for the movers with small flags if there are
                hidden pipes or lights.
              </li>
              <li>
                Decide which plants come with you. Pots can be moved, but
                planted trees need a gardener.
              </li>
              <li>Drain fountains and disconnect pumps.</li>
            </ol>
            <p>
              Stone and concrete pieces are moved on boards, so the lawn does
              not suffer. In a green community, repairing a flower bed is part
              of good manners, but not damaging it is better.
            </p>
          </div>
        </div>
      </section>

      {/* Piano movers + Villa movers and access */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <PianoIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Piano movers in Al Barari
              </h2>
            </div>
            <p>
              Large homes often have a grand piano, and gardens bring humidity.
              Piano movers in Al Barari should keep the instrument out of the
              open air for as short a time as possible.
            </p>
            <p>
              The legs, lyre and lid come off a grand piano. The body goes on
              its side on a padded board, with straps, and rolls to the door.
              For a garden path with steps, we lay boards. Please have a tuner
              ready for two or three weeks after the move, once the piano is
              used to the new room.
            </p>
            <p>
              There is more information under{" "}
              <Link href="/piano-movers-in-dubai">piano moving</Link>, including
              what we need to know for a quote.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Al Barari and the question of access
              </h2>
            </div>
            <p>
              Al Barari is a private gated community off Sheikh Mohammed bin
              Zayed Road. The junctions around it can be slow, so we take that
              into account and arrive early.
            </p>
            <p>
              There are no public rules that we could find for removal trucks.
              Ask the community office for:
            </p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>the working days and hours</li>
              <li>the largest vehicle that may enter</li>
              <li>a gate pass for the crew and each truck</li>
              <li>the place where a truck may wait</li>
              <li>the rules about noise and waste</li>
            </ul>
            <p>
              Villa movers in Al Barari may need to use a smaller vehicle
              between the house and a larger truck. That is quoted in advance as
              part of the job.
            </p>
          </div>
        </div>
      </section>

      {/* Apartments + Villa prices + Storage + Privacy */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Apartments in Seventh Heaven, Ashjar and The Neighbourhood
                </h2>
              </div>
              <p>
                An apartment here is still not an ordinary flat. Terraces are
                deep, furniture is often large, and planting covers the
                approach. Some homes in Seventh Heaven have a private lift,
                which is wonderful for guests and usually too small for a sofa.
                Ask building management about the service route.
              </p>
              <p>
                A studio move starts from AED 683 and a one-bedroom from AED
                998. Larger flats start from AED 1,418 with two bedrooms and AED
                2,048 with three.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Villa prices
                </h2>
              </div>
              <p>
                Our lists begin at AED 2,468 for a three-bedroom villa and AED
                3,308 for one with five bedrooms. Prices include 5% VAT. Homes
                in Al Barari are often far bigger than the average, so please
                see these as a base and not as an estimate. Crates, pianos,
                stone, long carries and a second day are listed separately in
                the quote.
              </p>
              <p className="font-semibold text-[#191919]">
                Call 054 707 0472 to pick a time for the visit. The quote that
                follows is free.
              </p>
            </div>
          </div>

          <div className="pt-10 border-t border-[#DFE1E4] grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Storage during renovation
                </h2>
              </div>
              <p>
                Owners often renovate before they move in. Paint dust and humid
                air are bad for wood, books and paintings. Our partner&apos;s
                facility offers climate control, cameras and fire protection. We
                number each piece, photograph it, and return it by room when the
                house is ready. Ask about{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                during the survey.
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Privacy and trust
                </h2>
              </div>
              <p>
                You are letting a team into every room, so it is fair to ask who
                they are. Ask us for the crew names before the day. The team
                leader is the only one who needs your phone number, and photos
                are taken for the inventory only. Jewellery, watches, cash and
                personal papers should stay with you. Lock them in your car or a
                safe place before we begin.
              </p>
              <p>
                NewDoor has been in business since 2012, with a trade licence,
                insurance and its own crew. When you speak to other movers in Al
                Barari, ask if the same crew will come on every day of the move.
              </p>
              <p>
                A professional moving company in Al Barari should also be able
                to talk about soil, stone and tall glass. Test us on that during
                the visit. House movers who only ask for the number of bedrooms
                have not understood the job.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Al Barari
          </h2>
          <div className="space-y-3">
            <FaqItem question="Can you pack art and antiques?" defaultOpen>
              <p>
                Yes. We use corner guards, boards and custom boxes. For very
                valuable works, ask your insurer if a specialist crate is
                required.
              </p>
            </FaqItem>
            <FaqItem question="Do you dig up trees?">
              <p>
                No. A landscaping company should do that. We can transport
                plants in pots.
              </p>
            </FaqItem>
            <FaqItem question="How far ahead should I book a large villa?">
              <p>
                Three to four weeks gives time for a survey, a permit and a calm
                packing plan.
              </p>
            </FaqItem>
            <FaqItem question="Can you bring furniture through a garden door?">
              <p>
                Often that is the best way in. We check the path, the steps and
                the door width at the visit.
              </p>
            </FaqItem>
            <FaqItem question="Will you work with my house staff?">
              <p>
                Yes. It helps when one of them knows which boxes belong to which
                room.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Other communities */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Other communities
          </h2>
          <p>
            We also move families in{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-nad-al-sheba">Nad Al Sheba</Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Arrange a visit with movers and packers in Al Barari"
        idPrefix="al-barari-quote"
        submitLabel="Book your Al Barari survey"
      >
        <p>
          Give us the neighbourhood, the number of bedrooms and any piece that
          worries you. Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">book the survey here</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
