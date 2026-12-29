import Link from "next/link";
import heroImg from "@/public/images/jvc-townhouse-movers-carport.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import wardrobeImg from "@/public/images/wardrobe-dismantling-labelled-fittings.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CheckIcon,
  CompassIcon,
  CalendarIcon,
  ApartmentIcon,
  VillaIcon,
  SofaIcon,
  OfficeIcon,
  TagIcon,
  ClipboardIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in JVC | Flats, Townhouses & Villas",
  description:
    "Movers and packers in JVC for apartments, townhouses and villas. Learn the community's moving hours, district access and lift tips, then get a quote.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-jvc",
  ogImage:
    "https://newdoormoversandpackers.com/images/jvc-townhouse-movers-carport.webp",
  ogImageAlt:
    "Movers carry a wrapped headboard from a white JVC townhouse, with mid-rise apartment blocks behind",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jvc",
      name: "Movers and Packers in JVC | Flats, Townhouses & Villas",
      description:
        "Movers and packers in JVC for apartments, townhouses and villas. Learn the community's moving hours, district access and lift tips, then get a quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/jvc-townhouse-movers-carport.webp",
        caption:
          "Movers carry a wrapped headboard from a white JVC townhouse, with mid-rise apartment blocks behind",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#service",
      name: "Movers and Packers in JVC",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jvc",
      description:
        "Movers and packers in JVC for apartments, townhouses and villas. Learn the community's moving hours, district access and lift tips, then get a quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Jumeirah Village Circle",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/jvc-townhouse-movers-carport.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#breadcrumb",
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
          name: "Movers and Packers in JVC",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-jvc",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jvc#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you store my furniture if the new flat is not ready?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We take it to a partner facility with CCTV and climate control, then deliver it to JVC when you have the keys and the permit.",
          },
        },
        {
          "@type": "Question",
          name: "Which items can you not transport?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gas bottles, fuel, paint thinner, fireworks and anything illegal. If you have a barbecue with a cylinder, disconnect it and arrange the cylinder separately.",
          },
        },
        {
          "@type": "Question",
          name: "What do I do if I have a problem with the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Speak to the team leader first and take a photo. Then call or message 054 707 0472. We keep the job list, so we can check what happened.",
          },
        },
        {
          "@type": "Question",
          name: "Do you promise that nothing will be damaged?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No honest mover can promise that. We protect the furniture, the floors and the lift, and we have insurance. Ask us how the cover works before the day.",
          },
        },
        {
          "@type": "Question",
          name: "Can I see customer reviews?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We will add reviews to our website as customers write them. You can also ask us how we would handle your building, and judge the answer.",
          },
        },
        {
          "@type": "Question",
          name: "Can I move from one JVC district to another in a day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For a flat or a small townhouse, yes. You may need a move-out and a move-in permit for the same date, so apply for both together.",
          },
        },
      ],
    },
  ],
};

