import Link from "next/link";
import heroImg from "@/public/images/office-movers-dubai-workstation-packing.webp";
import serverRackImg from "@/public/images/office-server-rack-moving-trolley.webp";
import officeDesksImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { buildPageMetadata } from "@/lib/site";
import {
  OfficeIcon,
  ShieldIcon,
  BoxIcon,
  CalendarIcon,
  TagIcon,
  CompassIcon,
  ClipboardIcon,
} from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Office Movers in Dubai | Evening, Night & Weekend Moves",
  description:
    "Office movers in Dubai for desks, files, servers and meeting rooms. Plan a move outside working hours, keep staff productive and book a free site visit.",
  canonical: "https://newdoormoversandpackers.com/office-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/office-movers-dubai-workstation-packing.webp",
  ogImageAlt:
    "Two movers pack monitors into padded crates beside numbered desks in a Dubai office at dusk",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/office-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/office-movers-in-dubai",
      name: "Office Movers in Dubai | Evening, Night & Weekend Moves",
      description:
        "Office movers in Dubai for desks, files, servers and meeting rooms. Plan a move outside working hours, keep staff productive and book a free site visit.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/office-movers-dubai-workstation-packing.webp",
        caption:
          "Two movers pack monitors into padded crates beside numbered desks in a Dubai office at dusk",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/office-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/office-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/office-movers-in-dubai#service",
      name: "Office Movers in Dubai",
      serviceType: "Office Moving",
      url: "https://newdoormoversandpackers.com/office-movers-in-dubai",
      description:
        "Office movers in Dubai for desks, files, servers and meeting rooms. Plan a move outside working hours, keep staff productive and book a free site visit.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/office-movers-dubai-workstation-packing.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/office-movers-in-dubai#breadcrumb",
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
          name: "Office Movers in Dubai",
          item: "https://newdoormoversandpackers.com/office-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/office-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/office-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I choose an office moving company?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ask for a site survey, a written plan and the name of the person in charge on the night. Check the licence and insurance, and ask how they number desks and cables.",
          },
        },
        {
          "@type": "Question",
          name: "Will you bring the packing materials?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We supply boxes, tape, labels, film and blankets. We can deliver boxes early so your staff can pack their own desks.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move special equipment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We move normal office machines, screens and server cabinets. For medical, laboratory or industrial equipment, send us the model and the maker's moving instructions first. We will tell you honestly if it needs another specialist.",
          },
        },
        {
          "@type": "Question",
          name: "What if something is damaged?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Report it to the crew leader on the day and send photos. We compare it with the condition list from the survey and handle it under our cover. Ask about the terms before you book.",
          },
        },
        {
          "@type": "Question",
          name: "Do we need to label everything?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, and it is the best use of an hour you will find. A number on each item means nobody has to ask where it goes.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move an office in one night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A small office, yes, if the packing is complete before we start. For more than about twenty desks, plan a weekend or move in stages.",
          },
        },
        {
          "@type": "Question",
          name: "What should we do to prepare for an office move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choose a coordinator, clear old files, order the new internet line and number the desks. Then ask both buildings for their moving rules in writing. If those five things are done two weeks before the date, the rest is mostly lifting.",
          },
        },
        {
          "@type": "Question",
          name: "Can you store furniture we do not need yet?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Spare desks, chairs and archive boxes can go to our storage partner until the new office is ready for them. Give each item a number, so you can ask for part of the load later.",
          },
        },
        {
          "@type": "Question",
          name: "How early should we book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Four weeks is comfortable for most offices. A small office can be arranged faster if both buildings give approval quickly.",
          },
        },
      ],
    },
  ],
};

