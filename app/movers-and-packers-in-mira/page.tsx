import Link from "next/link";
import heroImg from "@/public/images/mira-reem-townhouse-movers-garage.webp";
import wardrobeImg from "@/public/images/wardrobe-dismantling-labelled-fittings.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  BoxIcon,
  CalendarIcon,
  CheckIcon,
  ClipboardIcon,
  CompassIcon,
  ShieldIcon,
  TagIcon,
  TruckIcon,
  VillaIcon,
  WrenchIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Mira, Reem | Townhouse Moves",
  description:
    "Movers and packers in Mira for three and four-bedroom townhouses. How to use the garage, plan the stairs and get your Emaar move-in permit on time.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-mira",
  ogImage:
    "https://newdoormoversandpackers.com/images/mira-reem-townhouse-movers-garage.webp",
  ogImageAlt:
    "Movers stack labelled boxes in the open garage of a sand-coloured townhouse in Mira, Reem",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-mira#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-mira",
      name: "Movers and Packers in Mira, Reem | Townhouse Moves",
      description:
        "Movers and packers in Mira for three and four-bedroom townhouses. How to use the garage, plan the stairs and get your Emaar move-in permit on time.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/mira-reem-townhouse-movers-garage.webp",
        caption:
          "Movers stack labelled boxes in the open garage of a sand-coloured townhouse in Mira, Reem",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-mira#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-mira#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-mira#service",
      name: "Movers and Packers in Mira",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-mira",
      description:
        "Movers and packers in Mira for three and four-bedroom townhouses. How to use the garage, plan the stairs and get your Emaar move-in permit on time.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Mira, Reem",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/mira-reem-townhouse-movers-garage.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-mira#breadcrumb",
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
          name: "Movers and Packers in Mira",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-mira",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-mira#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-mira#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How experienced are the packers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NewDoor has moved homes since 2012. During the visit, ask the team leader how they would pack your most delicate item. The answer is a better test than any number of years.",
          },
        },
        {
          "@type": "Question",
          name: "Do you pack for shops or businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, for small ones such as home businesses, salons and shops. Tell us about stock and equipment. For larger teams, see office movers.",
          },
        },
        {
          "@type": "Question",
          name: "Can you arrange packing for a move abroad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. We only work inside the UAE, so we do not prepare goods for customs or shipping.",
          },
        },
        {
          "@type": "Question",
          name: "Will you take apart large furniture and rebuild it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Beds, wardrobes, desks and dining tables are dismantled in the room and rebuilt at the new house, if they are in the quote.",
          },
        },
        {
          "@type": "Question",
          name: "What about batteries, chemicals or gas?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We cannot carry them. Car batteries, pool products, paint, fuel and gas cylinders must go to a proper disposal point or stay with the supplier. Ordinary household batteries inside toys are fine, but take them out of anything that could switch on.",
          },
        },
        {
          "@type": "Question",
          name: "Can the move be finished in one day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For a three-bedroom townhouse that is already packed, usually yes. With full packing, plan two days.",
          },
        },
      ],
    },
  ],
};

