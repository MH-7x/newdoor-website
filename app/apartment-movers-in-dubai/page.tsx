import Link from "next/link";
import heroImg from "@/public/images/apartment-movers-dubai-service-lift.webp";
import loadingBayImg from "@/public/images/apartment-loading-bay-trolley-dubai.webp";
import wardrobeImg from "@/public/images/wardrobe-dismantling-labelled-fittings.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { buildPageMetadata } from "@/lib/site";
import {
  ApartmentIcon,
  ClipboardIcon,
  CheckIcon,
  WrenchIcon,
  BoxIcon,
  TagIcon,
  CompassIcon,
  ShieldIcon,
} from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Apartment Movers in Dubai | Lift, Permit & Packing Help",
  description:
    "Apartment movers in Dubai for studios to 3-bedroom flats, from AED 683. Learn how lifts, loading bays and permits shape your move, then get a free quote.",
  canonical: "https://newdoormoversandpackers.com/apartment-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/apartment-movers-dubai-service-lift.webp",
  ogImageAlt:
    "Two movers guide a wrapped mattress into the padded service lift of a Dubai apartment tower",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/apartment-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/apartment-movers-in-dubai",
      name: "Apartment Movers in Dubai | Lift, Permit & Packing Help",
      description:
        "Apartment movers in Dubai for studios to 3-bedroom flats, from AED 683. Learn how lifts, loading bays and permits shape your move, then get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/apartment-movers-dubai-service-lift.webp",
        caption:
          "Two movers guide a wrapped mattress into the padded service lift of a Dubai apartment tower",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/apartment-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/apartment-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/apartment-movers-in-dubai#service",
      name: "Apartment Movers in Dubai",
      serviceType: "Apartment Moving",
      url: "https://newdoormoversandpackers.com/apartment-movers-in-dubai",
      description:
        "Apartment movers in Dubai for studios to 3-bedroom flats, from AED 683. Learn how lifts, loading bays and permits shape your move, then get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/apartment-movers-dubai-service-lift.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/apartment-movers-in-dubai#breadcrumb",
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
          name: "Apartment Movers in Dubai",
          item: "https://newdoormoversandpackers.com/apartment-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/apartment-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/apartment-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you deal with the building's rules for us?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We help with our side: vehicle details, crew details and the hours we need. The permit itself normally has to be requested by the tenant or owner, because it is linked to your contract.",
          },
        },
        {
          "@type": "Question",
          name: "How do you protect fragile things in a high-rise move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "They are packed in small strong boxes, moved in their own lift load and placed on the truck last. That means they come off first and are not stacked under anything.",
          },
        },
        {
          "@type": "Question",
          name: "Is there a weight limit for one item?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on the lift and on how the item can be held. Tell us about anything over about 100 kilograms, such as a marble table, a treadmill or a safe, so that we bring the right equipment.",
          },
        },
        {
          "@type": "Question",
          name: "What if my new flat is not ready?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can store your things at a partner facility and deliver them when you get the keys. See furniture storage for what to prepare.",
          },
        },
        {
          "@type": "Question",
          name: "How should I get the flat ready?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Empty the fridge, clear the balcony, take pictures off the walls and put valuables in your own bag. Keep the corridor clear so that the crew can start at once.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move an apartment in one day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually, yes. Studios and one-bedroom flats fit well into a day. For three bedrooms with full packing, a separate packing day is more comfortable.",
          },
        },
        {
          "@type": "Question",
          name: "What if something is damaged?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Show the team leader straight away and take photos. We record it on the day and explain how the claim works under our cover.",
          },
        },
        {
          "@type": "Question",
          name: "Can I get updates during the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You have the team leader's contact on the day, and you can reach our office by phone or WhatsApp on 054 707 0472.",
          },
        },
      ],
    },
  ],
};

