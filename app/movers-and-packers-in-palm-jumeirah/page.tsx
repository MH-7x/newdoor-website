import Link from "next/link";
import heroImg from "@/public/images/palm-jumeirah-villa-movers-frond.webp";
import serviceLiftImg from "@/public/images/palm-jumeirah-apartment-service-lift-move.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CalendarIcon,
  TruckIcon,
  VillaIcon,
  ApartmentIcon,
  CompassIcon,
  SofaIcon,
  ShieldIcon,
  StorageIcon,
  CheckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Palm Jumeirah | Villas & Apartments",
  description:
    "Movers and packers in Palm Jumeirah for frond villas and trunk apartments. See permit steps, moving hours and access tips, then get a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah",
  ogImage:
    "https://newdoormoversandpackers.com/images/palm-jumeirah-villa-movers-frond.webp",
  ogImageAlt:
    "Movers bring a wrapped armchair out of a beachfront villa on a Palm Jumeirah frond, with calm water behind",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah",
      name: "Movers and Packers in Palm Jumeirah | Villas & Apartments",
      description:
        "Movers and packers in Palm Jumeirah for frond villas and trunk apartments. See permit steps, moving hours and access tips, then get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/palm-jumeirah-villa-movers-frond.webp",
        caption:
          "Movers bring a wrapped armchair out of a beachfront villa on a Palm Jumeirah frond, with calm water behind",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#service",
      name: "Movers and Packers in Palm Jumeirah",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah",
      description:
        "Movers and packers in Palm Jumeirah for frond villas and trunk apartments. See permit steps, moving hours and access tips, then get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Palm Jumeirah",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/palm-jumeirah-villa-movers-frond.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#breadcrumb",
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
          name: "Movers and Packers in Palm Jumeirah",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-palm-jumeirah#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I move into Palm Jumeirah in the evening?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually not. Nakheel's published moving hours end at 5pm. Start early, because the crew also needs time to unload and clear the packaging inside those hours.",
          },
        },
        {
          "@type": "Question",
          name: "How much does it cost to move on the Palm?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Apartments start from AED 683 for a studio and AED 998 for one bedroom. Villas start from AED 2,468 for three bedrooms. Long carries, large glass pieces and a second truckload add to that, so ask for a free site visit.",
          },
        },
        {
          "@type": "Question",
          name: "What can the movers not carry?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Gas cylinders, fuel, pool chemicals, fireworks and anything illegal. Pool chemicals are the ones frond residents forget, so arrange those with your pool company.",
          },
        },
        {
          "@type": "Question",
          name: "Who applies for the permit, me or the movers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You apply for the move-in or move-out permit as the owner or tenant. The moving company's daily pass is a separate request, and it needs a no-objection letter from you or your landlord.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need two permits to move from one Palm building to another?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You may. You are leaving one home and entering another, and Nakheel handles those as separate permits. Apply for both together and ask for matching dates.",
          },
        },
        {
          "@type": "Question",
          name: "What should I do before moving out?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Give at least three working days' notice, pay your community and utility bills, and cancel access cards, storage lockers and similar services. Nakheel requires a clearance certificate before you leave.",
          },
        },
      ],
    },
  ],
};

