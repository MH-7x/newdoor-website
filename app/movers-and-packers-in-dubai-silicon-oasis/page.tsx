import Link from "next/link";
import heroImg from "@/public/images/dubai-silicon-oasis-office-movers-screens.webp";
import officeImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import staircaseImg from "@/public/images/villa-staircase-furniture-carry.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  OfficeIcon,
  VillaIcon,
  ApartmentIcon,
  ClipboardIcon,
  MapPinIcon,
  TagIcon,
  BoxIcon,
  StorageIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Dubai Silicon Oasis | Homes, Offices",
  description:
    "Movers and packers in Dubai Silicon Oasis for free zone offices, Cedre and Semmer villas and flats. Get the right approvals and a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis",
  ogImage:
    "https://newdoormoversandpackers.com/images/dubai-silicon-oasis-office-movers-screens.webp",
  ogImageAlt:
    "Two movers place padded computer screens into numbered crates in a bright office in Dubai Silicon Oasis",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis",
      name: "Movers and Packers in Dubai Silicon Oasis | Homes, Offices",
      description:
        "Movers and packers in Dubai Silicon Oasis for free zone offices, Cedre and Semmer villas and flats. Get the right approvals and a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/dubai-silicon-oasis-office-movers-screens.webp",
        caption:
          "Two movers place padded computer screens into numbered crates in a bright office in Dubai Silicon Oasis",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#service",
      name: "Movers and Packers in Dubai Silicon Oasis",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis",
      description:
        "Movers and packers in Dubai Silicon Oasis for free zone offices, Cedre and Semmer villas and flats. Get the right approvals and a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Dubai Silicon Oasis",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/dubai-silicon-oasis-office-movers-screens.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#breadcrumb",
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
          name: "Movers and Packers in Dubai Silicon Oasis",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-silicon-oasis#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you get the free zone permit for us?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The tenant or company applies. We provide our documents and crew details for the application.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work at night for offices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if the building agrees. Security must have the approval before the truck arrives.",
          },
        },
        {
          "@type": "Question",
          name: "How long does an office with twenty desks take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often one evening for packing and one day for moving. Server rooms and archives can add time.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move laboratory equipment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Some of it. Tell us the weight, the size and any calibration needs. The supplier may have to prepare it first.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move students?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A few boxes and a bed are a normal job for us.",
          },
        },
        {
          "@type": "Question",
          name: "Is Academic City covered too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is nearby, and we can move flats and student rooms there.",
          },
        },
      ],
    },
  ],
};

