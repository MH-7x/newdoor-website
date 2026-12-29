import Link from "next/link";
import heroImg from "@/public/images/damac-hills-2-townhouse-cluster-movers.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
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
  TruckIcon,
  VillaIcon,
  CalendarIcon,
  StorageIcon,
  BoxIcon,
  TagIcon,
  ClipboardIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Damac Hills 2 | Villas & Townhouses",
  description:
    "Movers and packers in Damac Hills 2 for townhouses, villas and flats. Plan the long drive, the cluster gate and the stairs, then get a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2",
  ogImage:
    "https://newdoormoversandpackers.com/images/damac-hills-2-townhouse-cluster-movers.webp",
  ogImageAlt:
    "Two movers carry a wrapped headboard from a white townhouse to a truck in a Damac Hills 2 cluster",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2",
      name: "Movers and Packers in Damac Hills 2 | Villas & Townhouses",
      description:
        "Movers and packers in Damac Hills 2 for townhouses, villas and flats. Plan the long drive, the cluster gate and the stairs, then get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/damac-hills-2-townhouse-cluster-movers.webp",
        caption:
          "Two movers carry a wrapped headboard from a white townhouse to a truck in a Damac Hills 2 cluster",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#service",
      name: "Movers and Packers in Damac Hills 2",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2",
      description:
        "Movers and packers in Damac Hills 2 for townhouses, villas and flats. Plan the long drive, the cluster gate and the stairs, then get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Damac Hills 2",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/damac-hills-2-townhouse-cluster-movers.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#breadcrumb",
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
          name: "Movers and Packers in Damac Hills 2",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-damac-hills-2#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you move me from the city in one day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Usually, for a packed townhouse. We start early so that unloading and bed building finish in daylight.",
          },
        },
        {
          "@type": "Question",
          name: "Do you charge extra because the community is far out?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The distance is part of the quote from the beginning. It is not added on the day.",
          },
        },
        {
          "@type": "Question",
          name: "Is Akoya Oxygen covered as well?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is the earlier name of the same community, so give us the cluster and unit number as usual.",
          },
        },
        {
          "@type": "Question",
          name: "Can you help at the weekend?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our phones are open 24 hours, every day. The working day depends on what the community allows, so check that before you book.",
          },
        },
        {
          "@type": "Question",
          name: "Will you take garden plants?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if you water them two days earlier and not on the morning of the move. Tall plants need a separate space in the truck.",
          },
        },
        {
          "@type": "Question",
          name: "What if the new house is not ready?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tell us as soon as you know. We can change the date if a crew is free, or place your furniture in storage.",
          },
        },
      ],
    },
  ],
};

