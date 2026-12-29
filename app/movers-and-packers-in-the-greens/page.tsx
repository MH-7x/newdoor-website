import Link from "next/link";
import heroImg from "@/public/images/the-greens-movers-courtyard-low-rise.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ApartmentIcon,
  BoxIcon,
  CalendarIcon,
  ClipboardIcon,
  CompassIcon,
  OfficeIcon,
  ShieldIcon,
  SofaIcon,
  StorageIcon,
  TagIcon,
  TruckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in The Greens | Low-Rise Flats",
  description:
    "Movers and packers in The Greens for studios to 4-bedroom flats. Plan the parking, the lift and the Emaar permit, and get a free quote for your move.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens",
  ogImage:
    "https://newdoormoversandpackers.com/images/the-greens-movers-courtyard-low-rise.webp",
  ogImageAlt:
    "Movers push a trolley of boxes through a leafy courtyard between low-rise apartment buildings in The Greens",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens",
      name: "Movers and Packers in The Greens | Low-Rise Flats",
      description:
        "Movers and packers in The Greens for studios to 4-bedroom flats. Plan the parking, the lift and the Emaar permit, and get a free quote for your move.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/the-greens-movers-courtyard-low-rise.webp",
        caption:
          "Movers push a trolley of boxes through a leafy courtyard between low-rise apartment buildings in The Greens",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#service",
      name: "Movers and Packers in The Greens",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens",
      description:
        "Movers and packers in The Greens for studios to 4-bedroom flats. Plan the parking, the lift and the Emaar permit, and get a free quote for your move.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "The Greens",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/the-greens-movers-courtyard-low-rise.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#breadcrumb",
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
          name: "Movers and Packers in The Greens",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-the-greens#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What training do your packers have?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A packer should know how to wrap each material, lift correctly and load a truck so that nothing moves. Ask our team leader to show you how a fragile box is packed, and judge it for yourself.",
          },
        },
        {
          "@type": "Question",
          name: "How can I follow the progress of the packing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Number the boxes with us and tick off the rooms. If you are at work, the team leader can send you photos on WhatsApp.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move me in the evening?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our crews can work late, but parking in The Greens is harder in the evening, and neighbours are at home. Ask the building about its hours before you choose.",
          },
        },
        {
          "@type": "Question",
          name: "Do movers in The Greens also do villas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We can plan a move where one end is a flat and the other is a villa. The villa movers page explains what changes.",
          },
        },
        {
          "@type": "Question",
          name: "How long does it take to empty a two-bedroom flat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "With packed boxes and a free lift, usually half a day. If we do the packing, plan a full day.",
          },
        },
      ],
    },
  ],
};