export default function MiraMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Mira"
        h1="Movers and Packers in Mira, Reem for Townhouses and Family Homes"
        image={heroImg}
        imageAlt="Movers stack labelled boxes in the open garage of a sand-coloured townhouse in Mira, Reem"
      >
        <p>
          Most homes in Mira are townhouses with three or four bedrooms, a
          covered garage and neighbours on at least one side. That makes a move
          here predictable, and it means small details matter: where the truck
          stands, how the bed gets down the stairs, and how the garage is used.
          NewDoor&apos;s movers and packers in Mira plan with those details in
          mind.
        </p>
        <p className="font-semibold text-[#191919]">
          Call or WhatsApp 054 707 0472 for a free quote.
        </p>
      </PageHero>

      {/* Mira 1 to 5 and Mira Oasis + Your Emaar permits */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Mira 1 to 5 and Mira Oasis
              </h2>
            </div>
            <p>
              Mira is Emaar&apos;s townhouse community in Reem, off Al Qudra
              Road. It was built in five phases, and Mira Oasis is a separate
              neighbourhood next to it. Streets look alike, so send us three
              things: the phase, the street and the unit number. A location pin
              is even better.
            </p>
            <p>
              A typical three-bedroom home has around 2,100 to 2,500 square
              feet, and a four-bedroom home around 2,600 to 2,900. The
              difference in furniture is usually bigger than those numbers
              suggest, because the fourth bedroom often becomes a store.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border-t-4 border-t-[#191919] border-x border-b border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Your Emaar permits
              </h2>
            </div>
            <p>
              You must complete Emaar&apos;s online Move In Permit before you
              move into one of its communities. Emaar&apos;s community
              management website says that the electronic permit arrives within
              one business day, provided no service fees are outstanding on the
              property.
            </p>
            <p className="font-semibold text-[#191919]">
              Practical advice for tenants:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Ask your landlord to confirm that the service fees are paid. Do
                it before you sign, not in moving week.
              </li>
              <li>
                Prepare your tenancy papers and ID before you open the form.
              </li>
              <li>
                Leaving Mira? Request the move-out permit too. Access cards are
                switched off after the move-out date.
              </li>
              <li>
                Ask about working hours for trucks and about the gate that
                movers should use.
              </li>
            </ol>
            <p>
              We send you the vehicle and crew details if security asks for
              them.
            </p>
          </div>
        </div>
      </section>

      {/* Use the garage well */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Use the garage well
              </h2>
            </div>
            <p>
              The covered garage is the most useful space on moving day. Here is
              how we suggest using it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">A few days before:</strong>{" "}
                park outside and clear it. Sort what is already there into keep,
                give away and throw away.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">While packing:</strong> carry
                finished boxes to the garage and stack them by room. The house
                stays usable, and loading becomes much faster.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">On the day:</strong> the
                boxes go straight from the garage to the truck, while another
                team works on the furniture upstairs.
              </p>
            </div>
          </div>

          <p className="max-w-3xl">
            At the new home, do the same in reverse if you want to unpack
            slowly. Just remember that a closed garage becomes very hot in
            summer, so candles, medicine, electronics and wooden instruments
            belong inside the house.
          </p>
        </div>
      </section>

      {/* Stairs and bedrooms */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <WrenchIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Stairs and bedrooms
              </h2>
            </div>
            <p>
              Townhouse stairs are narrower than villa stairs, usually with a
              turn halfway. We plan each large piece before moving it.
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Piece
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Usual solution
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    King-size bed
                  </td>
                  <td className="px-4 py-3.5">
                    Frame dismantled, mattress carried on its side
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Sliding wardrobe
                  </td>
                  <td className="px-4 py-3.5">
                    Doors off first, then tracks, then panels
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Chest of drawers
                  </td>
                  <td className="px-4 py-3.5">
                    Drawers removed and carried separately
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Bunk bed
                  </td>
                  <td className="px-4 py-3.5">
                    Fully dismantled, bolts bagged and marked
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Study desk
                  </td>
                  <td className="px-4 py-3.5">Legs off, top wrapped</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Treadmill
                  </td>
                  <td className="px-4 py-3.5">
                    Folded and locked, or taken apart, with extra people
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Walls next to the stairs mark easily. We pad the corners and the
              handrail, and use covers on the steps.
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
      </section>

      {/* The truck, the street and your neighbours */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={truckImg}
              alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
              ratio="3:2"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The truck, the street and your neighbours
              </h2>
            </div>
            <p>
              Every home has space in front, but the street is shared. We ask
              you to move your own cars and to tell the neighbours on both
              sides. The truck stands in front of your house only, and the ramp
              stays clear of the pavement when children are walking to school.
            </p>
            <p>
              Our trucks include a 3-ton size that suits a townhouse street. A
              four-bedroom home may need two loads, or a second vehicle through
              a partner. We decide that after seeing the contents, not after
              hearing the number of rooms.
            </p>
            <p>
              Al Qudra Road is the main way in and out. It is also on the list
              of Dubai roads with truck restrictions, so our driver may have to
              use a different route or hour. We check it for your date.
            </p>
          </div>
        </div>
      </section>

      {/* Relocation services + How our packers prepare a family home (Dark Band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Relocation services for homes in Mira
            </h2>
            <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Packing materials delivered with the crew, or earlier
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Packing of the whole house, or only fragile items
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Dismantling and rebuilding of furniture
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Moving, placing and unpacking
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Garden sets, bicycles, trampolines and barbecues without gas
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Curtains, TV mounting and AC removal
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Storage with a partner if the dates do not match
                </span>
              </li>
            </ul>
            <p>
              Our shifting services work inside the community as well. Many
              families stay in Mira and move from a three-bedroom to a
              four-bedroom home a few streets away. For that kind of move we can
              work in stages: boxes on one day, furniture on the next.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#232323] border-t-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                How our packers in Mira prepare a family home
              </h2>
            </div>
            <p>
              The packers begin with rooms nobody will miss for a few days, and
              they work towards the kitchen.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">Guest room and store:</strong>{" "}
                suitcases are filled with linen instead of travelling empty.
              </li>
              <li>
                <strong className="text-white">Playroom:</strong> toys are
                packed by type. Broken ones go out now, not in six months.
              </li>
              <li>
                <strong className="text-white">Living room:</strong> screens,
                consoles and speakers are wrapped with their own cables.
              </li>
              <li>
                <strong className="text-white">Kitchen:</strong> dry food is
                sealed, glass is wrapped, and spices travel upright in one box.
              </li>
              <li>
                <strong className="text-white">Bedrooms:</strong> clothes stay
                on hangers in tall boxes or go into clean cartons.
              </li>
            </ul>
            <p className="text-white">
              We mark every box by floor and room. &quot;Upstairs, left&quot; is
              often clearer to a crew than &quot;Sara&apos;s room&quot;.
            </p>
          </div>
        </div>
      </section>

      {/* Costs + Checklist */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Costs for a move in Mira
                </h2>
              </div>
              <p>
                For comparison, our villa price list begins at AED 2,468 for
                three bedrooms. Prices include 5% VAT. Townhouses are quoted
                from a video or a visit, because a home with light furniture and
                packed boxes can cost less than one that needs full packing.
              </p>
              <p>The price changes with:</p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>three or four bedrooms, and how full the garage is</li>
                <li>packing by you, by us or shared</li>
                <li>the number of large items to dismantle</li>
                <li>one or two loads</li>
                <li>where you are moving to</li>
              </ul>
              <p>
                For an affordable move, empty the garage first and pack the
                simple boxes. You will find general advice for villas on our{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> page and
                for households on the{" "}
                <Link href="/house-movers-in-dubai">house movers</Link> page.
              </p>
              <p className="font-semibold text-[#191919]">
                Show us the stairs and the garage in a short video, sent to 054
                707 0472, and we will work out your price.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  A checklist for Mira residents
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="font-bold text-[#191919] mb-1.5">
                    <strong>Three weeks before</strong>
                  </p>
                  <ul className="space-y-1.5 pl-5 list-disc marker:text-[#FFAD2B]">
                    <li>Book the movers and ask for a visit.</li>
                    <li>Apply for permits and check the service fees.</li>
                    <li>Advertise furniture that will not fit.</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-[#191919] mb-1.5">
                    <strong>One week before</strong>
                  </p>
                  <ul className="space-y-1.5 pl-5 list-disc marker:text-[#FFAD2B]">
                    <li>Pack the store, the garage and the guest room.</li>
                    <li>Take down shelves and pictures.</li>
                    <li>Arrange internet at the new address.</li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-[#191919] mb-1.5">
                    <strong>The day before</strong>
                  </p>
                  <ul className="space-y-1.5 pl-5 list-disc marker:text-[#FFAD2B]">
                    <li>Empty and dry the fridge and the washing machine.</li>
                    <li>Park your cars away from the house.</li>
                    <li>
                      Pack a car bag with school things, snacks and chargers.
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-bold text-[#191919] mb-1.5">
                    <strong>Moving day</strong>
                  </p>
                  <ul className="space-y-1.5 pl-5 list-disc marker:text-[#FFAD2B]">
                    <li>Show the team leader each room and what stays.</li>
                    <li>Keep the garden gate closed for children and pets.</li>
                    <li>
                      Walk through the empty house, open every cupboard and
                      check the garage last.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Why use NewDoor */}
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 max-w-4xl nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why use NewDoor&apos;s villa movers in Mira?
              </h2>
            </div>
            <p>
              Many movers in Mira know the way to the gate. The harder question
              is how they handle a wardrobe on a narrow stair at four in the
              afternoon, when everyone is tired. We answer that with
              preparation: enough people, the right tools and a clear order of
              rooms.
            </p>
            <p>
              NewDoor has worked in Dubai since 2012 and has its own crew,
              trucks, trade licence and insurance. Our phones are open day and
              night. You get a free quote that lists each job, and we do not add
              work without asking you.
            </p>
            <p>
              If there are weeks between the two homes, our partner&apos;s{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>{" "}
              can hold everything, or only the furniture you do not need yet.
            </p>
            <p>
              You can call it house shifting or a relocation. Either way, a
              moving company in Mira should give you one contact person, one
              list and one price. Ask local movers for the crew leader&apos;s
              name before you pay anything.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Mira
          </h2>
          <div className="space-y-3">
            <FaqItem question="How experienced are the packers?" defaultOpen>
              <p>
                NewDoor has moved homes since 2012. During the visit, ask the
                team leader how they would pack your most delicate item. The
                answer is a better test than any number of years.
              </p>
            </FaqItem>
            <FaqItem question="Do you pack for shops or businesses?">
              <p>
                Yes, for small ones such as home businesses, salons and shops.
                Tell us about stock and equipment. For larger teams, see{" "}
                <Link href="/office-movers-in-dubai">office movers</Link>.
              </p>
            </FaqItem>
            <FaqItem question="Can you arrange packing for a move abroad?">
              <p>
                No. We only work inside the UAE, so we do not prepare goods for
                customs or shipping.
              </p>
            </FaqItem>
            <FaqItem question="Will you take apart large furniture and rebuild it?">
              <p>
                Yes. Beds, wardrobes, desks and dining tables are dismantled in
                the room and rebuilt at the new house, if they are in the quote.
              </p>
            </FaqItem>
            <FaqItem question="What about batteries, chemicals or gas?">
              <p>
                We cannot carry them. Car batteries, pool products, paint, fuel
                and gas cylinders must go to a proper disposal point or stay
                with the supplier. Ordinary household batteries inside toys are
                fine, but take them out of anything that could switch on.
              </p>
            </FaqItem>
            <FaqItem question="Can the move be finished in one day?">
              <p>
                For a three-bedroom townhouse that is already packed, usually
                yes. With full packing, plan two days.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Close to Mira */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Close to Mira</h2>
          <p>
            We also cover{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>{" "}
            and <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>
            , which are common next stops for families leaving Mira. Our crews
            work in <Link href="/movers-and-packers-in-remraam">Remraam</Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-damac-hills-2">
              Damac Hills 2
            </Link>{" "}
            too.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Mira"
        idPrefix="mira-quote"
        submitLabel="Ask for a townhouse quote"
      >
        <p>
          Send the phase, the unit number and a short video of the house and
          garage to 054 707 0472. You can also{" "}
          <Link href="/contact-us">ask for a townhouse quote</Link> through our
          form.
        </p>
      </QuoteSection>
    </>
  );
}