export default function ApartmentMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Apartment Movers in Dubai"
        h1="Apartment Movers in Dubai Who Plan Around Your Building"
        image={heroImg}
        imageAlt="Two movers guide a wrapped mattress into the padded service lift of a Dubai apartment tower"
      >
        <p>
          In an apartment move, the building is in charge. It decides when you
          may start, which lift you use, where the truck stops and how long you
          have. NewDoor&apos;s apartment movers in Dubai begin with those rules,
          then plan the packing and the crew to fit them.
        </p>
        <p className="font-semibold text-white">
          Prices start from AED 683 for a studio. Call or WhatsApp 054 707 0472
          with your tower name and floor for a free quote.
        </p>
      </PageHero>

      {/* Which flats and moves we handle */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Which flats and moves we handle
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Studios and one-bedroom flats, often finished in a day</li>
              <li>Two and three-bedroom family apartments</li>
              <li>Duplexes and penthouses with internal stairs</li>
              <li>Moves between two towers, or two floors of the same tower</li>
              <li>
                Apartment to villa, where the furniture suddenly looks small
              </li>
              <li>Villa to apartment, where some of it will not fit</li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-7 space-y-4 nd-prose">
            <p>
              For the last one, compare the plan with our{" "}
              <Link href="/villa-movers-in-dubai">villa moving</Link> page.
              Large sofas and outdoor furniture are the usual problem.
            </p>
            <p>
              Some people want full-service apartment movers and packers in
              Dubai. Others only need two strong people and a truck. We quote
              both ways, and you can change your mind until the quote is
              confirmed.
            </p>
          </div>
        </div>
      </section>

      {/* What to ask your building before you book */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What to ask your building before you book
              </h2>
            </div>
            <p>
              Most managed towers have a moving procedure. Ask security or the
              management office these questions, and send us the answers.
            </p>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Question
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Why it matters
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Do I need a move-in or move-out permit?
                </td>
                <td className="px-4 py-3.5">
                  Without it, security can stop the truck at the entrance
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Which days and hours are allowed?
                </td>
                <td className="px-4 py-3.5">
                  The hours set the size of the crew
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  How do I book the service lift?
                </td>
                <td className="px-4 py-3.5">
                  Two families cannot use one lift at the same time
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Is there a deposit?
                </td>
                <td className="px-4 py-3.5">
                  Some buildings hold one against damage
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  What is the height limit in the loading area?
                </td>
                <td className="px-4 py-3.5">
                  A 3-ton box truck may be too tall for a basement
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  What papers do the movers need?
                </td>
                <td className="px-4 py-3.5">
                  You may be asked for vehicle and crew details
                </td>
              </tr>
            </tbody>
          </DataTable>

          <p className="max-w-3xl">
            Rules differ from tower to tower, even on the same street. The
            papers a tenant needs often include the tenancy contract and an ID
            copy. Start a week before the date if you can.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-7 grid grid-cols-1 gap-5">
              <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  The loading bay
                </h3>
                <p>
                  A loading bay is useful only if the truck fits and the bay is
                  free. If it is too low, we use a smaller vehicle from a
                  partner company and make more trips. If the building has no
                  bay at all, we look for the closest legal place to stop and
                  add the walking time to the plan.
                </p>
              </div>
              <div className="bg-white border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">The lift</h3>
                <p>
                  We work out how many lift loads you have. A one-bedroom flat
                  might need fifteen to twenty. If the lift is slow or shared,
                  that number matters more than the number of movers.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={loadingBayImg}
                alt="A mover pushes a strapped trolley of boxes across a tower loading bay to an open truck"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our apartment moving services & Will your furniture fit? */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 lg:p-10 space-y-5 nd-prose">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Our apartment moving services
            </h2>
            <p>Choose all of these or only the ones you need:</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">Packing:</strong> the full
                  flat, or only the kitchen and breakables.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">
                    Dismantling and reassembly:
                  </strong>{" "}
                  beds, wardrobes, desks and dining tables.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">
                    Protection of shared areas:
                  </strong>{" "}
                  covers for floors, door frames and lift walls.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">Transport:</strong> 3-ton
                  trucks, or a smaller vehicle for narrow access.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">Fittings:</strong> TV
                  mounting, curtain fitting and AC removal.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">Unpacking:</strong> boxes
                  opened, wrapping taken away.
                </span>
              </li>
              <li className="flex items-start gap-3 bg-white border border-[#DFE1E4] p-4 md:col-span-2">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-[#191919]">Storage:</strong> a partner
                  facility with CCTV and climate control if the new flat is
                  late.
                </span>
              </li>
            </ul>
            <p>
              Moving only a bed and a sofa? Use the{" "}
              <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
              service instead. You will not need a full apartment crew.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <WrenchIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Will your furniture fit?
                </h2>
              </div>
              <p>
                Measure before you pay anyone. You need four numbers: the lift
                door, the lift depth, the flat&apos;s front door, and the
                longest side of your largest item.
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Sofas:</strong> remove the
                  legs and cushions. If a three-seater is longer than the lift
                  is tall, it may need to stand at an angle or go by the stairs.
                </li>
                <li>
                  <strong className="text-[#191919]">King-size beds:</strong>{" "}
                  the frame comes apart, but the mattress does not. Check that
                  it can turn from the corridor into the bedroom.
                </li>
                <li>
                  <strong className="text-[#191919]">Wardrobes:</strong>{" "}
                  sliding-door models have long tracks. Those tracks often
                  decide if the piece fits in the lift.
                </li>
                <li>
                  <strong className="text-[#191919]">Dining tables:</strong>{" "}
                  glass tops travel upright in padding. Stone tops need more
                  hands.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    American-style fridges:
                  </strong>{" "}
                  measure with the doors on. Some doors have to come off.
                </li>
              </ul>
              <p>
                When something will not fit, there are three choices: dismantle
                it further, carry it by the stairs, or leave it. It is better to
                learn this a week before than at the lift door.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={wardrobeImg}
                alt="A mover drops screws into a labelled clear bag beside the stacked panels of a dismantled wardrobe"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-8 border-t border-[#DFE1E4]">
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
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <BoxIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How we pack an apartment
                </h2>
              </div>
              <p>
                Flats have little spare space, so boxes fill the floor quickly.
                We pack one room at a time and build one stack per room, against
                a wall, so you can still walk around.
              </p>
              <p>
                Our packing materials include double-wall boxes, bubble wrap,
                stretch film, tape, mattress covers and furniture blankets.
                Glasses and plates stand upright with paper between them.
                Screens go in padded wrap with their own cables taped in a bag.
                Sofas get a blanket before the film, because film alone can mark
                leather and trap moisture.
              </p>
              <p>
                We mark fragile boxes on the side as well as the top. A label on
                the top disappears the moment another box is placed on it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How much do apartment movers cost & Areas where we move apartments */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How much do apartment movers cost in Dubai?
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Apartment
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
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    From AED 683
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    1 bedroom
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    From AED 998
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    2 bedrooms
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    From AED 1,418
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    3 bedrooms
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    From AED 2,048
                  </td>
                </tr>
              </tbody>
            </DataTable>

            <p>
              Prices include 5% VAT. These figures suit a normal amount of
              furniture and working lifts at both ends. Your quote can change
              with:
            </p>
            <ol className="space-y-2 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>A broken, shared or time-limited lift</li>
              <li>A long walk between the lift and the truck</li>
              <li>Full packing instead of partial packing</li>
              <li>Heavy or custom furniture</li>
              <li>Work outside normal hours, if the building asks for it</li>
              <li>A new address in another emirate</li>
            </ol>
            <p>
              An affordable apartment move is possible without cutting corners.
              Pack your own clothes and books, sell the furniture that will not
              fit, and choose a weekday in the middle of the month.
            </p>
            <p className="font-semibold text-[#191919]">
              Send your floor, your lift rules and a few photos to 054 707 0472,
              and we will reply with a price.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Areas where we move apartments
              </h2>
            </div>
            <p>
              We move flats across Dubai. These areas have their own guides,
              because their buildings work differently:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <Link href="/movers-and-packers-in-business-bay">
                  Business Bay
                </Link>{" "}
                for towers with offices and homes side by side
              </li>
              <li>
                <Link href="/movers-and-packers-in-jlt">JLT</Link> for lakeside
                clusters with shared podiums
              </li>
              <li>
                <Link href="/movers-and-packers-in-jvc">JVC</Link> for mid-rise
                blocks and townhouses
              </li>
              <li>
                <Link href="/movers-and-packers-in-the-greens">The Greens</Link>{" "}
                for low-rise buildings with limited evening parking
              </li>
              <li>
                <Link href="/movers-and-packers-in-burj-khalifa">
                  Burj Khalifa and Downtown
                </Link>{" "}
                for high floors and strict access
              </li>
            </ul>
            <p>
              We also move flats in{" "}
              <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link>,{" "}
              <Link href="/movers-and-packers-in-al-sufouh">Al Sufouh</Link>,{" "}
              <Link href="/movers-and-packers-in-arjan">Arjan</Link>,{" "}
              <Link href="/movers-and-packers-in-dubai-production-city">
                Dubai Production City
              </Link>{" "}
              (IMPZ),{" "}
              <Link href="/movers-and-packers-in-dubai-silicon-oasis">
                Dubai Silicon Oasis
              </Link>
              ,{" "}
              <Link href="/movers-and-packers-in-dubai-sports-city">
                Dubai Sports City
              </Link>
              , <Link href="/movers-and-packers-in-majan">Majan</Link>,{" "}
              <Link href="/movers-and-packers-in-motor-city">Motor City</Link>,{" "}
              <Link href="/movers-and-packers-in-remraam">Remraam</Link> and
              other parts of{" "}
              <Link href="/movers-and-packers-in-dubailand">Dubailand</Link>.
              Send us your building name, because the lift and permit rules can
              change from one block to the next.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white border border-[#DFE1E4] p-5 space-y-2">
                <h3 className="text-lg font-bold text-[#191919]">
                  Apartment movers for Sharjah
                </h3>
                <p>
                  Many people live in Sharjah and work in Dubai, so we often
                  plan moves in both directions. Leave early or late to avoid
                  the commuter hours. Tenancy contracts there are attested by
                  the municipality, and that paperwork is separate from the
                  move. Read more on our{" "}
                  <Link href="/movers-and-packers-in-sharjah">
                    Sharjah page
                  </Link>
                  .
                </p>
              </div>
              <div className="bg-white border border-[#DFE1E4] p-5 space-y-2">
                <h3 className="text-lg font-bold text-[#191919]">
                  Apartment movers for Abu Dhabi
                </h3>
                <p>
                  We also move flats between Dubai and Abu Dhabi. It is a longer
                  drive, so we load early and aim to finish unloading before the
                  building&apos;s closing time. Send us the rules of the Abu
                  Dhabi tower as soon as you have them, because the arrival time
                  depends on them.
                </p>
              </div>
            </div>

            <p>
              Wherever you are going, an apartment relocation works better when
              both buildings have been asked the same questions. Movers and
              packers can speed up the lifting, but they cannot speed up a
              closed loading bay.
            </p>
          </div>
        </div>
      </section>

      {/* How the day runs — Dark band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
            How the day runs
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 list-none pl-0">
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                1
              </span>
              <span>
                The team leader calls before arriving and confirms the lift
                slot.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                2
              </span>
              <span>Floors, corners and the lift are covered.</span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                3
              </span>
              <span>Remaining items are packed, and furniture is dismantled.</span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                4
              </span>
              <span>
                Boxes and furniture go down in planned groups, so the lift never
                travels empty.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                5
              </span>
              <span>
                The truck is loaded with heavy pieces against the front wall and
                fragile ones on top or at the side.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                6
              </span>
              <span>
                At the new flat, beds and wardrobes are rebuilt first.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3 md:col-span-2 lg:col-span-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                7
              </span>
              <span>
                You check the rooms, count the boxes and sign off with the team
                leader.
              </span>
            </li>
          </ol>
          <p className="max-w-3xl text-[#E5E7E9]">
            You can message us at any point. If the building changes your slot
            that morning, tell us at once and we will move the order of work.
          </p>
        </div>
      </section>

      {/* Why choose NewDoor */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ShieldIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Why choose NewDoor as your apartment moving company?
            </h2>
          </div>
          <p>
            We ask about the lift before we talk about the price. That one habit
            prevents many moving-day delays.
          </p>
          <p>
            We have been in business since 2012, with more than ten workers and
            more than five trucks of our own. The company has a trade licence
            and insurance. Our crews can work late in the evening or at night if
            your building allows it, which is sometimes the only time a busy
            tower has a free lift.
          </p>
          <p>
            You also deal with people who say no when no is the right answer. If
            a wardrobe will not survive another rebuild, we will tell you before
            you pay to move it.
          </p>
          <p>
            We are also flexible about scope. Add TV mounting on the morning of
            the move, or drop the unpacking if friends offer to help. We only
            ask that you tell the team leader before the work starts, so the
            price is clear to both sides.
          </p>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about apartment moving
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Do you deal with the building's rules for us?"
              defaultOpen
            >
              <p>
                We help with our side: vehicle details, crew details and the
                hours we need. The permit itself normally has to be requested by
                the tenant or owner, because it is linked to your contract.
              </p>
            </FaqItem>
            <FaqItem question="How do you protect fragile things in a high-rise move?">
              <p>
                They are packed in small strong boxes, moved in their own lift
                load and placed on the truck last. That means they come off
                first and are not stacked under anything.
              </p>
            </FaqItem>
            <FaqItem question="Is there a weight limit for one item?">
              <p>
                It depends on the lift and on how the item can be held. Tell us
                about anything over about 100 kilograms, such as a marble table,
                a treadmill or a safe, so that we bring the right equipment.
              </p>
            </FaqItem>
            <FaqItem question="What if my new flat is not ready?">
              <p>
                We can store your things at a partner facility and deliver them
                when you get the keys. See{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                for what to prepare.
              </p>
            </FaqItem>
            <FaqItem question="How should I get the flat ready?">
              <p>
                Empty the fridge, clear the balcony, take pictures off the walls
                and put valuables in your own bag. Keep the corridor clear so
                that the crew can start at once.
              </p>
            </FaqItem>
            <FaqItem question="Can you move an apartment in one day?">
              <p>
                Usually, yes. Studios and one-bedroom flats fit well into a day.
                For three bedrooms with full packing, a separate packing day is
                more comfortable.
              </p>
            </FaqItem>
            <FaqItem question="What if something is damaged?">
              <p>
                Show the team leader straight away and take photos. We record it
                on the day and explain how the claim works under our cover.
              </p>
            </FaqItem>
            <FaqItem question="Can I get updates during the move?">
              <p>
                Yes. You have the team leader&apos;s contact on the day, and you
                can reach our office by phone or WhatsApp on 054 707 0472.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book apartment movers in Dubai"
        idPrefix="apartment-quote"
        submitLabel="Ask for an apartment moving quote"
      >
        <p>
          Send us your building name, floor, number of bedrooms and the hours
          your management allows. Call 054 707 0472 or{" "}
          <Link href="/contact-us">ask for an apartment moving quote</Link>{" "}
          online.
        </p>
      </QuoteSection>
    </>
  );
}