export default function TheGreensMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in The Greens"
        h1="Movers and Packers in The Greens for Low-Rise Apartments"
        image={heroImg}
        imageAlt="Movers push a trolley of boxes through a leafy courtyard between low-rise apartment buildings in The Greens"
      >
        <p>
          The Greens is made up of about forty low-rise buildings in ten groups,
          with courtyards and trees between them. It is one of the calmer places
          to live near Sheikh Zayed Road. For movers, the challenge is not
          height. It is the walk from the truck to the lift, and finding a place
          to park at all. NewDoor&apos;s movers and packers in The Greens plan
          those two things first.
        </p>
        <p className="font-semibold text-white">
          Send your building name and flat number to 054 707 0472 on WhatsApp
          for a free quote.
        </p>
      </PageHero>

      {/* The parking question + Permits */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The parking question
              </h2>
            </div>
            <p>
              Each flat normally has one allocated space, and street parking is
              hard to find in the evening. That affects your start time more
              than anything else.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">
                  Start in the morning.
                </strong>{" "}
                Residents leave for work, and spaces open up on the street.
              </li>
              <li>
                <strong className="text-[#191919]">Use your own car.</strong>{" "}
                Park it near the entrance the night before, and move it when the
                truck arrives.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Check the basement height.
                </strong>{" "}
                A 3-ton box truck will usually have to stay at street level.
              </li>
              <li>
                <strong className="text-[#191919]">Measure the walk.</strong> If
                the courtyard lies between the truck and your building, tell us.
                We bring larger trolleys and an extra person when the walk is
                long.
              </li>
              <li>
                <strong className="text-[#191919]">Ask about the paths.</strong>{" "}
                Some routes have steps, and trolleys need a ramp.
              </li>
            </ul>
            <p>
              The road outside matters as well. Sheikh Zayed Road is closed to
              lorries during the day, so we approach through the inner roads or
              agree a different hour.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border-t-4 border-t-[#191919] border-x border-b border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permits for The Greens
              </h2>
            </div>
            <p>
              The Greens is an Emaar development. Emaar&apos;s community
              management asks people to fill in an online Move In Permit before
              they move into its communities, and says it is issued within one
              working day when there are no unpaid service fees.
            </p>
            <p>
              If you rent, the owner&apos;s unpaid fees can become your problem,
              so ask about them before the week of the move. When you leave,
              request a move-out permit. The cards that open the gates and doors
              stop working after your move-out date, so finish everything before
              then.
            </p>
            <p>
              Your building team can tell you about lift bookings and the hours
              for noisy work.
            </p>
          </div>
        </div>
      </section>

      {/* The lift and corridors */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The lift and corridors
              </h2>
            </div>
            <p>
              Low-rise does not mean small furniture is safe. Lifts here are
              shared by the whole building, and corridors turn at right angles.
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Measure the lift door and the inside depth.</li>
              <li>
                Measure the widest piece you own, normally the sofa or the bed
                base.
              </li>
              <li>Look at the turn from the corridor into your front door.</li>
              <li>
                Tell us if you live in a duplex. The internal stairs need their
                own plan.
              </li>
              <li>
                Let us know which floor you are on. For the first or second
                floor, the stairs can be faster than waiting for the lift.
              </li>
            </ol>
            <p>
              We cover floors and door frames, and take furniture apart inside
              the flat. More details are on the{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
              page.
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

      {/* Moving services in The Greens (H3 breakdown) */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Moving services in The Greens
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Studios and one-bedroom flats
                </h3>
              </div>
              <p>
                These are often a one-day job. If you pack the boxes yourself,
                we can concentrate on furniture and transport. Studios start
                from AED 683 and one-bedroom flats from AED 998.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Two to four-bedroom flats and duplexes
                </h3>
              </div>
              <p>
                Family flats need a packing plan. The kitchen and the storage
                room take the longest. Two bedrooms start from AED 1,418 and
                three from AED 2,048. Prices include 5% VAT. Four-bedroom homes
                and duplexes are priced after a visit.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Single items
                </h3>
              </div>
              <p>
                If you are selling a sofa to someone in The Views or collecting
                a desk from Barsha Heights, book our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                for that item only.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <OfficeIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Home offices
                </h3>
              </div>
              <p>
                A lot of people work from home in The Greens. We pack screens,
                printers and chairs with their cables, and set the desk up first
                at the new address, so you can work the next day.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 space-y-3 nd-prose md:col-span-2">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-4 h-4" />
                </span>
                <h3 className="text-xl font-semibold text-[#191919]">
                  Storage
                </h3>
              </div>
              <p>
                If you are going away for a few months, you may not want to pay
                rent for an empty flat. We can place your things with a storage
                partner and deliver them when you return. Read about{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packing a flat with plants, books and bicycles (Dark Band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Packing a flat with plants, books and bicycles
              </h2>
            </div>
            <p>
              Every area has its typical extra items. Here they are often these.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-[#232323] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Plants.</strong> Balcony gardens
                are common. Water them two days before, wrap the pots, and keep
                them out of the closed truck in summer. For large plants, choose
                a cool hour.
              </p>
            </div>
            <div className="bg-[#232323] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Books.</strong> Use the smallest
                boxes and fill them only to about 15 kilograms. A large box of
                books will break its base.
              </p>
            </div>
            <div className="bg-[#232323] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Bicycles and scooters.</strong>{" "}
                Turn the handlebars, wrap the chain and load them last.
              </p>
            </div>
            <div className="bg-[#232323] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Children&apos;s things.</strong>{" "}
                Prams, high chairs and cots come apart quickly. Keep the
                cot&apos;s bolts in your own bag.
              </p>
            </div>
            <div className="bg-[#232323] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Pets.</strong> Close them in the
                bathroom with water and a note on the door, or let a friend take
                them for the day.
              </p>
            </div>
            <div className="bg-[#232323] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Balcony furniture.</strong> Shake
                off dust and leaves, and dry the cushions before packing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Low price + Choosing a shifting company */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How to get a low price without a bad move
              </h2>
            </div>
            <p>
              People often search for cheap movers in The Greens because they
              are moving between two small flats and do not want to spend much.
              That is reasonable. These steps lower the price without extra
              risk:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Reduce the number of lift trips by using full, closed boxes.
              </li>
              <li>Do the packing for clothes, books and toys yourself.</li>
              <li>Choose a weekday morning in the middle of the month.</li>
              <li>
                Keep the parking space free. A fifty-metre walk repeated sixty
                times costs real money.
              </li>
              <li>
                Sell heavy furniture instead of moving it, if you planned to
                replace it anyway.
              </li>
            </ul>
            <p>
              What you should not cut is wrapping, dismantling and insurance.
              See our page on{" "}
              <Link href="/cheap-movers-and-packers-in-dubai">
                cheap movers and packers
              </Link>{" "}
              for the difference between a low price and a poor one.
            </p>
            <p className="font-semibold text-[#191919]">
              Tell us which building you live in on 054 707 0472, and we will
              quote with the walk to the truck included.
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Choosing a shifting company in The Greens
              </h2>
            </div>
            <p className="max-w-3xl">
              You will see many names for the same service: movers, packers,
              shifting company, removals. The name does not matter. These points
              do:
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Question
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    A good answer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Have you asked about my building?
                  </td>
                  <td className="px-4 py-3.5">
                    They want the lift size, the floor and the parking
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    What is in the price?
                  </td>
                  <td className="px-4 py-3.5">
                    A list of jobs, not one number
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Who is coming?
                  </td>
                  <td className="px-4 py-3.5">
                    The number of people and the name of a team leader
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Is the company licensed and insured?
                  </td>
                  <td className="px-4 py-3.5">
                    Yes, with a clear explanation of the cover
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    What if we run late?
                  </td>
                  <td className="px-4 py-3.5">
                    An agreed plan for the lift slot and the price
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <div className="max-w-4xl space-y-3">
              <p>
                NewDoor has been working in Dubai since 2012. We have our own
                trade licence and insurance, more than ten workers and more than
                five trucks. Our office in Al Quoz answers at any hour.
              </p>
              <p>
                Local movers and house movers who know low-rise buildings will
                ask about the courtyard before the price. That is a good sign in
                any moving company.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Where people go + The last hour */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Where people go from The Greens
              </h2>
            </div>
            <p>Moves from here usually go one of three ways.</p>
            <p>
              <strong className="text-[#191919]">To a tower.</strong> If you are
              heading for <Link href="/movers-and-packers-in-jlt">JLT</Link> or{" "}
              <Link href="/movers-and-packers-in-business-bay">
                Business Bay
              </Link>
              , expect stricter lift slots than you are used to.
            </p>
            <p>
              <strong className="text-[#191919]">To more space.</strong>{" "}
              Families often choose{" "}
              <Link href="/movers-and-packers-in-al-barsha">Al Barsha</Link> or
              a townhouse community such as{" "}
              <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link> or{" "}
              <Link href="/movers-and-packers-in-villanova">Villanova</Link>.
              You will need more furniture there, not less, so do not sell too
              quickly.
            </p>
            <p>
              <strong className="text-[#191919]">Within the area.</strong>{" "}
              Moving to another building in The Greens or The Views saves
              driving time. You still need permits, a lift and packed boxes at
              both ends.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border-l-4 border-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                The last hour in your old flat
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Look in the storage cupboard, on top of the wardrobes and inside
                the oven.
              </li>
              <li>
                Take photos of each room, the meters and the parking space.
              </li>
              <li>Collect the pool, gate and parking cards.</li>
              <li>Leave the AC controls and the owner&apos;s keys together.</li>
              <li>Tell the security desk that the truck is leaving.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in The Greens
          </h2>
          <div className="space-y-3">
            <FaqItem question="What training do your packers have?" defaultOpen>
              <p>
                A packer should know how to wrap each material, lift correctly
                and load a truck so that nothing moves. Ask our team leader to
                show you how a fragile box is packed, and judge it for yourself.
              </p>
            </FaqItem>
            <FaqItem question="How can I follow the progress of the packing?">
              <p>
                Number the boxes with us and tick off the rooms. If you are at
                work, the team leader can send you photos on WhatsApp.
              </p>
            </FaqItem>
            <FaqItem question="Can you move me in the evening?">
              <p>
                Our crews can work late, but parking in The Greens is harder in
                the evening, and neighbours are at home. Ask the building about
                its hours before you choose.
              </p>
            </FaqItem>
            <FaqItem question="Do movers in The Greens also do villas?">
              <p>
                Yes. We can plan a move where one end is a flat and the other is
                a villa. The{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> page
                explains what changes.
              </p>
            </FaqItem>
            <FaqItem question="How long does it take to empty a two-bedroom flat?">
              <p>
                With packed boxes and a free lift, usually half a day. If we do
                the packing, plan a full day.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in The Greens"
        idPrefix="the-greens-quote"
        submitLabel="Send your Greens address"
      >
        <p>
          Tell us the building, the floor, the number of bedrooms and where you
          normally park. Call 054 707 0472 or{" "}
          <Link href="/contact-us">send your Greens address</Link> through the
          form.
        </p>
      </QuoteSection>
    </>
  );
}
