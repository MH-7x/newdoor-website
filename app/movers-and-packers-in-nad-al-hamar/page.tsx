import Link from "next/link";
import heroImg from "@/public/images/nad-al-hamar-villa-movers-boundary-wall.webp";
import wrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  MapPinIcon,
  VillaIcon,
  ClipboardIcon,
  SafeIcon,
  CalendarIcon,
  ShieldIcon,
  ApartmentIcon,
  SofaIcon,
  CompassIcon,
  TruckIcon,
  TagIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Nad Al Hamar | House Shifting",
  description:
    "Movers and packers in Nad Al Hamar for big walled villas and main-road flats. Learn how we plan volume, heavy pieces and timing. Free home visit.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar",
  ogImage:
    "https://newdoormoversandpackers.com/images/nad-al-hamar-villa-movers-boundary-wall.webp",
  ogImageAlt:
    "Movers guide a wrapped double-door fridge past the high wall of a large villa in Nad Al Hamar, Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar",
      name: "Movers and Packers in Nad Al Hamar | House Shifting",
      description:
        "Movers and packers in Nad Al Hamar for big walled villas and main-road flats. Learn how we plan volume, heavy pieces and timing. Free home visit.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/nad-al-hamar-villa-movers-boundary-wall.webp",
        caption:
          "Movers guide a wrapped double-door fridge past the high wall of a large villa in Nad Al Hamar, Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#service",
      name: "Movers and Packers in Nad Al Hamar",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar",
      description:
        "Movers and packers in Nad Al Hamar for big walled villas and main-road flats. Learn how we plan volume, heavy pieces and timing. Free home visit.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Nad Al Hamar",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/nad-al-hamar-villa-movers-boundary-wall.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#breadcrumb",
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
          name: "Movers and Packers in Nad Al Hamar",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-nad-al-hamar#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Is the visit really free?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, and you are not obliged to book. Keep the list we make, even if you compare it with others.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move a villa with eight bedrooms?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, in stages. It needs several days, more than one truck and a clear order of rooms.",
          },
        },
        {
          "@type": "Question",
          name: "Do you pack everything or only the furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Both are possible. Many families pack private things themselves and leave the kitchen, the glass and the furniture to us.",
          },
        },
        {
          "@type": "Question",
          name: "Can you take apart old carved furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "If it was built with bolts, yes. If it was glued, we move it whole, or suggest a carpenter.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work close to the airport and Festival City?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Both are a short drive away, and we cover the areas around them.",
          },
        },
        {
          "@type": "Question",
          name: "What if we find more boxes on the day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It happens. The team leader tells you if they fit the plan. If they need another trip, you hear the price first.",
          },
        },
      ],
    },
  ],
};