export default function OfficeMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Office Movers in Dubai"
        h1="Office Movers in Dubai Who Work Around Your Business Hours"
        image={heroImg}
        imageAlt="Two movers pack monitors into padded crates beside numbered desks in a Dubai office at dusk"
      >
        <p>
          An office move is judged by one thing: how soon people can work again.
          NewDoor&apos;s office movers in Dubai plan backwards from the hour
          your team needs its desks, screens and internet. The packing, the lift
          booking and the crew all follow from that hour.
        </p>
        <p className="font-semibold text-[#191919]">
          We can work in the evening, overnight or at the weekend when both
          buildings allow it. Call 054 707 0472 to book a free site visit.
        </p>
      </PageHero>

      {/* Intro continuation & Which businesses use this service */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-7">
            <p className="text-[#191919] leading-relaxed">
              Good office moving services do not begin with boxes. They begin
              with a list: what is moving, what is staying, what is being thrown
              away, and who decides. Once that list exists, the lifting is the
              simple part.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Which businesses use this service
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Small offices with five to twenty desks</li>
              <li>Larger companies moving floor by floor</li>
              <li>Clinics, salons and training centres</li>
              <li>Shops and showrooms with shelving and stock</li>
              <li>Home offices that have outgrown the spare room</li>
              <li>Companies closing one branch and joining another</li>
            </ul>
            <p>
              Each has a different risk. For a clinic it is the equipment. For a
              shop it is the stock count. For a law firm it is the files. Tell
              us what you cannot afford to lose for a day, and we will build the
              plan around it.
            </p>
          </div>
        </div>
      </section>

      {/* Our office relocation services */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Our office relocation services
            </h2>
            <p>You can book the full service or choose from the list.</p>
          </div>
          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Service
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What it covers
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Site survey
                </td>
                <td className="px-4 py-3.5">
                  A walk through both offices, with measurements and photos
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Move plan
                </td>
                <td className="px-4 py-3.5">
                  Order of departments, crew, vehicles and lift slots
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Packing
                </td>
                <td className="px-4 py-3.5">
                  Files, stationery, kitchen items, decorations and personal
                  crates
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Office furniture
                </td>
                <td className="px-4 py-3.5">
                  Dismantling and rebuilding of desks, cabinets and meeting
                  tables
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Equipment
                </td>
                <td className="px-4 py-3.5">
                  Computers, printers, screens and other office machines,
                  wrapped and labelled
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Transport
                </td>
                <td className="px-4 py-3.5">
                  Our own trucks, with partner vehicles for larger moves
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Placing
                </td>
                <td className="px-4 py-3.5">
                  Every item delivered to a numbered position on your floor plan
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Storage
                </td>
                <td className="px-4 py-3.5">
                  Spare furniture and archives kept at a partner facility
                </td>
              </tr>
            </tbody>
          </DataTable>
          <p className="max-w-3xl">
            We do not provide cleaning, painting or glass partition work. If
            your lease requires those before handover, book them separately and
            leave a free day for them after the move.
          </p>
        </div>
      </section>

      {/* How an office move works, step by step — Dark band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
            How an office move works, step by step
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                1. Survey both offices
              </h3>
              <p>
                We count desks, cabinets and machines. We check lifts,
                corridors, door widths and loading areas. A new office with a
                smaller lift than the old one changes the whole plan, so we look
                at both.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                2. Name one person in charge
              </h3>
              <p>
                You choose one coordinator from your side, and we choose one
                from ours. Every question goes through these two people. Moves
                become confused when six managers give instructions at once.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                3. Draw the new layout
              </h3>
              <p>
                Give every desk a number on the new floor plan. The same number
                goes on the desk, chair, screen, computer and crate. The crew
                does not need to know anyone&apos;s name to put things in the
                right place.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                4. Get building approval
              </h3>
              <p>
                Commercial towers usually ask for a permit or a no-objection
                letter, along with vehicle and crew details. Many allow moves
                only outside office hours. Ask both buildings at least a week or
                two before the date.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                5. Pack in waves
              </h3>
              <p>
                Archives and storerooms go first, meeting rooms second,
                workstations last. Staff pack their own drawers into one crate
                each. It protects privacy and saves time.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">6. Move</h3>
              <p>
                Furniture and crates leave in the order they are needed. IT
                equipment travels on its own, or last on and first off.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                7. Set up and check
              </h3>
              <p>
                We rebuild desks, place crates and walk the floor with your
                coordinator. Your IT team or supplier connects the systems.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
              <h3 className="text-lg font-semibold text-white">
                8. Close the old office
              </h3>
              <p>
                When the last crate has left, walk through the empty office with
                the landlord&apos;s checklist. Look for wall screens, access
                cards, spare keys and anything left in ceiling storage. Take
                dated photos of every room. They can help when the deposit is
                discussed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Moving IT equipment, Files & What we move */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <OfficeIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Moving IT equipment and servers
                </h2>
              </div>
              <p>
                Most lost time after an office move comes from cables, not
                furniture. A few rules prevent it.
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Back up first.</strong>{" "}
                  Finish and test the backup before anything is unplugged.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Photograph every connection.
                  </strong>{" "}
                  One picture of the back of each machine is worth an hour of
                  guessing.
                </li>
                <li>
                  <strong className="text-[#191919]">One bag per desk.</strong>{" "}
                  Keyboard, mouse, cables and adapter stay together with the
                  desk number on the bag.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Let your IT provider shut down servers.
                  </strong>{" "}
                  We pack and move the cabinet, but the shutdown and restart
                  belong to the people who manage it.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Order the internet early.
                  </strong>{" "}
                  Installation at the new address can take longer than the move
                  itself.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Keep equipment out of the heat.
                  </strong>{" "}
                  We load screens and servers last, so they spend the shortest
                  time in the truck.
                </li>
              </ul>
              <p>
                Printers and copiers need care too. Remove the toner and lock
                the moving parts if the maker recommends it. Leased machines may
                only be moved by the leasing company, so check your contract.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={serverRackImg}
                alt="A mover steadies a wrapped server cabinet on a low trolley in an office corridor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          {/* Files and confidential documents */}
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-3 max-w-4xl nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Files and confidential documents
              </h2>
            </div>
            <p>
              Paper is heavy and private. Use small boxes for files, seal them
              with your own tape, and write only a code on the outside. Keep the
              list of codes with your coordinator, not on the box.
            </p>
            <p>
              For the most sensitive records, ask one employee to travel behind
              the truck and receive the boxes. If your office has a steel safe,
              empty it first and book our{" "}
              <Link href="/safe-movers-in-dubai">safe and locker movers</Link>,
              because the weight needs different equipment.
            </p>
          </div>

          {/* What we move */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-4 border-t border-[#DFE1E4]">
            <div className="lg:col-span-5">
              <ContentImage
                src={officeDesksImg}
                alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BoxIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What we move
                </h2>
              </div>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Desks, workstations, partitions that are free-standing, and
                  pedestals
                </li>
                <li>Boardroom tables, including glass and stone tops</li>
                <li>Filing cabinets and shelving</li>
                <li>Reception counters that can be dismantled</li>
                <li>Computers, screens, printers and projectors</li>
                <li>Pantry fridges, coffee machines and water coolers</li>
                <li>Plants, artwork and display units</li>
                <li>Shop shelving and boxed stock</li>
              </ul>
              <p>
                Filing cabinets must be emptied. A full cabinet can tip on a
                trolley and bend its own rails. If you only want a few desks
                moved, our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                can do that without a full office plan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Keep your staff informed & Reduce lost working time */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Keep your staff informed
            </h2>
            <p>
              People worry less when they know what will happen to their desk.
              Send one short message with four facts: the date, what each person
              must pack, where to leave the crate, and what time they should
              arrive at the new office.
            </p>
            <p>It also helps to give simple rules:</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Take personal and valuable items home.</li>
              <li>
                Empty every drawer, even if the desk is moving with you.
              </li>
              <li>Shut down your computer and unplug your own chargers.</li>
              <li>
                Put your desk number on the crate, the chair and the screen.
              </li>
              <li>Do not leave plants, food or open drinks on the desk.</li>
            </ul>
            <p>
              On the first morning, place the floor plan at the entrance and ask
              one person to help colleagues find their seats. Keep a small box
              of extension leads, tape, pens and tools at reception. Someone
              always needs them.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Reduce lost working time
              </h2>
            </div>
            <p>
              There are three common ways to schedule a move. The right one
              depends on your team, not on us.
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Schedule
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Best for
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Watch out for
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    One night or one weekend
                  </td>
                  <td className="px-4 py-3.5">Small and medium offices</td>
                  <td className="px-4 py-3.5">
                    Everything must be packed on time
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Department by department
                  </td>
                  <td className="px-4 py-3.5">
                    Large offices and call centres
                  </td>
                  <td className="px-4 py-3.5">
                    Two sites need internet at the same time
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Two stages, storage between
                  </td>
                  <td className="px-4 py-3.5">Offices waiting for fit-out</td>
                  <td className="px-4 py-3.5">
                    You need to choose what is stored
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              If the fit-out runs late, part of the furniture can wait at a
              partner facility with CCTV, climate control and fire protection.
              Our <Link href="/furniture-storage-in-dubai">storage page</Link>{" "}
              lists what to prepare.
            </p>
            <p>
              Trucks are also restricted on some main roads. Sheikh Zayed Road,
              for example, has been closed to lorries during the day since
              October 2026. An overnight office move often avoids that problem
              completely.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing, Areas, Why choose NewDoor & Checklist */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How much does an office move cost in Dubai?
                </h2>
              </div>
              <p>
                We quote office moves after a survey, because two offices with
                ten desks can be very different jobs. The price depends on:
              </p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>The number of workstations and how they are built</li>
                <li>The volume of files, stock and archives</li>
                <li>IT and special equipment</li>
                <li>Lift access and the walking distance to the truck</li>
                <li>Night or weekend work</li>
                <li>The number of trips and vehicles</li>
                <li>Packing done by us or by your staff</li>
              </ul>
              <p>
                Ask for a written quote with each part listed. We accept cash
                and company bank cheques. To keep the cost down, clear out old
                files and broken chairs before the survey. You would be
                surprised how much of an office is waiting to be thrown away.
              </p>
              <p>
                For small offices, a video call can sometimes replace the visit.
                Show us each room, the lift, the entrance and the parking area.
              </p>
              <p className="font-semibold text-[#191919]">
                To book a survey or a video call for your office, ring 054 707
                0472.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CompassIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Where we move offices
                </h2>
              </div>
              <p>
                We cover the whole city.{" "}
                <Link href="/movers-and-packers-in-business-bay">
                  Business Bay
                </Link>{" "}
                and <Link href="/movers-and-packers-in-jlt">JLT</Link> have
                their own guides, because offices and homes share the same
                streets there, and sometimes the same towers. We also move
                offices in{" "}
                <Link href="/movers-and-packers-in-dubai-silicon-oasis">
                  Dubai Silicon Oasis
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-dubai-production-city">
                  Dubai Production City
                </Link>{" "}
                (IMPZ),{" "}
                <Link href="/movers-and-packers-in-dubai-sports-city">
                  Dubai Sports City
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-motor-city">Motor City</Link>
                . If your office is in a free zone, ask the authority which
                papers it needs before you fix the date.
              </p>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-5 space-y-2">
                <h3 className="text-lg font-bold text-[#191919]">
                  Office movers in Abu Dhabi
                </h3>
                <p>
                  We move offices between Dubai and Abu Dhabi, and within the
                  emirate by arrangement. The drive makes timing important. We
                  normally pack on day one, load late, and deliver early the
                  next morning, so the new building has the full day for
                  unloading.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-5 space-y-2">
                <h3 className="text-lg font-bold text-[#191919]">
                  Office movers in Sharjah
                </h3>
                <p>
                  For companies moving to or from Sharjah, we plan around the
                  heavy commuter traffic between the two cities. An early start
                  or a late evening run is usually quicker. Our{" "}
                  <Link href="/movers-and-packers-in-sharjah">
                    Sharjah movers
                  </Link>{" "}
                  page covers homes and offices there.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-8 border-t border-[#DFE1E4]">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Why companies choose NewDoor
                </h2>
              </div>
              <p>
                We are a small, direct team. What you agree at the survey goes
                to the crew leader in writing, so you do not have to explain
                your office twice.
              </p>
              <p>
                NewDoor has been moving homes and offices since 2012. We have
                more than ten workers, over five trucks including 3-ton
                vehicles, and partner companies for extra capacity. The company
                holds a trade licence and insurance. If your building asks for
                company documents before a move, tell us early so that we can
                prepare them.
              </p>
              <p>
                Choosing office movers and packers in Dubai should not come down
                to price alone. A cheap move that costs your team a working day
                is not cheap. Ask each company how it will handle your cables,
                your files and your lift slot, then compare the answers side by
                side.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#191919] text-[#D0D3D6] p-6 sm:p-8 border-t-4 border-[#FFAD2B] space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Office moving checklist
                </h2>
              </div>
              <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-white">Six weeks before:</strong> read
                  both leases, choose the date, order internet for the new
                  office.
                </li>
                <li>
                  <strong className="text-white">Four weeks before:</strong>{" "}
                  book the movers, ask both buildings for permits, start
                  clearing files.
                </li>
                <li>
                  <strong className="text-white">Two weeks before:</strong>{" "}
                  share the floor plan, order labels, tell clients and
                  suppliers.
                </li>
                <li>
                  <strong className="text-white">One week before:</strong> pack
                  archives and meeting rooms, confirm lift slots.
                </li>
                <li>
                  <strong className="text-white">The day before:</strong> back
                  up data, pack personal crates, label every machine.
                </li>
                <li>
                  <strong className="text-white">After the move:</strong> test
                  phones, internet and printers before the team arrives. Update
                  your address online.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about office moving
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="How do I choose an office moving company?"
              defaultOpen
            >
              <p>
                Ask for a site survey, a written plan and the name of the person
                in charge on the night. Check the licence and insurance, and ask
                how they number desks and cables.
              </p>
            </FaqItem>
            <FaqItem question="Will you bring the packing materials?">
              <p>
                Yes. We supply boxes, tape, labels, film and blankets. We can
                deliver boxes early so your staff can pack their own desks.
              </p>
            </FaqItem>
            <FaqItem question="Can you move special equipment?">
              <p>
                We move normal office machines, screens and server cabinets. For
                medical, laboratory or industrial equipment, send us the model
                and the maker&apos;s moving instructions first. We will tell you
                honestly if it needs another specialist.
              </p>
            </FaqItem>
            <FaqItem question="What if something is damaged?">
              <p>
                Report it to the crew leader on the day and send photos. We
                compare it with the condition list from the survey and handle it
                under our cover. Ask about the terms before you book.
              </p>
            </FaqItem>
            <FaqItem question="Do we need to label everything?">
              <p>
                Yes, and it is the best use of an hour you will find. A number
                on each item means nobody has to ask where it goes.
              </p>
            </FaqItem>
            <FaqItem question="Can you move an office in one night?">
              <p>
                A small office, yes, if the packing is complete before we start.
                For more than about twenty desks, plan a weekend or move in
                stages.
              </p>
            </FaqItem>
            <FaqItem question="What should we do to prepare for an office move?">
              <p>
                Choose a coordinator, clear old files, order the new internet
                line and number the desks. Then ask both buildings for their
                moving rules in writing. If those five things are done two weeks
                before the date, the rest is mostly lifting.
              </p>
            </FaqItem>
            <FaqItem question="Can you store furniture we do not need yet?">
              <p>
                Yes. Spare desks, chairs and archive boxes can go to our storage
                partner until the new office is ready for them. Give each item a
                number, so you can ask for part of the load later.
              </p>
            </FaqItem>
            <FaqItem question="How early should we book?">
              <p>
                Four weeks is comfortable for most offices. A small office can
                be arranged faster if both buildings give approval quickly.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Plan your move with office movers in Dubai"
        idPrefix="office-quote"
        submitLabel="Book an office survey"
      >
        <p>
          Tell us how many desks you have, where you are moving and the hour you
          need to be open again. Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">book an office survey</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
