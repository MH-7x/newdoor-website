import Link from "next/link";
import heroImg from "@/public/images/burj-khalifa-downtown-movers-apartment.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import crateImg from "@/public/images/high-rise-glass-table-crate-packing.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ApartmentIcon,
  BoxIcon,
  CalendarIcon,
  ClipboardIcon,
  OfficeIcon,
  PianoIcon,
  ShieldIcon,
  TagIcon,
  TruckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Burj Khalifa | High-Rise Moves",
  description:
    "Movers and packers in Burj Khalifa and Downtown Dubai. Plan tower access, lift time and delicate packing for a high floor, and request a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa",
  ogImage:
    "https://newdoormoversandpackers.com/images/burj-khalifa-downtown-movers-apartment.webp",
  ogImageAlt:
    "Movers wrap a glass table in a high-floor apartment with Downtown Dubai towers beyond the window",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa",
      name: "Movers and Packers in Burj Khalifa | High-Rise Moves",
      description:
        "Movers and packers in Burj Khalifa and Downtown Dubai. Plan tower access, lift time and delicate packing for a high floor, and request a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/burj-khalifa-downtown-movers-apartment.webp",
        caption:
          "Movers wrap a glass table in a high-floor apartment with Downtown Dubai towers beyond the window",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#service",
      name: "Movers and Packers in Burj Khalifa",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa",
      description:
        "Movers and packers in Burj Khalifa and Downtown Dubai. Plan tower access, lift time and delicate packing for a high floor, and request a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Burj Khalifa, Downtown Dubai",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/burj-khalifa-downtown-movers-apartment.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#breadcrumb",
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
          name: "Movers and Packers in Burj Khalifa",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-burj-khalifa#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you move items that need special equipment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Pianos and safes have their own teams, boards, trolleys and lifting tools. We confirm the method after seeing the piece and the lift.",
          },
        },
        {
          "@type": "Question",
          name: "Who disconnects my appliances?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You or a qualified technician should disconnect plumbed, wired and gas appliances. We handle normal plugs, AC units agreed in the quote, and TV brackets.",
          },
        },
        {
          "@type": "Question",
          name: "Do you make crates for artwork?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Custom crating can be arranged for pieces that need it. Send the measurements early, because they are made to size.",
          },
        },
        {
          "@type": "Question",
          name: "What is the maximum weight you can move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "There is no single figure. It depends on the lift, the floor, the shape of the item and the equipment. Give us the weight and we will check it with the building.",
          },
        },
        {
          "@type": "Question",
          name: "How early should I plan a move in Downtown?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Two to three weeks is a sensible minimum. Avoid the end of December, when Downtown prepares for New Year's Eve and access changes.",
          },
        },
        {
          "@type": "Question",
          name: "Do you cover other towers nearby?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, across Downtown Dubai and in Business Bay.",
          },
        },
      ],
    },
  ],
};

