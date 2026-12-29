import Link from "next/link";
import heroImg from "@/public/images/villa-movers-dubai-wrapped-sofa-driveway.webp";
import stairsImg from "@/public/images/villa-staircase-furniture-carry.webp";
import gardenImg from "@/public/images/villa-garden-furniture-packing-dubai.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import wardrobeImg from "@/public/images/wardrobe-dismantling-labelled-fittings.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { buildPageMetadata } from "@/lib/site";
import {
  VillaIcon,
  ShieldIcon,
  TagIcon,
  StorageIcon,
  CalendarIcon,
  CompassIcon,
  ClipboardIcon,
} from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Villa Movers in Dubai | Free Site Visit & Clear Pricing",
  description:
    "Villa movers in Dubai for multi-floor homes, gardens and gated communities. Prices from AED 2,468. Book a free site visit and get a room-by-room plan.",
  canonical: "https://newdoormoversandpackers.com/villa-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/villa-movers-dubai-wrapped-sofa-driveway.webp",
  ogImageAlt:
    "Movers carry a wrapped three-seat sofa from a villa's front door to a truck on the driveway",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/villa-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/villa-movers-in-dubai",
      name: "Villa Movers in Dubai | Free Site Visit & Clear Pricing",
      description:
        "Villa movers in Dubai for multi-floor homes, gardens and gated communities. Prices from AED 2,468. Book a free site visit and get a room-by-room plan.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/villa-movers-dubai-wrapped-sofa-driveway.webp",
        caption:
          "Movers carry a wrapped three-seat sofa from a villa's front door to a truck on the driveway",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/villa-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/villa-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id": "https://newdoormoversandpackers.com/villa-movers-in-dubai#service",
      name: "Villa Movers in Dubai",
      serviceType: "Villa Moving",
      url: "https://newdoormoversandpackers.com/villa-movers-in-dubai",
      description:
        "Villa movers in Dubai for multi-floor homes, gardens and gated communities. Prices from AED 2,468. Book a free site visit and get a room-by-room plan.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/villa-movers-dubai-wrapped-sofa-driveway.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/villa-movers-in-dubai#breadcrumb",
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
          name: "Villa Movers in Dubai",
          item: "https://newdoormoversandpackers.com/villa-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/villa-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/villa-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How long will my villa move take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Plan for one to two days. A three-bedroom villa that is already packed can often be done in one long day. A larger villa with full packing usually needs a packing day first.",
          },
        },
        {
          "@type": "Question",
          name: "When should I book villa movers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Two to four weeks ahead is sensible. That leaves time for the site visit and the community permit. If your date is closer, call us and we will tell you what is possible.",
          },
        },
        {
          "@type": "Question",
          name: "Do you take apart built-in wardrobes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We take apart freestanding and modular wardrobes. Wardrobes fixed to the wall may belong to the property, so check your lease or sale agreement before asking anyone to remove them.",
          },
        },
        {
          "@type": "Question",
          name: "Do you have a licence and insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do, and both are our own. Ask us to explain the cover before you confirm, and tell us about art, antiques and anything else of high value.",
          },
        },
        {
          "@type": "Question",
          name: "What is included in the villa moving price?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The quote lists it line by line: packing, dismantling, transport, reassembly and any extras such as TV mounting. If a job is not on the list, ask us to add it before the day.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move my plants?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, for short trips within Dubai. Water them two days before, not on the same morning, because wet soil is heavy and leaks. Large outdoor trees need a landscaping company.",
          },
        },
        {
          "@type": "Question",
          name: "Should I be at home during the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, or ask someone you trust to be there. The crew needs decisions about what goes, what stays and where each piece should stand.",
          },
        },
      ],
    },
  ],
};