export default function JvcMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in JVC"
        h1="Movers and Packers in JVC for Apartments, Townhouses and Villas"
        image={heroImg}
        imageAlt="Movers carry a wrapped headboard from a white JVC townhouse, with mid-rise apartment blocks behind"
      >
        <p>
          Two neighbours in Jumeirah Village Circle can need completely
          different moves. One lives on the ninth floor with a shared lift. The
          other has a three-storey townhouse with a carport. NewDoor&apos;s
          movers and packers in JVC ask which one you are before anything else.
        </p>
        <p className="font-semibold text-[#191919]">
          Send your district number and building name to 054 707 0472 on
          WhatsApp, and we will tell you what to prepare.
        </p>
      </PageHero>

      {/* Know your district + Moving hours and permits */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Know your district first
              </h2>
            </div>
            <p>
              JVC is divided into numbered districts, from 10 to 19, inside a
              ring of main roads. The number matters more than the street name,
              because many streets look alike and some are one-way.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">
                  Coming from Al Khail Road or Hessa Street:
                </strong>{" "}
                the districts nearest the entrances are quick to reach, and they
                are also the busiest at rush hour.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Coming from Sheikh Mohammed bin Zayed Road:
                </strong>{" "}
                a truck has to cross part of the community, so ask about
                roadworks.
              </li>
              <li>
                <strong className="text-[#191919]">Newer plots:</strong>{" "}
                construction next door can take the space where the truck should
                stand. Look at the street the day before.
              </li>
            </ul>
            <p className="font-semibold text-[#191919]">
              A map pin sent on the morning of the move saves more time than any
              address.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving hours and permits in JVC
              </h2>
            </div>
            <p>
              Dubai Holding&apos;s community rules list Jumeirah Village Circle
              among its communities. The published rules say:
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Rule
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    What it means for you
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Move-ins from 9am to 5pm, Monday to Saturday
                  </td>
                  <td className="px-4 py-3.5">
                    No early start before nine, and no Sunday move
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Move-outs from 10am to 5pm
                  </td>
                  <td className="px-4 py-3.5">
                    One hour less, so pack the day before
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    No moves on public holidays
                  </td>
                  <td className="px-4 py-3.5">
                    Check the calendar when your lease ends
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Three days&apos; notice
                  </td>
                  <td className="px-4 py-3.5">
                    Apply before you confirm the crew
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Service vehicles may stay up to four hours
                  </td>
                  <td className="px-4 py-3.5">
                    A large home may need a different arrangement
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Many apartment buildings in JVC are run by their own owners&apos;
              association or management company. It may add a deposit, a lift
              booking or its own form. Ask both, and send us the answers.
            </p>
          </div>
        </div>
      </section>

      {/* Apartment blocks */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment blocks
              </h2>
            </div>
            <p>
              Most JVC blocks are mid-rise, with studios and one or two-bedroom
              flats in large numbers. The usual problem is not the height. It is
              that there may be only two or three lifts, and everyone wants one
              at the end of the month.
            </p>
            <p className="font-semibold text-[#191919]">What works:</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Book the lift for the longest slot you can get.</li>
              <li>
                Have every box closed and stacked near the door before the crew
                arrives.
              </li>
              <li>
                Take beds and wardrobes apart first, so the lift is never
                waiting.
              </li>
              <li>
                Ask if the basement ramp has a height limit. A box truck often
                has to stay outside.
              </li>
              <li>Keep the corridor clear. Neighbours need it as well.</li>
            </ol>
            <p>
              Read about{" "}
              <Link href="/apartment-movers-in-dubai">apartment moving</Link>{" "}
              for a full list of questions to ask your building. Flats start
              from AED 683 for a studio.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={hallwayImg}
              alt="Two movers carry sealed cardboard boxes along a bright apartment corridor with floor protection"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Townhouses & Villas */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House moving in a JVC townhouse
              </h2>
            </div>
            <p>
              Townhouses here usually have two or three floors and a covered
              carport. They look simple from outside, but the stairs are narrow
              and turn sharply.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Large wardrobes go down in panels.</li>
              <li>
                Super-king mattresses may need to bend slightly around the
                landing. Tell us if yours is a rigid model.
              </li>
              <li>
                The roof terrace is easy to forget. Barbecues, planters and
                rattan sofas all have to come down the same stairs.
              </li>
              <li>
                The carport is a good place to stage boxes, but it is often too
                low for the truck itself.
              </li>
            </ul>
            <p>
              We send two people for the stairs and keep one at the truck, so
              that the front door is never left open and empty.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa relocation in Jumeirah Village Circle
              </h2>
            </div>
            <p>
              The community also has older two-bedroom villas and larger family
              villas around the parks. They have their own gates and small
              gardens, and the truck can usually stop close by.
            </p>
            <p>
              A villa relocation needs a site visit, because garden sheds and
              storerooms hide a lot. We price it from what we see, starting from
              AED 2,468 for three bedrooms. Prices include 5% VAT. For packing
              order, stairs and outdoor items, see our{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link> guide.
            </p>
          </div>
        </div>
      </section>

      {/* Furniture movers & Office movers in JVC */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <ContentImage
                src={wardrobeImg}
                alt="A mover drops screws into a labelled clear bag beside the stacked panels of a dismantled wardrobe"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Furniture movers in JVC
                </h2>
              </div>
              <p>
                People in JVC move often, and a lot of furniture changes hands
                between neighbours. If you have sold a sofa to someone in the
                next district, we can collect it and deliver it in one short
                visit.
              </p>
              <p className="font-semibold text-[#191919]">Send us:</p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>a photo of the item from the front and the side</li>
                <li>its longest measurement</li>
                <li>the floor at both ends</li>
                <li>the time slot each building allows</li>
              </ul>
              <p>
                Our <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                dismantle and rebuild beds, wardrobes and tables. Tell us if a
                piece has already been rebuilt several times, because flat-pack
                joints get weaker with each move.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-[#DFE1E4] max-w-3xl space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Office movers for small JVC businesses
              </h2>
            </div>
            <p>
              Many people run a business from a JVC flat or from a small
              ground-floor unit. Salons, clinics, nurseries and online shops all
              have stock and equipment to protect. We can work after closing
              time if the building allows it.
            </p>
            <p>
              Pack stock by product and count it before it leaves. Carry the
              payment machine, the laptop and the paperwork yourself. For a
              larger team, use our{" "}
              <Link href="/office-movers-in-dubai">office movers</Link>{" "}
              checklist.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Rows: Our relocation services in JVC at a glance (design 4.png style) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Our relocation services in JVC at a glance
          </h2>
          <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Packing materials, and packing of the full home or only the
                kitchen
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">Dismantling and rebuilding</span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Loading, transport and unloading with 3-ton or smaller trucks
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Unpacking, TV mounting, curtains and AC removal on request
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Storage with a partner when the new keys are late
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Moves inside JVC, across Dubai and to other emirates
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Saving money + Moving out + Why choose NewDoor */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Saving money on a JVC move
                </h2>
              </div>
              <p>
                The cheapest hour is the one you do not pay for. In JVC, time is
                usually lost while waiting for a lift, looking for parking or
                finishing the packing.
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Move in the middle of the month if your contract allows it.
                </li>
                <li>Offer your building two possible dates.</li>
                <li>
                  Sell furniture that will not fit the new layout. JVC flats
                  differ a lot in size and shape.
                </li>
                <li>Pack clothes, books and toys yourself.</li>
                <li>
                  Ask a friend to hold the parking space from early morning.
                </li>
              </ul>
              <p>
                If you leave a large flat for a smaller one, compare the price
                of{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                with the value of what you want to keep. Sometimes it is worth
                it. Sometimes a second-hand app is the better answer.
              </p>
              <p className="font-semibold text-[#191919]">
                Would your move cost less on another date? Ask us on 054 707
                0472.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Moving out of JVC
                </h2>
              </div>
              <p>Before you hand back the keys, close these points:</p>
              <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
                <li>
                  Apply for the move-out permit, and pay any open community or
                  cooling bills.
                </li>
                <li>
                  Tell the DEWA and the internet companies about your last day.
                </li>
                <li>Return access cards, parking tags and pool cards.</li>
                <li>
                  Fill the holes from shelves and TV brackets if your lease asks
                  for it.
                </li>
                <li>Take photos of each empty room, with the date.</li>
              </ol>
            </div>
          </div>

          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why choose NewDoor in JVC?
              </h2>
            </div>
            <p>
              JVC movers often arrive with one plan for every address. We ask
              about the district, the building and the stairs, then choose the
              truck. NewDoor has more than ten workers and its own trucks, and
              we have worked in Dubai since 2012. The company has a trade
              licence and insurance. You get a free quote, and a free visit for
              a townhouse or villa.
            </p>
            <p>
              If you are looking for a moving company in JVC, a good test is to
              give only your building name. Local movers should ask for the
              district, the floor and the lift time straight away.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in JVC
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you store my furniture if the new flat is not ready?"
              defaultOpen
            >
              <p>
                Yes. We take it to a partner facility with CCTV and climate
                control, then deliver it to JVC when you have the keys and the
                permit.
              </p>
            </FaqItem>
            <FaqItem question="Which items can you not transport?">
              <p>
                Gas bottles, fuel, paint thinner, fireworks and anything
                illegal. If you have a barbecue with a cylinder, disconnect it
                and arrange the cylinder separately.
              </p>
            </FaqItem>
            <FaqItem question="What do I do if I have a problem with the move?">
              <p>
                Speak to the team leader first and take a photo. Then call or
                message 054 707 0472. We keep the job list, so we can check what
                happened.
              </p>
            </FaqItem>
            <FaqItem question="Do you promise that nothing will be damaged?">
              <p>
                No honest mover can promise that. We protect the furniture, the
                floors and the lift, and we have insurance. Ask us how the cover
                works before the day.
              </p>
            </FaqItem>
            <FaqItem question="Can I see customer reviews?">
              <p>
                We will add reviews to our website as customers write them. You
                can also ask us how we would handle your building, and judge the
                answer.
              </p>
            </FaqItem>
            <FaqItem question="Can I move from one JVC district to another in a day?">
              <p>
                For a flat or a small townhouse, yes. You may need a move-out
                and a move-in permit for the same date, so apply for both
                together.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Nearby communities */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Nearby communities
          </h2>
          <p>
            We also move homes in{" "}
            <Link href="/movers-and-packers-in-al-barsha">Al Barsha</Link>,{" "}
            <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>
            , and in <Link href="/movers-and-packers-in-arjan">Arjan</Link>,{" "}
            <Link href="/movers-and-packers-in-motor-city">Motor City</Link>,{" "}
            <Link href="/movers-and-packers-in-dubai-sports-city">
              Dubai Sports City
            </Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-dubai-production-city">
              Dubai Production City
            </Link>{" "}
            (IMPZ).
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in JVC"
        idPrefix="jvc-quote"
        submitLabel="Send your JVC move details"
      >
        <p>
          Tell us your district, your building or townhouse number and the date
          you want. We will suggest the truck, the crew and the start time. Call
          054 707 0472 or{" "}
          <Link href="/contact-us">send your JVC move details</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