export default function BurjKhalifaMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Burj Khalifa"
        h1="Movers and Packers in Burj Khalifa and Downtown Dubai"
        image={heroImg}
        imageAlt="Movers wrap a glass table in a high-floor apartment with Downtown Dubai towers beyond the window"
      >
        <p>
          A move in the world&apos;s tallest tower is a lift problem before it
          is a lifting problem. The furniture may travel hundreds of metres
          straight up or down, through a building that has residents, offices, a
          hotel and thousands of visitors. NewDoor&apos;s movers and packers in
          Burj Khalifa prepare for that journey well before the truck arrives.
        </p>
        <p className="font-semibold text-white">
          Call 054 707 0472, day or night, to talk through your floor and your
          date.
        </p>
      </PageHero>

      {/* Start with the building + Truck access */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border-t-4 border-t-[#FFAD2B] border-x border-b border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Start with the building, not the boxes
              </h2>
            </div>
            <p>
              The tower sets the terms. Before you agree a date with anyone, ask
              the residential management team these questions:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Which documents do you need from me, and which from the moving
                company?
              </li>
              <li>Which days and hours can furniture be moved?</li>
              <li>
                Which lift may we use, how large is it, and how long is the
                slot?
              </li>
              <li>Does my floor need a change of lift on the way?</li>
              <li>
                Where does the truck stop, and what is the height limit?
              </li>
              <li>
                Is there a deposit, and who checks the corridors before and
                after?
              </li>
              <li>
                Are there days when moves are stopped, such as New Year&apos;s
                Eve or major events?
              </li>
            </ol>
            <p>
              Burj Khalifa and much of Downtown were developed by Emaar.
              Emaar&apos;s community management uses an online Move In Permit
              for its communities, normally issued within one business day if
              the unit has no unpaid service fees. A tower may have its own
              steps in addition, so treat the permit as the first form and not
              the only one.
            </p>
            <p>
              Send us the answers and we will prepare the vehicle details, the
              crew names and our company papers.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Truck access in Downtown Dubai
              </h2>
            </div>
            <p>
              Downtown streets are busy with visitors, taxis and events. Roads
              around the fountain and the boulevard can close at short notice.
              In addition, Sheikh Zayed Road is closed to lorries from 6am to
              10pm.
            </p>
            <p>
              So we work out three things together: the route, the arrival time
              and a back-up time. Night moves can make sense here when the
              building accepts them, since the roads are open to trucks later
              and the lifts are quieter.
            </p>
            <p>
              If a 3-ton truck is too tall for the loading area, we arrange a
              smaller vehicle from a partner company and plan more than one
              trip.
            </p>
          </div>
        </div>
      </section>

      {/* Making the most of a lift slot (Dark Band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Making the most of a lift slot
              </h2>
            </div>
            <p>
              In a very tall tower, one round trip takes time, and the lift may
              be shared. The number of trips decides the length of your move.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <strong className="text-white">Dismantle before the slot.</strong>{" "}
              Beds, tables and wardrobes are already flat when the lift arrives.
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <strong className="text-white">Group the loads.</strong> Each
              trolley is loaded for one lift ride, with its number on it.
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <strong className="text-white">Split the team.</strong> One group
              sends from above, and another receives below. Nobody waits.
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <strong className="text-white">Save space.</strong> Boxes of the
              same size stack well. Odd bags waste half the lift.
            </li>
            <li className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6 md:col-span-2">
              <strong className="text-white">Protect the walls.</strong> We pad
              our loads as well as the lift, because damage in a tower like this
              is costly.
            </li>
          </ul>

          <p className="max-w-3xl text-white">
            A one-bedroom apartment with everything packed might fit into a
            single slot. A large family apartment will probably need more than
            one.
          </p>
        </div>
      </section>

      {/* Packing for a long lift ride + Custom crates */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BoxIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Packing for a long lift ride and a high floor
                </h2>
              </div>
              <p>
                High floors have large windows, strong sun and dry, cooled air.
                Furniture that has spent years beside the glass can be more
                brittle than it looks. We check veneer, leather and curtains
                before we handle them.
              </p>
              <p>Our packing for these apartments includes:</p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Double-wall boxes for kitchen and decorative items</li>
                <li>
                  Soft wrap under the film for lacquered and high-gloss
                  furniture
                </li>
                <li>Corner guards for stone, mirrors and frames</li>
                <li>Covered hangers for clothes</li>
                <li>Floor protection from your door to the lift</li>
              </ul>
              <p>
                Balconies and terraces need attention as well. Bring everything
                inside the day before. Wind at this height can lift a cushion or
                a sheet of plastic in a second.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={packingImg}
                alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="pt-10 border-t border-[#DFE1E4] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <ContentImage
                src={crateImg}
                alt="A mover lowers a padded glass tabletop into a slim wooden crate on a protected apartment floor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-2xl font-semibold text-[#191919]">
                Custom crates for delicate pieces
              </h3>
              <p>
                Some items are safer in a wooden crate than in wrapping: large
                glass tops, sculptures, chandeliers and big framed works. A
                crate needs exact measurements and a few days to make. It also
                has to fit in the lift, so we measure that first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Relocation services + Electronics & Pianos */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 lg:p-10 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Relocation services in Burj Khalifa and nearby towers
              </h2>
            </div>
            <p>
              <strong className="text-[#191919]">Full-service move.</strong> We
              pack, dismantle, move, rebuild and unpack. It suits owners who
              travel often or have little time.
            </p>
            <p>
              <strong className="text-[#191919]">Part move.</strong> You keep
              some of the furniture in the apartment and send the rest to
              another home or a tenant.
            </p>
            <p>
              <strong className="text-[#191919]">
                Furnished rental changeover.
              </strong>{" "}
              Landlords sometimes need one set of furniture out and another in
              on the same day. Two lift slots and a clear list are essential.
            </p>
            <p>
              <strong className="text-[#191919]">Office move.</strong> Corporate
              suites and Downtown offices can use our{" "}
              <Link href="/office-movers-in-dubai">office movers</Link> for
              desks, files and IT equipment.
            </p>
            <p>
              <strong className="text-[#191919]">Storage.</strong> If the next
              home is not ready, furniture can wait in climate-controlled space
              with our partner. See{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Electronics, appliances and smart homes
              </h2>
              <p>
                Modern apartments have many connected devices. Before we unplug
                anything:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Take photos of the back of the TV, the sound system and the
                  router.
                </li>
                <li>
                  Write down the names and passwords of your smart home system,
                  and keep them private.
                </li>
                <li>
                  Ask a technician to disconnect built-in ovens, wine coolers
                  and plumbed machines.
                </li>
                <li>Empty and dry the fridge the day before.</li>
                <li>Check which appliances belong to the owner.</li>
              </ul>
              <p>
                We pack screens upright in padding. At the new home we can mount
                TVs and place appliances. Connections to gas, plumbing and fixed
                wiring should be done by a qualified person.
              </p>
            </div>

            <div className="bg-white border-t-4 border-t-[#191919] border-x border-b border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <PianoIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Pianos, safes and very heavy items
                </h2>
              </div>
              <p>
                There is always a limit to what a lift may carry. The weight of
                the people and the trolley counts too. Tell us about any piece
                that weighs more than about 100 kilograms.
              </p>
              <p>
                A grand piano is moved on its side, without legs, by our{" "}
                <Link href="/piano-movers-in-dubai">piano movers</Link>. A steel
                safe goes to our{" "}
                <Link href="/safe-movers-in-dubai">safe movers</Link>, who check
                the weight against the lift. If a piece cannot go down safely,
                we tell you before the day, not in the lift lobby.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What it costs + Professional movers + Safe and secure move */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What it costs
                </h2>
              </div>
              <p>
                Our starting prices for Dubai apartments are AED 683 for a
                studio, AED 998 for one bedroom, AED 1,418 for two and AED 2,048
                for three. Prices include 5% VAT.
              </p>
              <p>
                In this tower, you should expect more than the starting price.
                The reasons are easy to see: lift time, the walk through a large
                building, protection for shared areas, and furniture that needs
                extra care. An affordable move is still possible if you prepare
                well.
              </p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Have every box closed before the slot begins.</li>
                <li>Reserve the longest lift time available.</li>
                <li>Decide what stays in the apartment.</li>
                <li>
                  Move small personal items yourself in the days before.
                </li>
              </ul>
              <p>
                For general price factors in towers, see{" "}
                <Link href="/apartment-movers-in-dubai">apartment movers</Link>.
              </p>
              <p className="font-semibold text-[#191919]">
                Send your floor number and a few photos to 054 707 0472 for a
                price that counts the lift time.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What to expect from professional movers
                </h2>
              </div>
              <p>
                Professional movers in Burj Khalifa should behave like guests in
                the building. They arrive with the right papers, use the right
                entrance, keep voices down and leave no tape or cardboard
                behind.
              </p>
              <p>
                They should also be honest. Nobody can promise that a move
                carries no risk at all. What a good company can do is reduce it
                with planning, protection and enough people, and then explain
                its insurance clearly.
              </p>
              <p>
                NewDoor works from Al Quoz, a short drive away. We have moved
                homes in Dubai since 2012, with our own trade licence,
                insurance, trucks and crew. Your quote is free and lists every
                job.
              </p>
            </div>
          </div>

          <div className="bg-[#191919] text-[#D0D3D6] p-6 sm:p-8 max-w-4xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                A safe and secure move: what you can do
              </h2>
            </div>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B]">
              <li>
                Carry jewellery, watches, cash, passports and laptops yourself.
              </li>
              <li>Give us a written list of high-value items.</li>
              <li>
                Photograph furniture, corridors and the lift before we start.
              </li>
              <li>Name one person who can approve changes.</li>
              <li>
                Keep building access cards until the last check is finished.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Burj Khalifa
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you move items that need special equipment?"
              defaultOpen
            >
              <p>
                Yes. Pianos and safes have their own teams, boards, trolleys and
                lifting tools. We confirm the method after seeing the piece and
                the lift.
              </p>
            </FaqItem>
            <FaqItem question="Who disconnects my appliances?">
              <p>
                You or a qualified technician should disconnect plumbed, wired
                and gas appliances. We handle normal plugs, AC units agreed in
                the quote, and TV brackets.
              </p>
            </FaqItem>
            <FaqItem question="Do you make crates for artwork?">
              <p>
                Custom crating can be arranged for pieces that need it. Send the
                measurements early, because they are made to size.
              </p>
            </FaqItem>
            <FaqItem question="What is the maximum weight you can move?">
              <p>
                There is no single figure. It depends on the lift, the floor,
                the shape of the item and the equipment. Give us the weight and
                we will check it with the building.
              </p>
            </FaqItem>
            <FaqItem question="How early should I plan a move in Downtown?">
              <p>
                Two to three weeks is a sensible minimum. Avoid the end of
                December, when Downtown prepares for New Year&apos;s Eve and
                access changes.
              </p>
            </FaqItem>
            <FaqItem question="Do you cover other towers nearby?">
              <p>
                Yes, across Downtown Dubai and in{" "}
                <Link href="/movers-and-packers-in-business-bay">
                  Business Bay
                </Link>
                .
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Talk to movers and packers in Burj Khalifa"
        idPrefix="burj-khalifa-quote"
        submitLabel="Request a Downtown moving quote"
      >
        <p>
          Send us your floor, the number of bedrooms, the building&apos;s rules
          and photos of large items. Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">request a Downtown moving quote</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