export default function VillaMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Villa Movers in Dubai"
        h1="Villa Movers in Dubai for Large and Multi-Floor Homes"
        image={heroImg}
        imageAlt="Movers carry a wrapped three-seat sofa from a villa's front door to a truck on the driveway"
      >
        <p>
          A villa takes more planning than an apartment because there is simply
          more of it: extra floors, a garden, a garage, a storeroom, and
          furniture that was often built or assembled inside the room.
          NewDoor&apos;s villa movers in Dubai handle the full job, from the
          first site visit to the last bed rebuilt upstairs.
        </p>
        <p className="font-semibold text-[#191919]">
          Villa moves start from AED 2,468 for three bedrooms. Call 054 707 0472
          to book a free site visit.
        </p>
      </PageHero>

      {/* Intro continuation & Is villa moving the right service */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-7">
            <p className="text-[#191919] leading-relaxed">
              NewDoor is a villa moving company based in Al Quoz, working since
              2012. Our own team is more than 10 people with over five trucks,
              and we bring in partner vehicles when a villa needs extra ones.
              That lets us match the team to the house instead of sending the
              same crew to every job.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Is villa moving the right service for you?
              </h2>
            </div>
            <p>
              Choose villa moving if your home has its own entrance, more than
              one floor or outdoor space. The crew size, the wrapping and the
              number of truckloads are all planned around those three things.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Moving a family home with no garden or special access? Our{" "}
                <Link href="/house-movers-in-dubai">house movers</Link> page
                covers general household planning.
              </li>
              <li>
                Moving from a villa to a flat? Read the{" "}
                <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
                page as well. The lift at the new building will decide what
                fits.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* What our villa packers and movers do */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            What our villa packers and movers do
          </h2>
          <DataTable>
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Included in the service
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Available if you ask
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Please arrange separately
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 text-[#191919] font-medium">
                  Free site visit and written quote
                </td>
                <td className="px-4 py-3.5">Unpacking boxes</td>
                <td className="px-4 py-3.5">
                  Gas disconnection by a qualified technician
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 text-[#191919] font-medium">
                  Packing materials and packing
                </td>
                <td className="px-4 py-3.5">AC removal</td>
                <td className="px-4 py-3.5">Pool and irrigation work</td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 text-[#191919] font-medium">
                  Dismantling and reassembly
                </td>
                <td className="px-4 py-3.5">
                  TV mounting and curtain fitting
                </td>
                <td className="px-4 py-3.5">Moving pets</td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 text-[#191919] font-medium">
                  Loading, transport and placing by room
                </td>
                <td className="px-4 py-3.5">Storage at a partner facility</td>
                <td className="px-4 py-3.5">Final cleaning</td>
              </tr>
            </tbody>
          </DataTable>
          <p className="max-w-3xl">
            You choose how much of this you want. Some families ask for the
            complete service and leave for the day. Others pack the bedrooms
            themselves and hand us the kitchen, the glass and the heavy
            furniture. Your quote shows which moving services are ours and which
            jobs are yours, so nobody is waiting for the other on the day.
          </p>
        </div>
      </section>

      {/* Room by room: where villa moves get difficult */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919]">
            Room by room: where villa moves get difficult
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p>
                <strong className="text-[#191919]">Upstairs bedrooms.</strong>{" "}
                Wide beds and tall wardrobes rarely turn on a staircase in one
                piece. We dismantle them in the room, wrap the panels, and bring
                them down flat.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Living and dining rooms.
                </strong>{" "}
                Marble tops, chandeliers and glass cabinets need their own
                packing. Marble should travel on its edge, because it can crack
                under its own weight when it lies flat.
              </p>
              <p>
                <strong className="text-[#191919]">Kitchen.</strong> Defrost
                the freezer the day before. Pack the items you use daily last,
                in one box you can open first.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Majlis or home office.
                </strong>{" "}
                Long sofas and heavy desks often decide which door we use. We
                measure them during the visit.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={stairsImg}
                alt="Two movers carry a padded chest of drawers down a wide villa staircase covered with floor protection"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-4 border-t border-[#DFE1E4]">
            <div className="lg:col-span-5">
              <ContentImage
                src={gardenImg}
                alt="A mover wraps outdoor chairs and stacks cushions on a villa terrace beside potted plants"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <p>
                <strong className="text-[#191919]">
                  Garden, terrace and garage.
                </strong>{" "}
                Outdoor sets, barbecues, tools and plants fill more truck space
                than people expect. Clean and dry them before the day. Empty
                fuel from any garden machine, since we cannot carry it.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Maid&apos;s room, laundry and storeroom.
                </strong>{" "}
                These small rooms are the ones people forget to mention. Open
                every cupboard before the visit and tell us what stays with the
                house.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Children&apos;s rooms.
                </strong>{" "}
                Pack toys in clear bags or marked boxes, and keep one bag of
                favourites in your car. Rebuild these beds first at the new
                villa, and the evening will be much calmer.
              </p>
              <p>
                <strong className="text-[#191919]">Special items.</strong> A
                grand piano needs our{" "}
                <Link href="/piano-movers-in-dubai">piano moving team</Link>,
                and a <Link href="/safe-movers-in-dubai">steel safe</Link>{" "}
                needs lifting equipment. Mention both when you first call.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How we plan a villa move — Dark Band with 6 steps + Step 1 & Step 4 photos */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
            How we plan a villa move
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 space-y-2.5 sm:col-span-2">
                <h3 className="text-xl font-semibold text-white">
                  1. Free site visit
                </h3>
                <p>
                  We walk through every floor, the garden and the storeroom. We
                  check stairs, door widths, parking and the distance from the
                  door to the truck.
                </p>
              </div>
              <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  2. Quote and moving plan
                </h3>
                <p>
                  You get a price based on what we saw. The plan shows the crew,
                  the number of trucks, the packing days and the order of the
                  rooms.
                </p>
              </div>
              <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  3. Community approval
                </h3>
                <p>
                  Most gated communities ask for a moving permit, and some limit
                  the hours or days. The rules differ, so contact your community
                  management before you confirm the date. We share the vehicle
                  and crew details they ask for.
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={siteVisitImg}
                alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-[#2E2E2E]">
            <div className="lg:col-span-5">
              <ContentImage
                src={wardrobeImg}
                alt="A mover drops screws into a labelled clear bag beside the stacked panels of a dismantled wardrobe"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 space-y-3 sm:col-span-2">
                <h3 className="text-xl font-semibold text-white">
                  4. Packing and dismantling
                </h3>
                <p>
                  For a larger villa, packing usually starts the day before.
                  Bedrooms you are not using go first. Screws and brackets stay
                  in labelled bags with the piece they belong to.
                </p>
                <p>
                  Each box gets a room name and a number. We keep the numbers on
                  a list, so you can check at the end that everything came off
                  the truck. Fragile boxes are marked on two sides and never go
                  under heavy ones.
                </p>
              </div>
              <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  5. Loading and transport
                </h3>
                <p>
                  Our trucks include 3-ton movers. A big villa may need two or
                  more loads, or more than one truck. We load by room so that
                  unloading does not turn into sorting.
                </p>
              </div>
              <div className="bg-[#242424] border border-[#333333] p-6 space-y-2.5">
                <h3 className="text-xl font-semibold text-white">
                  6. Reassembly and final check
                </h3>
                <p>
                  We place furniture using your floor plan, rebuild the beds
                  first, and walk through both homes with you before we leave.
                </p>
                <p>
                  If you asked for unpacking, we open the kitchen and bedroom
                  boxes next and take the used cardboard away. If you prefer to
                  unpack slowly, we stack the boxes along one wall in each room
                  so that you can still use the space.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Protection & Pricing Tables */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How we protect a villa and its furniture
              </h2>
            </div>
            <p>
              Large homes have more surfaces to damage, and most scratches
              happen in doorways and on stairs. This is what our villa movers
              and packers protect, and how.
            </p>
            <DataTable>
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    What
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    How we protect it
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Stair treads and marble floors
                  </td>
                  <td className="px-4 py-3">
                    Non-slip covers along the full carrying route
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Door frames and corners
                  </td>
                  <td className="px-4 py-3">
                    Padding on the side the furniture passes
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Sofas and headboards
                  </td>
                  <td className="px-4 py-3">
                    Furniture blanket first, clean film over it
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Mirrors, glass and pictures
                  </td>
                  <td className="px-4 py-3">
                    Corner guards, wrapped, carried and loaded upright
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Wooden dining tables
                  </td>
                  <td className="px-4 py-3">
                    Legs removed where possible, top padded on both faces
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Rugs
                  </td>
                  <td className="px-4 py-3">
                    Rolled with the pile inside, never folded
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Fridges and freezers
                  </td>
                  <td className="px-4 py-3">
                    Emptied, dried, doors held shut, kept upright
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Take a few photos of valuable pieces before we start wrapping.
              They help both sides if there is ever a question later. NewDoor
              has its own trade licence and insurance. Ask what the cover
              includes, and give us a written list of high-value items before
              moving day.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How much do villa movers cost in Dubai?
              </h2>
            </div>
            <p>
              A three-bedroom villa move starts from AED 2,468, and a
              five-bedroom villa starts from AED 3,308. For other sizes, a site
              visit gives you a proper figure.
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    What changes the price
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Why
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Volume, including garden and garage
                  </td>
                  <td className="px-4 py-3">
                    More items mean more crew hours and more truck space
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Stairs and distance to the truck
                  </td>
                  <td className="px-4 py-3">
                    Every extra carry adds labour time
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Amount of packing
                  </td>
                  <td className="px-4 py-3">
                    Full packing takes longer and uses more material
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Built-in or custom furniture
                  </td>
                  <td className="px-4 py-3">
                    It takes skilled time to take apart and rebuild
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Pianos, safes, art and marble
                  </td>
                  <td className="px-4 py-3">
                    They need special equipment or crates
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                    Distance
                  </td>
                  <td className="px-4 py-3">
                    A move to another emirate is priced separately
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p className="font-semibold text-[#191919]">
              Prices include 5% VAT. We accept cash and company bank cheques.
            </p>
            <p>
              An affordable villa move is mostly about preparation. To bring the
              price down, clear the storeroom first. Many villa owners pay to
              move things they have not opened since the last move. Packing
              books, linen and clothes yourself also helps, because those boxes
              are quick to fill and hard to get wrong.
            </p>
            <p className="font-semibold text-[#191919]">
              To get the exact figure for your villa, call 054 707 0472 and
              choose a time for the free visit.
            </p>
          </div>
        </div>
      </section>

      {/* Common problems, storage & summer */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Common villa moving problems and how to avoid them
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <li className="bg-white border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">
                  The truck cannot enter.
                </strong>{" "}
                Some gates check the vehicle and the crew against the permit.
                Send us the community&apos;s form early, and we will fill in the
                plate and crew details.
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">
                  The furniture does not fit.
                </strong>{" "}
                A wardrobe that fitted the old master bedroom may block a window
                in the new one. Measure the new rooms before we dismantle
                anything.
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">The day runs out.</strong>{" "}
                Villas take longer than expected when packing is not finished.
                If you are packing yourself, be ready by the evening before.
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">
                  Rain, wind or dust.
                </strong>{" "}
                Outdoor furniture and mattresses need closed wrapping, even for
                a short trip.
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5 md:col-span-2">
                <strong className="text-[#191919]">
                  Two families, one villa.
                </strong>{" "}
                If the previous owner is still moving out, agree a time for the
                driveway so that two trucks do not arrive together.
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  When the new villa is not ready
                </h2>
              </div>
              <p>
                Handover dates slip, and renovations run late. We can move your
                belongings to a partner facility with CCTV, climate control and
                fire protection, then deliver them when the villa is finished.
                Our{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                page explains how to prepare for it.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Moving a villa in summer
                </h2>
              </div>
              <p>
                Heat slows a crew down and can harm some belongings. Between
                June and September, ask for an early start if your community
                allows it. Carry candles, medicine, vinyl records and small
                electronics in your own cooled car. Keep the AC running at the
                new villa so that wooden furniture is not left in a hot, closed
                room.
              </p>
              <p>
                Night moves are another option. Our crews can work in the
                evening or at night when the community permits it. Many gated
                communities limit moving to the daytime, so get the answer from
                your management before you plan around it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Villa communities we cover + Choosing professional villa movers */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa communities we cover
              </h2>
            </div>
            <p>
              We move villas across Dubai. Access works differently in each
              community, so start with the page for yours:{" "}
              <Link href="/movers-and-packers-in-palm-jumeirah">
                Palm Jumeirah
              </Link>
              ,{" "}
              <Link href="/movers-and-packers-in-emirates-hills">
                Emirates Hills
              </Link>
              ,{" "}
              <Link href="/movers-and-packers-in-arabian-ranches">
                Arabian Ranches
              </Link>
              ,{" "}
              <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>
              ,{" "}
              <Link href="/movers-and-packers-in-al-khawaneej">
                Al Khawaneej
              </Link>{" "}
              or <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link>.
            </p>
            <p>We are also villa movers for these communities:</p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">
                  Townhouses and family villas:
                </strong>{" "}
                <Link href="/movers-and-packers-in-villanova">Villanova</Link>,{" "}
                <Link href="/movers-and-packers-in-damac-hills-2">
                  Damac Hills 2
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link>,{" "}
                <Link href="/movers-and-packers-in-jumeirah-park">
                  Jumeirah Park
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-tilal-al-ghaf">
                  Tilal Al Ghaf
                </Link>
              </li>
              <li>
                <strong className="text-[#191919]">
                  Large and luxury villas:
                </strong>{" "}
                <Link href="/movers-and-packers-in-al-barari">Al Barari</Link>,{" "}
                <Link href="/movers-and-packers-in-jumeirah-golf-estates">
                  Jumeirah Golf Estates
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-al-sufouh">Al Sufouh</Link>
              </li>
              <li>
                <strong className="text-[#191919]">Beachside homes:</strong>{" "}
                <Link href="/movers-and-packers-in-la-mer">La Mer</Link> and{" "}
                <Link href="/movers-and-packers-in-jumeirah">
                  Jumeirah 1, 2 and 3
                </Link>
              </li>
              <li>
                <strong className="text-[#191919]">
                  Villa districts in the city:
                </strong>{" "}
                <Link href="/movers-and-packers-in-nad-al-sheba">
                  Nad Al Sheba
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-nad-al-hamar">
                  Nad Al Hamar
                </Link>
              </li>
            </ul>
            <p>
              A villa relocation to Sharjah, Al Ain or another emirate is also
              possible. We price it separately, and we plan the loading so that
              the first rooms you need are the last ones on the truck.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#191919] text-[#D0D3D6] p-6 sm:p-8 border-t-4 border-[#FFAD2B] space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-white">
                Choosing professional villa movers
              </h2>
            </div>
            <p>
              Before you book anyone, ask to have the home seen. A price given
              by bedroom count alone will miss the garden, the garage and the
              built-in furniture. Then ask who takes the beds apart, how many
              trucks are coming, and what happens if the work goes past the
              community&apos;s closing time. Clear answers to those questions
              tell you more than any advert.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            <FaqItem question="How long will my villa move take?" defaultOpen>
              <p>
                Plan for one to two days. A three-bedroom villa that is already
                packed can often be done in one long day. A larger villa with
                full packing usually needs a packing day first.
              </p>
            </FaqItem>
            <FaqItem question="When should I book villa movers?">
              <p>
                Two to four weeks ahead is sensible. That leaves time for the
                site visit and the community permit. If your date is closer,
                call us and we will tell you what is possible.
              </p>
            </FaqItem>
            <FaqItem question="Do you take apart built-in wardrobes?">
              <p>
                We take apart freestanding and modular wardrobes. Wardrobes
                fixed to the wall may belong to the property, so check your
                lease or sale agreement before asking anyone to remove them.
              </p>
            </FaqItem>
            <FaqItem question="Do you have a licence and insurance?">
              <p>
                We do, and both are our own. Ask us to explain the cover before
                you confirm, and tell us about art, antiques and anything else
                of high value.
              </p>
            </FaqItem>
            <FaqItem question="What is included in the villa moving price?">
              <p>
                The quote lists it line by line: packing, dismantling,
                transport, reassembly and any extras such as TV mounting. If a
                job is not on the list, ask us to add it before the day.
              </p>
            </FaqItem>
            <FaqItem question="Can you move my plants?">
              <p>
                Yes, for short trips within Dubai. Water them two days before,
                not on the same morning, because wet soil is heavy and leaks.
                Large outdoor trees need a landscaping company.
              </p>
            </FaqItem>
            <FaqItem question="Should I be at home during the move?">
              <p>
                Yes, or ask someone you trust to be there. The crew needs
                decisions about what goes, what stays and where each piece
                should stand.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book a site visit with our villa movers in Dubai"
        idPrefix="villa-quote"
        submitLabel="Book a free site visit"
      >
        <p>
          Tell us the number of bedrooms, the two communities and your target
          date. Call 054 707 0472 at any hour or{" "}
          <Link href="/contact-us">contact NewDoor</Link> through the form.
        </p>
      </QuoteSection>
    </>
  );
}