export default function PalmJumeirahMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Palm Jumeirah"
        h1="Movers and Packers in Palm Jumeirah for Villas and Apartments"
        image={heroImg}
        imageAlt="Movers bring a wrapped armchair out of a beachfront villa on a Palm Jumeirah frond, with calm water behind"
      >
        <p>
          A move on the Palm depends on where you live on it. A frond villa has
          its own door but sits at the end of a long residential road. A trunk
          apartment shares its lift and loading area with the whole building.
          NewDoor&apos;s movers and packers in Palm Jumeirah plan these as two
          different jobs.
        </p>
        <p className="font-semibold text-[#191919]">
          Call 054 707 0472 with your frond letter or building name, and we will
          tell you what to arrange first.
        </p>
      </PageHero>

      {/* Get the permit before you fix the date */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Get the permit before you fix the date
              </h2>
            </div>
            <p>
              You need a permit to move in or out of Nakheel&apos;s communities,
              and that includes Palm Jumeirah. Nakheel says residents and owners
              can apply through the My Nakheel app or its website, under General
              Services, then Security Services. There is no fee.
            </p>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What to arrange
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What Nakheel publishes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  When to apply
                </td>
                <td className="px-4 py-3.5">
                  3 to 4 working days before the move. Approval usually takes 1
                  to 2 days
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Move-in and move-out permits
                </td>
                <td className="px-4 py-3.5">
                  Two separate permits, so a move within the Palm may need both
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Moving hours
                </td>
                <td className="px-4 py-3.5">
                  Generally 9am to 5pm, Monday to Saturday. No moves on UAE
                  public holidays
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Tenant documents
                </td>
                <td className="px-4 py-3.5">
                  Ejari, with the owner&apos;s ID, passport and visa copies
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Owner documents
                </td>
                <td className="px-4 py-3.5">
                  Title deed or sale agreement, with ID, passport and visa
                  copies
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Moving company pass
                </td>
                <td className="px-4 py-3.5">
                  A separate daily pass for the crew, requested 1 to 2 working
                  days ahead
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  On the day
                </td>
                <td className="px-4 py-3.5">
                  Security asks to see the printed permit confirmation
                </td>
              </tr>
            </tbody>
          </DataTable>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <p className="bg-[#F2F2F2] border-l-4 border-[#191919] p-5">
              Sunday rules differ between Nakheel&apos;s own pages, and
              move-outs can have shorter hours. Check both with community
              management before you book a truck. Your building may add its own
              form too.
            </p>
            <p className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-5">
              The published community rules also let commercial vehicles stay
              for up to four hours for a delivery or service. A full villa takes
              longer than that, so ask how the limit applies to your permit.
            </p>
          </div>
        </div>
      </section>

      {/* What our Palm Jumeirah movers do for you (Dark band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                What our Palm Jumeirah movers do for you
              </h2>
            </div>
            <p>
              You can book a complete move or only the difficult parts. A
              complete move covers the packing materials, packing, dismantling,
              loading, transport, reassembly and placing. Unpacking, TV
              mounting, curtain fitting and AC removal can be added.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
              <li className="py-4 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">Villa movers</strong> for frond
                  homes, with garden and pool furniture included in the plan.
                </span>
              </li>
              <li className="py-4 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">Apartment movers</strong> for
                  trunk buildings, where the job is timed around the service
                  lift.
                </span>
              </li>
              <li className="py-4 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">House movers</strong> for
                  townhouses and family homes leaving the Palm for another part
                  of Dubai.
                </span>
              </li>
              <li className="py-4 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  <strong className="text-white">Local movers</strong> for a
                  change of building or frond without leaving the island.
                </span>
              </li>
            </ul>
            <p className="border-l-4 border-[#FFAD2B] pl-4 text-white">
              NewDoor is a moving company in Al Quoz, open since 2012, with its
              own trade licence and insurance. We have more than 10 workers and
              more than five trucks.
            </p>
          </div>
        </div>
      </section>

      {/* Moving a villa on the fronds */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a villa on the fronds
              </h2>
            </div>
            <p>
              Villa movers in Palm Jumeirah see many sizes of home. Frond homes
              range from three-bedroom Canal Cove villas to Signature Villas
              with up to seven bedrooms. Most have a pool and open onto the
              beach, so there is a lot to move outside the house as well as
              inside.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <p className="font-semibold text-[#191919]">
              What our frond villa movers in Palm Jumeirah check at the site
              visit:
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Truck position.</strong>{" "}
                Frond roads are residential, with villas on both sides. The
                truck must not block a neighbour&apos;s driveway.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Beach-side furniture.
                </strong>{" "}
                Loungers, umbrellas and dining sets collect sand and salt. Rinse
                and dry them, or the grit will scratch everything packed beside
                them.
              </li>
              <li>
                <strong className="text-[#191919]">Upper floors.</strong> Beds
                and wardrobes usually need dismantling before they go down the
                stairs.
              </li>
              <li>
                <strong className="text-[#191919]">Load order.</strong> If the
                villa needs two trips, the second truck has to come back down
                the trunk road. We send bedrooms and kitchen first, and garden
                items last.
              </li>
            </ul>
            <p>
              <Link href="/villa-movers-in-dubai">Villa movers</Link> has more
              on crews, packing days and prices from AED 2,468.
            </p>
          </div>
        </div>
      </section>

      {/* Moving an apartment on the trunk (with palm-jumeirah-apartment-service-lift-move.webp) + Living on the crescent */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Moving an apartment on the trunk
                </h2>
              </div>
              <p>
                Trunk buildings, such as the Shoreline Apartments, put many
                homes behind a few lifts. For apartment movers in Palm Jumeirah,
                your moving slot is really a lift slot.
              </p>
              <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
                <li>
                  Ask building security how to book the service lift, and for
                  how long.
                </li>
                <li>
                  Ask where a 3-ton truck may load, and check the height limit
                  if loading is in a basement.
                </li>
                <li>Measure your longest sofa section and the lift door.</li>
                <li>
                  Give us the walking distance from the loading point to the
                  lift. It affects how long the move takes.
                </li>
              </ol>
              <p>
                If the loading area cannot take a 3-ton truck, we arrange a
                smaller vehicle. Our{" "}
                <Link href="/apartment-movers-in-dubai">
                  apartment moving service
                </Link>{" "}
                page explains prices by bedroom, from AED 683 for a studio.
                Prices include 5% VAT.
              </p>
              <p className="font-semibold text-[#191919]">
                Tell us your building or frond on 054 707 0472, and we will
                explain what your move needs and what it costs.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={serviceLiftImg}
                alt="A mover steers a trolley of labelled boxes into a padded service lift in a Palm Jumeirah apartment building"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 max-w-4xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Living on the crescent
              </h2>
            </div>
            <p>
              The crescent is reached through the tunnel at the end of the
              trunk, and many of its homes are inside hotel-run or branded
              buildings. Ask the residence manager about the service entrance,
              delivery times and any limits on noise. These buildings may have
              rules on top of the community permit.
            </p>
          </div>
        </div>
      </section>

      {/* Large and high-value furniture (with furniture-wrapping-sofa-blanket.webp) + Boxes & Handover */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <ContentImage
                src={sofaWrapImg}
                alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Large and high-value furniture
                </h2>
              </div>
              <p>
                Sea-view rooms tend to be furnished with big glass tables, long
                sofas and large artwork. We wrap upholstery in clean film over a
                blanket, guard glass corners, and carry artwork upright. If you
                are comparing luxury movers in Palm Jumeirah, ask each one how
                they pack these pieces. Piano movers in Palm Jumeirah need their
                own equipment and enough lift time, so please read our{" "}
                <Link href="/piano-movers-in-dubai">piano movers</Link> page.
                Take photographs of valuable pieces before we wrap them, and
                tell us about anything that needs a crate at least a few days
                ahead.
              </p>
              <p>
                Sea air also leaves its mark. Check metal legs, hinges and bed
                bolts for rust before the day. A bolt that has seized will need
                to be cut, and it is better to have the replacement ready.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Boxes, rubbish and damage
                </h2>
              </div>
              <p>
                The community rules make the resident responsible for moving
                waste and for damage to shared areas, even when a moving company
                does the work. So we suggest two things:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Agree with us in advance that we take away the used boxes and
                  wrapping. Do not leave them beside community bins.
                </li>
                <li>
                  Take photos of the lift, the lobby or the gate area before and
                  after the move.
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  If your handover date moves
                </h2>
              </div>
              <p>
                Many people arrive on the Palm after a purchase or a renovation,
                and the finish date can change. We can hold your belongings in a
                partner facility and deliver them once your move-in permit is
                approved. See{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                for how to prepare.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby areas we cover */}
      <section className="py-10 md:py-12 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Nearby areas we cover
          </h2>
          <p>
            Moving to or from the mainland side? We also cover{" "}
            <Link href="/movers-and-packers-in-jlt">JLT</Link>,{" "}
            <Link href="/movers-and-packers-in-al-barsha">Al Barsha</Link>,{" "}
            <Link href="/movers-and-packers-in-the-greens">The Greens</Link> and{" "}
            <Link href="/movers-and-packers-in-al-sufouh">Al Sufouh</Link>.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can I move into Palm Jumeirah in the evening?"
              defaultOpen
            >
              <p>
                Usually not. Nakheel&apos;s published moving hours end at 5pm.
                Start early, because the crew also needs time to unload and
                clear the packaging inside those hours.
              </p>
            </FaqItem>
            <FaqItem question="How much does it cost to move on the Palm?">
              <p>
                Apartments start from AED 683 for a studio and AED 998 for one
                bedroom. Villas start from AED 2,468 for three bedrooms. Long
                carries, large glass pieces and a second truckload add to that,
                so ask for a free site visit.
              </p>
            </FaqItem>
            <FaqItem question="What can the movers not carry?">
              <p>
                Gas cylinders, fuel, pool chemicals, fireworks and anything
                illegal. Pool chemicals are the ones frond residents forget, so
                arrange those with your pool company.
              </p>
            </FaqItem>
            <FaqItem question="Who applies for the permit, me or the movers?">
              <p>
                You apply for the move-in or move-out permit as the owner or
                tenant. The moving company&apos;s daily pass is a separate
                request, and it needs a no-objection letter from you or your
                landlord.
              </p>
            </FaqItem>
            <FaqItem question="Do I need two permits to move from one Palm building to another?">
              <p>
                You may. You are leaving one home and entering another, and
                Nakheel handles those as separate permits. Apply for both
                together and ask for matching dates.
              </p>
            </FaqItem>
            <FaqItem question="What should I do before moving out?">
              <p>
                Give at least three working days&apos; notice, pay your
                community and utility bills, and cancel access cards, storage
                lockers and similar services. Nakheel requires a clearance
                certificate before you leave.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Palm Jumeirah"
        idPrefix="palm-quote"
        submitLabel="Send us your Palm address"
      >
        <p>
          Tell us your frond or building, your floor and your preferred date. We
          will confirm the truck size and the crew details your permit asks for.
          Call 054 707 0472 or{" "}
          <Link href="/contact-us">send us your Palm address</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