export default function DamacHills2MoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Damac Hills 2"
        h1="Movers and Packers in Damac Hills 2 for Townhouses, Villas and Flats"
        image={heroImg}
        imageAlt="Two movers carry a wrapped headboard from a white townhouse to a truck in a Damac Hills 2 cluster"
      >
        <p>
          Damac Hills 2 sits far from the middle of Dubai, so a forgotten tool
          or a second trip costs more here than almost anywhere else.
          NewDoor&apos;s movers and packers in Damac Hills 2 count everything
          before the truck leaves: boxes, blankets, spare bolts and people.
        </p>
        <p className="font-semibold text-[#191919]">
          Send your cluster name and unit number to 054 707 0472 by call or
          WhatsApp, and we will prepare a free quote.
        </p>
      </PageHero>

      {/* First, check which Damac community you mean */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                First, check which Damac community you mean
              </h2>
            </div>
            <p>
              This community was first sold as Akoya Oxygen, and some maps and
              tenancy papers still use that name. It is not the same place as{" "}
              <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>
              , the older golf community closer to the city. The drive between
              the two takes about 20 to 25 minutes, which is long enough to lose
              a morning.
            </p>
            <p>
              Damac Hills 2 is divided into gated clusters. Juniper, Camelia,
              Pacifica, Trixis, Janusia, Coursetia, Basswood, Primrose, Mimosa,
              Avencia, Albizia, Centaury, Vardon, Aster, Claret and Zinnia are
              among them. Violet, Verona and Natura are newer. The names are
              easy to mix up, so a location pin is the safest address you can
              give us.
            </p>
          </div>
        </div>
      </section>

      {/* The drive, the route and the truck */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The drive, the route and the truck
              </h2>
            </div>
            <p>
              The community lies between Jebel Ali-Lehbab Road and the Al Ain
              road, with Al Qudra Road leading to it from the city. Emirates
              Road is the other main way out. Allow 35 to 40 minutes from
              Downtown Dubai by car, and longer for a loaded truck.
            </p>
            <p>
              Al Qudra Road is on Dubai&apos;s list of roads with truck
              restrictions. Our driver checks the route for your date and picks
              another road if needed. Because of the distance, we plan the load
              in one of three ways:
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">One full truck</strong> for a
                two or three-bedroom townhouse with a normal amount of
                furniture.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Two vehicles together
                </strong>{" "}
                for a large villa, so nobody waits for a truck to come back.
              </li>
              <li>
                <strong className="text-[#191919]">Two days</strong> if you want
                full packing and a slower pace.
              </li>
            </ul>
            <p>
              Our own trucks include 3-ton models. Extra vehicles come through
              partners, and we tell you that in the quote.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={truckImg}
              alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
              ratio="3:2"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Townhouse movers in Damac Hills 2 */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ContentImage
              src={wardrobeImg}
              alt="A mover drops screws into a labelled clear bag beside the stacked panels of a dismantled wardrobe"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Townhouse movers in Damac Hills 2: compact homes, careful turns
              </h2>
            </div>
            <p>
              Most homes here are townhouses. A typical three-bedroom unit has
              about 1,670 to 1,700 square feet on a small plot, so the hallway,
              the stairs and the landing leave little room for mistakes.
            </p>
            <p>
              Before moving day we ask for three photos: the front door, the
              stairs from below, and the landing from above. They tell us which
              pieces must be taken apart.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                King-size beds always travel as a frame, a headboard and a
                mattress.
              </li>
              <li>
                Three-door wardrobes come down to panels, with the screws in a
                marked bag.
              </li>
              <li>
                L-shaped sofas are separated at the clips and carried one part
                at a time.
              </li>
              <li>
                Fridges go through the kitchen door last, after the path is
                clear.
              </li>
            </ul>
            <p>
              If you are leaving a bigger house, measure the new living room
              before you pack the sofa. It is cheaper to sell it in the city
              than to carry it to the desert edge and back.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers + Permits and gate access */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Damac Hills 2: more rooms and an outdoor life
              </h2>
            </div>
            <p>
              Detached villas in Vardon, Pacifica, Claret and Park Greens can
              pass 3,000 square feet, and some homes have five or six bedrooms.
              The house is only part of the job. There may be a pergola set, a
              trampoline, planters, bicycles and a barbecue in the garden.
            </p>
            <p>
              Villa movers in Damac Hills 2 should come and look first, and a
              visit costs you nothing. We open the store room, count the garden
              pieces and decide how many people are needed. The full method is
              on our <Link href="/villa-movers-in-dubai">villa movers</Link>{" "}
              page.
            </p>
            <p>
              Wind and sand are part of life here. We bring furniture straight
              into the truck and close it between loads, and we wrap outdoor
              cushions before the breeze picks up in the afternoon.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Permits and gate access
              </h2>
            </div>
            <p>
              We could not find a public DAMAC rule book for moving days in this
              community. Please get the current rules from community management
              or your resident app before you choose a date. Ask for:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>the days and hours when a removal truck may enter</li>
              <li>the papers for the vehicle, the driver and the company</li>
              <li>any deposit, and how it is returned</li>
              <li>how early the request must be sent</li>
            </ol>
            <p>
              Send us the answers and we will supply our part of the paperwork.
            </p>
          </div>
        </div>
      </section>

      {/* Dark Band: New homes at handover + House shifting in Damac Hills 2 */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#232323] border-t-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                New homes at handover
              </h2>
            </div>
            <p>
              Many people arrive here as the first resident of a new unit. A new
              home has its own problems. The painter may still be finishing, the
              water may not be connected, and the developer&apos;s team may
              return to fix small defects.
            </p>
            <p>
              Our advice is to inspect the house a week before the truck comes.
              Test the taps, the sockets and the AC. Photograph marks that are
              already on the walls. Then ask us to leave a clear space in front
              of anything that still needs repair. If the handover slips, your
              things can wait in a partner&apos;s{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>{" "}
              with CCTV and climate control.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                House shifting in Damac Hills 2: what the service covers
              </h2>
            </div>
            <p>Pick the parts you need:</p>
            <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  boxes, tape, bubble wrap and furniture blankets
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  packing of the whole house, or only the kitchen and the
                  breakables
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  dismantling and rebuilding of beds, wardrobes and tables
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  loading, transport and placing in the right room
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  TV mounting, curtain fitting and AC removal
                </span>
              </li>
              <li className="py-3 flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  unpacking, with the empty cartons flattened for you
                </span>
              </li>
            </ul>
            <p>
              We are also furniture movers in Damac Hills 2, so you can book us
              for one sofa or a dining set bought from a neighbour in the next
              cluster. Apartment movers are available for the flats in the
              community too, including studios. Ask building security about the
              lift first.
            </p>
            <p>
              Need a moving company in Damac Hills 2 for a full relocation? You
              get the same crew for the house, the garden and the storeroom. If
              the new home is a flat elsewhere, we can place part of the load in
              storage with a partner.
            </p>
          </div>
        </div>
      </section>

      {/* Prices + Before the truck arrives */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Prices for a move here
              </h2>
            </div>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Home
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Starting price
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Studio flat
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 683
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    One-bedroom flat
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 998
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two-bedroom flat
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 1,418
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom villa
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 2,468
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Five-bedroom villa
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    AED 3,308
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. For a townhouse, we look first, in person
              or by video, and then quote. Distance, full packing and a second
              truck raise the figure. Packed boxes and an empty store room bring
              it down.
            </p>
            <p className="font-semibold text-[#191919]">
              Ask for your price on 054 707 0472. Photos of the stairs and the
              garden help us answer sooner.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Before the truck arrives
              </h2>
            </div>
            <p>
              There are shops inside the community, but specialist stores are a
              long drive away. Buy light bulbs, a shower hose and an extension
              lead in the city. Fill the car the day before. Keep drinking
              water, snacks and phone chargers out of the boxes. If you have a
              cat or a dog, arrange a quiet room or a day with a friend, because
              the front door will be open for hours.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Damac Hills 2
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you move me from the city in one day?"
              defaultOpen
            >
              <p>
                Usually, for a packed townhouse. We start early so that
                unloading and bed building finish in daylight.
              </p>
            </FaqItem>
            <FaqItem question="Do you charge extra because the community is far out?">
              <p>
                The distance is part of the quote from the beginning. It is not
                added on the day.
              </p>
            </FaqItem>
            <FaqItem question="Is Akoya Oxygen covered as well?">
              <p>
                Yes. It is the earlier name of the same community, so give us
                the cluster and unit number as usual.
              </p>
            </FaqItem>
            <FaqItem question="Can you help at the weekend?">
              <p>
                Our phones are open 24 hours, every day. The working day depends
                on what the community allows, so check that before you book.
              </p>
            </FaqItem>
            <FaqItem question="Will you take garden plants?">
              <p>
                Yes, if you water them two days earlier and not on the morning
                of the move. Tall plants need a separate space in the truck.
              </p>
            </FaqItem>
            <FaqItem question="What if the new house is not ready?">
              <p>
                Tell us as soon as you know. We can change the date if a crew is
                free, or place your furniture in storage.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Nearby areas */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Nearby areas</h2>
          <p>
            We also work in{" "}
            <Link href="/movers-and-packers-in-mira">Mira</Link>,{" "}
            <Link href="/movers-and-packers-in-remraam">Remraam</Link> and{" "}
            <Link href="/movers-and-packers-in-villanova">Villanova</Link>.
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Damac Hills 2"
        idPrefix="damac-hills-2-quote"
        submitLabel="Send the details online"
      >
        <p>
          Give us your cluster, the number of bedrooms and your preferred week.
          Call 054 707 0472, or{" "}
          <Link href="/contact-us">send the details online</Link> and ask for a
          home visit.
        </p>
      </QuoteSection>
    </>
  );
}