export default function NadAlHamarMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Nad Al Hamar"
        h1="Movers and Packers in Nad Al Hamar for Large Family Homes"
        image={heroImg}
        imageAlt="Movers guide a wrapped double-door fridge past the high wall of a large villa in Nad Al Hamar, Dubai"
      >
        <p>
          From the street you see only a high wall and a gate. Behind it there
          may be ten bedrooms, a separate kitchen building and a shaded yard for
          four cars. NewDoor&apos;s movers and packers in Nad Al Hamar never
          quote from the street. We ask to look inside first, and the look is
          free.
        </p>
        <p className="font-semibold text-white">
          Call or WhatsApp 054 707 0472 to choose a time.
        </p>
      </PageHero>

      {/* One area, three spellings + What we find behind the walls */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                One area, three spellings
              </h2>
            </div>
            <p>
              You will find Nad Al Hamar, Nadd Al Hamar and Nad Al Hammar on
              maps, bills and road signs. They are the same neighbourhood. For
              the crew, use a location pin and the villa number, since the inner
              streets are numbered and look alike.
            </p>
            <p>
              The borders are easy to remember. Rebat Street is to the north and
              the E44 highway is to the south. Nad Al Hamar Road runs along the
              west, and Sheikh Mohammed bin Zayed Road along the east.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What we find behind the walls
              </h2>
            </div>
            <p>
              Villas on the market here range from four to ten bedrooms and from
              about 5,500 to 15,000 square feet. Compared with a gated townhouse
              community, the difference is not only size.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Separate buildings.</strong>{" "}
                The kitchen, the driver&apos;s room or a guest annex may stand
                apart from the main house.
              </li>
              <li>
                <strong className="text-[#191919]">Long-term homes.</strong> A
                family that has stayed for fifteen years owns more than it
                remembers.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Heavy traditional furniture.
                </strong>{" "}
                Solid wood beds and carved cabinets weigh far more than
                flat-pack ones.
              </li>
              <li>
                <strong className="text-[#191919]">Large appliances.</strong>{" "}
                Chest freezers, two washing machines and wide fridges are
                common.
              </li>
            </ul>
            <p className="font-semibold text-[#191919]">
              That is why movers in Nad Al Hamar need a proper count, and not a
              guess based on bedrooms.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers in Nad Al Hamar: how we count */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 nd-prose">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ClipboardIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Villa movers in Nad Al Hamar: how we count
            </h2>
          </div>
          <p className="max-w-3xl">
            During the visit, the team leader draws a simple map of the property
            and writes numbers on it.
          </p>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Zone
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What we record
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Main house, ground floor
                </td>
                <td className="px-4 py-3.5">
                  Majlis, dining room, glass cabinets, carpets
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  First floor
                </td>
                <td className="px-4 py-3.5">
                  Beds, wardrobes, dressing tables, safes
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Outside kitchen
                </td>
                <td className="px-4 py-3.5">
                  Freezers, shelves, heavy cookware
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Staff rooms and stores
                </td>
                <td className="px-4 py-3.5">
                  Beds, suitcases, boxes that are already packed
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Yard and roof
                </td>
                <td className="px-4 py-3.5">
                  Swings, planters, tents, water sports or camping gear
                </td>
              </tr>
            </tbody>
          </DataTable>

          <p className="max-w-4xl">
            From that map we decide on one, two or three loads. Villa movers in
            Nad Al Hamar can then put one crew in the main house and another
            outside, without anyone waiting. The rest of the process is
            described on our page for{" "}
            <Link href="/villa-movers-in-dubai">villa moves</Link>.
          </p>
        </div>
      </section>

      {/* Heavy items and how they travel */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <SafeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Heavy items and how they travel
              </h2>
            </div>

            <div className="space-y-3">
              <p className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-4">
                <strong className="text-[#191919]">Solid wood beds.</strong> We
                remove the slats and side rails and wrap each part. The
                headboard is the heaviest piece and goes down first, while the
                crew is fresh.
              </p>
              <p className="bg-[#F2F2F2] border-l-4 border-[#191919] p-4">
                <strong className="text-[#191919]">Glass cabinets.</strong>{" "}
                Shelves come out and are packed separately. The doors are tied
                and padded.
              </p>
              <p className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-4">
                <strong className="text-[#191919]">Chest freezers.</strong>{" "}
                Empty them two days earlier, dry them, and leave the lid
                slightly open. A wet freezer in a closed truck smells by the
                evening.
              </p>
              <p className="bg-[#F2F2F2] border-l-4 border-[#191919] p-4">
                <strong className="text-[#191919]">Steel safes.</strong> A home
                safe can weigh more than four people. Tell us the make and size.
                If needed, our{" "}
                <Link href="/safe-movers-in-dubai">safe moving team</Link>{" "}
                brings lifting equipment.
              </p>
              <p className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-4">
                <strong className="text-[#191919]">Carpets.</strong> Vacuum both
                sides. We roll them with the pile inside and label the room.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={wrapImg}
              alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Dark Charcoal Band: House shifting in Nad Al Hamar: a month of small steps */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CalendarIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              House shifting in Nad Al Hamar: a month of small steps
            </h2>
          </div>
          <p className="max-w-3xl">
            House shifting in Nad Al Hamar becomes easy when the store rooms are
            done early.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-white">Four weeks before.</strong> Empty
                one store each weekend. Make three piles: keep, give, throw.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-white">Three weeks before.</strong> Book
                the date and the visit. Ask the new landlord about access.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-white">Two weeks before.</strong> Use up
                frozen food. Sell the furniture that is too large for the new
                house.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-white">One week before.</strong> We pack
                the annex, the guest rooms and the dining room.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-white">The day before.</strong> Clothes,
                children&apos;s rooms and most of the kitchen.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#2E2E2E] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-white">Moving day.</strong> Big
                furniture, carpets, appliances and the last ten boxes.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            You do not have to follow every step. Even the first one reduces the
            load, and with it the price.
          </p>
        </div>
      </section>

      {/* Permission and good manners + Apartments near the main roads */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permission and good manners
              </h2>
            </div>
            <p>
              Nad Al Hamar is mostly open streets, so an independent villa does
              not normally have a community office that issues permits. Newer
              projects and apartment buildings can have their own rules, and you
              should ask the manager.
            </p>
            <p className="font-semibold text-[#191919]">What we always do:</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Keep the neighbour&apos;s gate free.</li>
              <li>
                Avoid the road beside the mosque at prayer times, especially on
                Friday.
              </li>
              <li>Stop loud work late in the evening.</li>
              <li>Leave the pavement clean, without tape or foam.</li>
            </ol>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartments near the main roads
              </h2>
            </div>
            <p>
              Flats are usually found towards the edges of the area, above shops
              and close to the bus stops. Listings show mostly one and
              two-bedroom homes of about 765 to 1,550 square feet.
            </p>
            <p>
              The truck then has to stop on a busy side road. We come early,
              bring the lift pads and use a trolley team between the entrance
              and the vehicle. A one-bedroom move starts from AED 998 and a
              two-bedroom from AED 1,418. If you are moving to a tower, see the{" "}
              <Link href="/apartment-movers-in-dubai">apartment page</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Furniture movers + Home relocation to another emirate */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Furniture movers in Nad Al Hamar
              </h2>
            </div>
            <p>
              Not every job is a full home. Furniture movers in Nad Al Hamar can
              bring a new bedroom set from a shop, take an old sofa to a
              relative or move a heavy cabinet from one floor to another. Take a
              photo with a person standing beside the item. It shows us the real
              size at once.
            </p>
            <p>
              You can add dismantling, assembly, TV mounting and curtain
              fitting. See{" "}
              <Link href="/furniture-movers-in-dubai">furniture moving</Link>{" "}
              for the details.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Home relocation in Nad Al Hamar to another emirate
              </h2>
            </div>
            <p>
              Sometimes the next home is in Sharjah, Ajman or Fujairah. Home
              relocation in Nad Al Hamar can therefore mean a longer road.
              Trucks leave early, the straps are checked on the way, and the
              first room to be unloaded is agreed before departure. We keep
              every move inside the UAE.
            </p>
            <p>
              If the new house is still under construction, a partner facility
              can keep the furniture safe in a cool and dry place. Our{" "}
              <Link href="/furniture-storage-in-dubai">storage page</Link> tells
              you what to ask.
            </p>
          </div>
        </div>
      </section>

      {/* Our truck and your street */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Our truck and your street
              </h2>
            </div>
            <p>
              The inner streets are quiet and usually wide enough for a 3-ton
              truck. School hours are the exception. We prefer to arrive after
              the morning drop-off and to finish the first load before the
              afternoon pick-up.
            </p>
            <p>
              If your yard has space, open the gate and move the cars. Loading
              inside the walls is safer, more private and out of the sun for
              part of the day.
            </p>
          </div>

          <div className="lg:col-span-6">
            <ContentImage
              src={truckImg}
              alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
              ratio="3:2"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Cost + About NewDoor */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Cost
              </h2>
            </div>
            <p>
              A three-bedroom villa starts from AED 2,468 and one with five
              bedrooms from AED 3,308. Prices include 5% VAT. For homes above
              that size, the visit gives you a written figure that covers
              packing, crew, trucks and rebuilding. Annexes, stores and very
              heavy furniture are listed one by one.
            </p>
            <p className="font-semibold text-[#191919]">
              Call 054 707 0472 and we will agree on a time to come and count.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                About NewDoor
              </h2>
            </div>
            <p>
              The company was started in 2012 in Dubai. The crew and the trucks
              are ours, we are licensed and insured, and the phone line is open
              day and night. For a very large villa we add trucks from partner
              companies. You will hear about that during the visit and not on
              the morning of the move.
            </p>
            <p>
              If nobody has recommended a moving company in Nad Al Hamar to you
              yet, meet us first. House movers should be happy to sit down,
              drink a coffee and explain the plan. Office movers for a home
              business can be arranged at the same visit.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Nad Al Hamar
          </h2>
          <div className="space-y-3">
            <FaqItem question="Is the visit really free?" defaultOpen>
              <p>
                Yes, and you are not obliged to book. Keep the list we make,
                even if you compare it with others.
              </p>
            </FaqItem>
            <FaqItem question="Can you move a villa with eight bedrooms?">
              <p>
                Yes, in stages. It needs several days, more than one truck and a
                clear order of rooms.
              </p>
            </FaqItem>
            <FaqItem question="Do you pack everything or only the furniture?">
              <p>
                Both are possible. Many families pack private things themselves
                and leave the kitchen, the glass and the furniture to us.
              </p>
            </FaqItem>
            <FaqItem question="Can you take apart old carved furniture?">
              <p>
                If it was built with bolts, yes. If it was glued, we move it
                whole, or suggest a carpenter.
              </p>
            </FaqItem>
            <FaqItem question="Do you work close to the airport and Festival City?">
              <p>
                Yes. Both are a short drive away, and we cover the areas around
                them.
              </p>
            </FaqItem>
            <FaqItem question="What if we find more boxes on the day?">
              <p>
                It happens. The team leader tells you if they fit the plan. If
                they need another trip, you hear the price first.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Close by */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Close by</h2>
          <p>
            NewDoor also covers{" "}
            <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link>,{" "}
            <Link href="/movers-and-packers-in-al-khawaneej">Al Khawaneej</Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-nad-al-sheba">Nad Al Sheba</Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Invite movers and packers in Nad Al Hamar for a free look"
        idPrefix="nad-al-hamar-quote"
        submitLabel="Request a free visit"
      >
        <p>
          Choose a morning or an evening when the store rooms are open. Phone
          054 707 0472, or{" "}
          <Link href="/contact-us">leave your number here</Link> and we will
          call back.
        </p>
      </QuoteSection>
    </>
  );
}