export default function DubaiSiliconOasisMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Dubai Silicon Oasis"
        h1="Movers and Packers in Dubai Silicon Oasis for Offices, Villas and Flats"
        image={heroImg}
        imageAlt="Two movers place padded computer screens into numbered crates in a bright office in Dubai Silicon Oasis"
      >
        <p>
          Dubai Silicon Oasis, or DSO, is a free zone where people also live. On
          one road there is a technology company, on the next a row of family
          villas, and behind them apartment blocks full of students and young
          couples. NewDoor&apos;s movers and packers in Dubai Silicon Oasis
          treat these as three different services.
        </p>
        <p className="font-semibold text-white">
          Call 054 707 0472 and tell us which one is yours.
        </p>
      </PageHero>

      {/* Free zone office relocation in DSO */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 text-[#5F6367]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <OfficeIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Free zone office relocation in DSO
                </h2>
              </div>
              <p>
                Moving a company inside or into a free zone has two sides: the
                paperwork and the furniture. The paperwork should come first.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Before you book us, check these with your free zone account
                  manager:
                </strong>
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Does the new unit need to be added to your licence before you
                  use it?
                </li>
                <li>
                  Is there an approval for taking equipment out of the old unit?
                </li>
                <li>
                  What condition must the old unit be in when you return it?
                </li>
                <li>
                  Is there a form for contractors and movers who enter the
                  building?
                </li>
              </ul>
              <p>
                We are not a licensing agent and cannot do this part for you.
                What we can do is give the authority or the building our company
                papers, our vehicle details and the names of the crew.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={officeImg}
                alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose">
            <p>
              <strong className="text-[#191919]">
                Then we plan the move itself.
              </strong>{" "}
              Office movers in Dubai Silicon Oasis often work for software
              teams, laboratories and small technical companies. Screens, test
              devices and servers matter more than desks.
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Each employee gets a number. The chair, the screen, the crate
                and the new desk all carry it.
              </li>
              <li>Staff take laptops and personal drives home.</li>
              <li>
                Your IT person shuts down the servers. We move them upright in
                padded crates.
              </li>
              <li>
                Desks are taken apart after five o&apos;clock and rebuilt the
                same evening or the next morning.
              </li>
              <li>
                One person from each side walks through the empty office with a
                checklist.
              </li>
            </ol>
            <p>
              Free zone office relocation works well over a weekend, if the
              building provides access and air conditioning. Ask about both.
              More detail is on our{" "}
              <Link href="/office-movers-in-dubai">office movers</Link> page.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers in Dubai Silicon Oasis: Cedre and Semmer */}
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

          <div className="lg:col-span-7 space-y-4 text-[#5F6367] nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Dubai Silicon Oasis: Cedre and Semmer
              </h2>
            </div>
            <p>
              Cedre is a gated community of more than 1,200 homes, with three to
              five bedrooms and covered areas from about 4,000 to 7,280 square
              feet. Semmer has villas and family homes with gardens. Both have
              covered parking and visitors&apos; spaces on the street, but not
              many of them.
            </p>
            <p className="font-semibold text-[#191919]">
              Villa movers in Dubai Silicon Oasis need to know:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                the street and villa number, plus a pin, because the rows look
                alike
              </li>
              <li>
                if the truck may wait at the front or must leave after unloading
              </li>
              <li>
                what is in the maid&apos;s room, the garage and the garden
              </li>
              <li>how the main staircase turns</li>
            </ul>
            <p>
              A furnished four-bedroom villa can hold more than two hundred
              boxes and pieces. For that size we normally pack on the first day
              and move on the second. You can see how we price and plan it under{" "}
              <Link href="/villa-movers-in-dubai">villa moving</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Apartment movers + Getting permission */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in Silicon Oasis
              </h2>
            </div>
            <p>
              Apartments here go from studios to three bedrooms. Some blocks
              have been there for years, and others are new. That changes the
              lifts, the corridor width and the car park height.
            </p>
            <p>
              Apartment movers in Silicon Oasis should ask the building for a
              service lift, a fixed time and a place to unload. Public parking
              in the area is often paid, and a truck cannot simply take three
              resident spaces.
            </p>
            <p>
              Students and young professionals often move with little furniture:
              a bed, a desk, a bicycle and ten boxes. We can quote this as a
              small load, and it can sometimes be done on the day you call.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Getting permission as a resident
              </h2>
            </div>
            <p>
              We looked for a public rule book on residential moves in DSO and
              did not find one. Landlords here also differ, since many buildings
              have a single owner. The safe order is this:
            </p>
            <p>
              <strong className="text-[#191919]">First,</strong> ask your
              landlord or agent if a moving permit is needed and who issues it.
            </p>
            <p>
              <strong className="text-[#191919]">Second,</strong> ask building
              security about the hours, the lift and the papers for the truck.
            </p>
            <p>
              <strong className="text-[#191919]">Third,</strong> send us both
              answers, so that the vehicle and crew names match the form.
            </p>
            <p>
              Do this for the old address too. Some buildings will not let
              furniture out without a clearance letter showing that rent and
              utilities are settled.
            </p>
          </div>
        </div>
      </section>

      {/* Dark band: Access by road + Prices for DSO */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Access by road
              </h2>
            </div>
            <p>
              Dubai Silicon Oasis is at the meeting point of Sheikh Mohammed bin
              Zayed Road and the Dubai-Al Ain Road. That is convenient, and it
              is also busy when the schools and offices open. We like to arrive
              before seven or after nine.
            </p>
            <p>
              If you are coming from Sharjah, the direction of the morning
              traffic decides the timing. Read about truck hours and tenancy
              papers on our{" "}
              <Link href="/movers-and-packers-in-sharjah">Sharjah page</Link>.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Prices for DSO
              </h2>
            </div>
            <DataTable className="border-t-4 border-t-[#FFAD2B] text-[#5F6367]">
              <thead>
                <tr className="bg-[#232323] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Type
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    From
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
                    One-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 2,048</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 2,468</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Office
                  </td>
                  <td className="px-4 py-3.5">After a visit</td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. An office quote depends on the number of
              desks, the servers, the hours and the lift. Ask for a visit
              outside office hours if that disturbs your team less.
            </p>
            <p className="font-semibold text-white">
              To arrange a survey of your office or home, call 054 707 0472.
            </p>
          </div>
        </div>
      </section>

      {/* Packing tech + Storage + Who will do the work */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367]">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Packing for people who own a lot of technology
              </h2>
            </div>
            <p>
              In this part of the city, many homes look like small offices.
              These habits help:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Keep the original boxes for monitors and consoles, if you still
                have them.
              </li>
              <li>
                Put cables in clear bags with the name of the device.
              </li>
              <li>Remove ink cartridges from printers and tape the lid.</li>
              <li>
                Take 3D printers and drones apart as the manual describes.
              </li>
              <li>
                Carry batteries, power banks and hard drives in your own car.
              </li>
            </ul>
            <p>
              We bring anti-scratch wrap, blankets and strong boxes for the
              rest.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 text-[#5F6367] nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Help between two addresses
                </h2>
              </div>
              <p>
                If the new office is still being fitted out or the villa is
                being painted, furniture can wait at a partner facility with
                climate control. This is useful for electronics in summer, when
                a closed garage is far too hot. See the{" "}
                <Link href="/furniture-storage-in-dubai">storage page</Link>.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4 text-[#5F6367]">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Who will do the work?
                </h2>
              </div>
              <p>
                Our own crew. NewDoor has more than ten workers and has operated
                from Al Quoz since 2012, with a trade licence and insurance.
                When you compare movers in Dubai Silicon Oasis, ask each one how
                they would move a server or a glass whiteboard. The answer shows
                quickly who has thought about your office.
              </p>
              <p>
                The same moving company covers homes and businesses here. House
                movers and packers in Dubai Silicon Oasis take care of the
                family side, while our office team plans the desks. Furniture
                movers are also available for a single desk, bed or sofa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Dubai Silicon Oasis
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you get the free zone permit for us?"
              defaultOpen
            >
              <p>
                No. The tenant or company applies. We provide our documents and
                crew details for the application.
              </p>
            </FaqItem>
            <FaqItem question="Do you work at night for offices?">
              <p>
                Yes, if the building agrees. Security must have the approval
                before the truck arrives.
              </p>
            </FaqItem>
            <FaqItem question="How long does an office with twenty desks take?">
              <p>
                Often one evening for packing and one day for moving. Server
                rooms and archives can add time.
              </p>
            </FaqItem>
            <FaqItem question="Can you move laboratory equipment?">
              <p>
                Some of it. Tell us the weight, the size and any calibration
                needs. The supplier may have to prepare it first.
              </p>
            </FaqItem>
            <FaqItem question="Do you move students?">
              <p>Yes. A few boxes and a bed are a normal job for us.</p>
            </FaqItem>
            <FaqItem question="Is Academic City covered too?">
              <p>
                Yes. It is nearby, and we can move flats and student rooms
                there.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Areas next door */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 text-[#5F6367] nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Areas next door</h2>
          <p>
            We are also active in{" "}
            <Link href="/movers-and-packers-in-majan">Majan</Link>,{" "}
            <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link> and{" "}
            <Link href="/movers-and-packers-in-nad-al-hamar">Nad Al Hamar</Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Contact movers and packers in Dubai Silicon Oasis"
        idPrefix="dso-quote"
        submitLabel="Request a DSO visit"
      >
        <p>
          For homes, send us photos and the building name. For offices, send the
          number of staff and the target date. Call 054 707 0472 or{" "}
          <Link href="/contact-us">request a visit</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
