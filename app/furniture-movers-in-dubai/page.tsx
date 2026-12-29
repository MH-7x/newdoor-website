import Link from "next/link";
import heroImg from "@/public/images/furniture-movers-dubai-wrapped-dining-table.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import bedDismantleImg from "@/public/images/furniture-dismantling-bed-frame-dubai.webp";
import wardrobeImg from "@/public/images/wardrobe-dismantling-labelled-fittings.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import { buildPageMetadata } from "@/lib/site";
import {
  SofaIcon,
  ShieldIcon,
  WrenchIcon,
  BoxIcon,
  TagIcon,
  ClipboardIcon,
  CalendarIcon,
  CompassIcon,
} from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: "Furniture Movers in Dubai | Single Items to Full Homes",
  description:
    "Furniture movers in Dubai for sofas, beds, wardrobes and office desks. Dismantling, wrapping, transport and rebuilding by one crew. Ask for a quote.",
  canonical: "https://newdoormoversandpackers.com/furniture-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/furniture-movers-dubai-wrapped-dining-table.webp",
  ogImageAlt:
    "Two movers carry a padded dining table top on its side through a wide apartment doorway in Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/furniture-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/furniture-movers-in-dubai",
      name: "Furniture Movers in Dubai | Single Items to Full Homes",
      description:
        "Furniture movers in Dubai for sofas, beds, wardrobes and office desks. Dismantling, wrapping, transport and rebuilding by one crew. Ask for a quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/furniture-movers-dubai-wrapped-dining-table.webp",
        caption:
          "Two movers carry a padded dining table top on its side through a wide apartment doorway in Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/furniture-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/furniture-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/furniture-movers-in-dubai#service",
      name: "Furniture Movers in Dubai",
      serviceType: "Furniture Moving",
      url: "https://newdoormoversandpackers.com/furniture-movers-in-dubai",
      description:
        "Furniture movers in Dubai for sofas, beds, wardrobes and office desks. Dismantling, wrapping, transport and rebuilding by one crew. Ask for a quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/furniture-movers-dubai-wrapped-dining-table.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/furniture-movers-in-dubai#breadcrumb",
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
          name: "Furniture Movers in Dubai",
          item: "https://newdoormoversandpackers.com/furniture-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/furniture-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/furniture-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How early should I book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A few days is enough for a small job. For a full home at the end of the month, book one to two weeks ahead.",
          },
        },
        {
          "@type": "Question",
          name: "Do you pack and unpack as well?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We wrap furniture as part of the job. Packing boxes and unpacking them can be added to the quote.",
          },
        },
        {
          "@type": "Question",
          name: "Is my furniture covered by insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We have insurance. What it pays for depends on the item and how it was packed, so ask for the details and tell us the value of expensive pieces before the move.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move furniture out of a high-rise?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We use the service lift and dismantle what does not fit. If a piece is too large for the lift and the stairs, we tell you the options before moving day.",
          },
        },
        {
          "@type": "Question",
          name: "Can you use my own packing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, but check it first. Household bedsheets slide off, and newspaper leaves ink on light fabric.",
          },
        },
        {
          "@type": "Question",
          name: "Do you take away old furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can move it to another address you choose. Ask your community management about bulky waste collection for items you want to throw away.",
          },
        },
        {
          "@type": "Question",
          name: "Will you rebuild the furniture at the new place?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, when reassembly is in the quote. We rebuild the pieces we took apart, in the rooms you choose.",
          },
        },
        {
          "@type": "Question",
          name: "Can furniture get damaged by the heat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can. Glue softens, leather sticks to plastic, and wood dries out in a closed truck. We load close to departure and unload straight away. In summer, a morning slot is better for wood and leather.",
          },
        },
        {
          "@type": "Question",
          name: "What is the hardest furniture to move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Large corner sofas, stone tables and old built-in wardrobes. They are possible, but they need measurements in advance.",
          },
        },
      ],
    },
  ],
};

export default function FurnitureMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Furniture Movers in Dubai"
        h1="Furniture Movers in Dubai for One Piece or a Whole Home"
        image={heroImg}
        imageAlt="Two movers carry a padded dining table top on its side through a wide apartment doorway in Dubai"
      >
        <p>
          Furniture is the part of a move that people cannot do alone. Boxes are
          easy. A solid wood wardrobe on the ninth floor is not. NewDoor&apos;s
          furniture movers in Dubai collect, dismantle, wrap, carry, deliver and
          rebuild, for a single armchair or for every piece in a villa.
        </p>
        <p className="font-semibold text-white">
          Send photos to 054 707 0472 on WhatsApp with both addresses, and we
          will quote for exactly those items.
        </p>
      </PageHero>

      {/* When you need furniture movers & Our furniture moving services */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                When you need furniture movers, not a full moving service
              </h2>
            </div>
            <p>Choose this service when the furniture is the job:</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>You bought a second-hand sofa and need it collected.</li>
              <li>
                You are swapping rooms and the wardrobe has to be rebuilt.
              </li>
              <li>
                You are sending a bed to a relative in another part of the city.
              </li>
              <li>
                You have packed every box and only want the heavy pieces moved.
              </li>
              <li>
                Your office needs desks moved from one floor to another.
              </li>
            </ul>
            <p>
              If you want kitchen, clothes and boxes packed too, our{" "}
              <Link href="/house-movers-in-dubai">house movers</Link> are the
              better choice.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Our furniture moving services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 nd-prose">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-2 border-t-[#FFAD2B] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Homes, apartments and villas
                </h3>
                <p>
                  In a flat, the lift decides how much must come apart. In a
                  villa, it is the staircase. We measure both before we start.
                  You can read the details for{" "}
                  <Link href="/apartment-movers-in-dubai">apartments</Link> and{" "}
                  <Link href="/villa-movers-in-dubai">villas</Link> on their own
                  pages.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-2 border-t-[#191919] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Office furniture movers
                </h3>
                <p>
                  Workstations are connected to each other, so taking out one
                  desk can loosen the next. We number the panels, screens and
                  legs, keep cable covers with their desk, and rebuild the
                  layout from a floor plan. For a full company relocation with
                  IT equipment, go to{" "}
                  <Link href="/office-movers-in-dubai">office movers</Link>.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-2 border-t-[#FFAD2B] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Short-distance and same-building moves
                </h3>
                <p>
                  Moving a cabinet from flat 804 to flat 1203 is a real job, and
                  we do it. The price depends on the lift and the amount of
                  dismantling, not on kilometres.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Collection and delivery
                </h3>
                <p>
                  We can collect from a shop, a private seller or a storage unit
                  and deliver to your home. Pay the seller before we arrive and
                  send us the pick-up contact. Please check the item yourself
                  first, because we cannot judge its condition for you.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Furniture packing
                </h3>
                <p>
                  Our furniture movers and packers in Dubai bring blankets,
                  film, corner guards, foam and mattress covers. Packing is
                  included when you ask for it in the quote.
                </p>
              </div>
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-2.5">
                <h3 className="text-xl font-bold text-[#191919]">
                  Loading only
                </h3>
                <p>
                  If you already have a vehicle, you can hire the crew for the
                  lifting. Tell us the vehicle size and check that it has points
                  to tie the straps to. Loose furniture moves with every turn,
                  and most damage in small vans happens that way.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How we protect each material */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How we protect each material
              </h2>
            </div>
            <p>
              Different materials break in different ways. Wrapping everything
              in the same film is not protection.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <DataTable className="border-t-4 border-t-[#FFAD2B]">
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Material
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      What goes wrong
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      What we do
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Solid wood
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Dents, scratches, swelling in damp heat
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Blanket first, padded corners, kept out of direct sun
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Veneer and MDF
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Edges chip, screw holes tear
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Edge guards, no lifting by the top, careful unscrewing
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Glass
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Cracks from the edge inwards
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Corner guards, upright carry, never under a load
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Marble and stone
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Snaps when it bends
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Carried and loaded on its edge with support along the
                      length
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Leather
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Film sticks and leaves marks in heat
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Soft cloth or blanket between leather and film
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Fabric
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Dirt, snags, damp
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Clean blanket and a full cover
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Metal and chrome
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Scratches whatever is next to it
                    </td>
                    <td className="px-4 py-3.5 align-top">
                      Wrapped separately, ends covered
                    </td>
                  </tr>
                </tbody>
              </DataTable>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={sofaWrapImg}
                alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dismantling and reassembly */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <WrenchIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Dismantling and reassembly
                </h2>
              </div>
              <p>
                A piece that comes apart well goes back together well. Our order
                is always the same.
              </p>
              <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
                <li>We photograph the piece before touching it.</li>
                <li>
                  We empty drawers and shelves. Weight inside is what breaks
                  joints.
                </li>
                <li>
                  We mark each panel on the inside edge, where the mark will not
                  show.
                </li>
                <li>
                  Screws, bolts and hinges go into one bag for each piece.
                </li>
                <li>
                  At the new address we rebuild on a flat surface, level it and
                  test the doors.
                </li>
              </ol>
              <p>
                Some flat-pack furniture is not designed to be rebuilt many
                times. If the screw holes are already loose, we will tell you.
                Sometimes it is wiser to move it in one piece, and sometimes it
                is wiser to replace it.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={bedDismantleImg}
                alt="A mover unscrews a wooden bed frame while numbered slats lie in order on a blanket"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-6 border-t border-[#DFE1E4]">
            <div className="lg:col-span-5">
              <ContentImage
                src={wardrobeImg}
                alt="A mover drops screws into a labelled clear bag beside the stacked panels of a dismantled wardrobe"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-[#191919]">
                Pieces that need a second look
              </h3>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Built-in wardrobes</strong>{" "}
                  may be fixed to the wall and belong to the landlord. Check the
                  lease before anyone removes them.
                </li>
                <li>
                  <strong className="text-[#191919]">Antiques</strong> often
                  have glued joints. We lift them from the frame, never from the
                  arms, the top or the handles.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Storage beds with gas lifts
                  </strong>{" "}
                  must have the lifting arms released safely before the frame
                  comes apart.
                </li>
                <li>
                  <strong className="text-[#191919]">Recliners</strong> have a
                  heavy metal base. The back usually slides off, which makes the
                  piece smaller and lighter.
                </li>
                <li>
                  <strong className="text-[#191919]">
                    Tall display cabinets
                  </strong>{" "}
                  travel with the shelves out and the doors tied through the
                  handles with soft cloth.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Types of furniture we move & What it costs */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Types of furniture we move
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Living room:</strong> sofas,
                corner sofas, recliners, TV units, coffee tables, display
                cabinets
              </li>
              <li>
                <strong className="text-[#191919]">Bedroom:</strong> beds,
                mattresses, wardrobes, dressing tables, bunk beds, cots
              </li>
              <li>
                <strong className="text-[#191919]">Dining:</strong> glass, wood
                and stone tables, chairs, sideboards
              </li>
              <li>
                <strong className="text-[#191919]">Study and office:</strong>{" "}
                desks, shelving, filing cabinets, meeting tables, chairs
              </li>
              <li>
                <strong className="text-[#191919]">Outdoor:</strong> patio sets,
                loungers, umbrellas, swings
              </li>
              <li>
                <strong className="text-[#191919]">Majlis seating:</strong> long
                floor sofas, sectional benches and carved tables
              </li>
              <li>
                <strong className="text-[#191919]">Heavy items:</strong> gym
                machines, large fridges and stone pieces, planned with extra
                crew
              </li>
            </ul>
            <p>
              Two items need specialists. For an instrument, use our{" "}
              <Link href="/piano-movers-in-dubai">piano movers</Link>. For a
              steel strongbox, use our{" "}
              <Link href="/safe-movers-in-dubai">safe movers</Link>.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What it costs to move furniture
              </h2>
            </div>
            <p>
              There is no honest fixed price for &quot;a sofa&quot;, because the
              same sofa can take ten minutes or two hours. We quote from these
              facts:
            </p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>The number of pieces, their size and their weight</li>
              <li>Floors and lifts at both ends</li>
              <li>Dismantling and rebuilding time</li>
              <li>Wrapping materials</li>
              <li>Distance and parking</li>
              <li>The date and time</li>
            </ul>
            <p>
              For comparison, a complete studio move starts from AED 683, and a
              one-bedroom flat from AED 998. Prices include 5% VAT. If you have
              more than five or six large pieces, ask us for both prices. A full
              move can turn out to be the better deal.
            </p>
            <p>
              You get the total before we start, with each job listed. If you
              add a wardrobe on the day, we tell you the extra cost before we
              touch it.
            </p>
            <p className="font-semibold text-[#191919]">
              Send the photos to 054 707 0472 now, and add the longest
              measurement of each piece.
            </p>
          </div>
        </div>
      </section>

      {/* How the job runs — Dark band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
            How the job runs
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 list-none pl-0">
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                1
              </span>
              <span>
                <strong className="text-white">Photos and measurements.</strong>{" "}
                Send a picture of each item, its longest side and the floor
                numbers.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                2
              </span>
              <span>
                <strong className="text-white">Quote.</strong> We confirm the
                crew, the vehicle and the price.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                3
              </span>
              <span>
                <strong className="text-white">Access.</strong> You check if
                either building needs a permit or a lift booking.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                4
              </span>
              <span>
                <strong className="text-white">
                  Protection and dismantling.
                </strong>{" "}
                Floors, door frames and furniture are covered.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                5
              </span>
              <span>
                <strong className="text-white">Loading.</strong> Heavy, solid
                pieces go in first and are strapped to the truck wall.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                6
              </span>
              <span>
                <strong className="text-white">Delivery and rebuilding.</strong>{" "}
                Each piece goes where you point.
              </span>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 flex items-start gap-3 md:col-span-2 lg:col-span-3">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center shrink-0">
                7
              </span>
              <span>
                <strong className="text-white">Check.</strong> You look it over
                with the team leader, then sign.
              </span>
            </li>
          </ol>
        </div>
      </section>

      {/* Before the crew arrives, Planning placement, Same-day, Areas & What to look for */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Before the crew arrives
                </h2>
              </div>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Empty wardrobes, drawers and cabinets.</li>
                <li>Take photos of anything valuable or already marked.</li>
                <li>Clear the path from the furniture to the front door.</li>
                <li>Remove pictures and mirrors near tight corners.</li>
                <li>
                  Measure the space at the new address, including the height for
                  tall wardrobes.
                </li>
                <li>Tell your neighbours if the corridor will be busy.</li>
              </ul>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Planning where each piece will go
              </h2>
              <p>
                The easiest way to waste an hour on moving day is to stand in an
                empty room and decide. Draw a simple plan of the new home first.
                It does not need to be beautiful. Mark the doors, windows,
                sockets and AC units, then place the large furniture on paper.
              </p>
              <p>
                Check three things while you do it. Can the wardrobe doors open
                fully? Will the sofa block the balcony door? Is there a socket
                near the bed and the TV? Moving a wardrobe twice costs time, and
                it is hard on the wardrobe.
              </p>
              <p>
                Put the plan on the front door on the day. The crew can then
                place furniture without calling you for every piece.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#DFE1E4]">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Same-day and urgent furniture moves
                </h2>
              </div>
              <p>
                We can often help the same day when a crew and vehicle are
                available. It works best for a few items in buildings that do
                not require a permit. Call instead of writing, and have photos
                ready.
              </p>
              <p>
                Our crews also take evening and night jobs where the building
                agrees. This is useful for shops, clinics and offices that
                cannot have furniture moved while customers are inside.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <CompassIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Areas we cover
                </h2>
              </div>
              <p>
                We move furniture throughout Dubai, from{" "}
                <Link href="/movers-and-packers-in-al-barsha">Al Barsha</Link>{" "}
                and <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link>{" "}
                to the coast. That includes{" "}
                <Link href="/movers-and-packers-in-arjan">Arjan</Link>,{" "}
                <Link href="/movers-and-packers-in-majan">Majan</Link>,{" "}
                <Link href="/movers-and-packers-in-remraam">Remraam</Link>,{" "}
                <Link href="/movers-and-packers-in-damac-hills-2">
                  Damac Hills 2
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-nad-al-sheba">
                  Nad Al Sheba
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-nad-al-hamar">
                  Nad Al Hamar
                </Link>
                . Furniture relocation to other emirates is available as well,
                including{" "}
                <Link href="/movers-and-packers-in-sharjah">Sharjah</Link> and{" "}
                <Link href="/movers-and-packers-in-fujairah">Fujairah</Link>.
                For longer trips we add more padding and check the straps on the
                way.
              </p>
              <p>
                If you need a place for furniture between two homes, a partner
                facility can hold it. See{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage in Dubai
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="bg-[#191919] text-[#D0D3D6] p-6 sm:p-8 border-t-4 border-[#FFAD2B] space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                What to look for in a furniture moving company
              </h2>
            </div>
            <p>
              Ask how they will take your biggest piece apart. A good answer
              mentions the fittings, the order of the panels and how the piece
              will be protected. A poor answer is &quot;no problem&quot;.
            </p>
            <p>
              Then ask who pays if something is scratched. NewDoor has its own
              trade licence and insurance, and we are happy to explain what is
              covered before you book. We have worked from Al Quoz since 2012,
              and we take on local furniture jobs of every size, from one chair
              to a complete villa.
            </p>
            <p>
              Look at the quote as well. It should name each item, say who
              dismantles and rebuilds it, and include the wrapping. If it only
              says &quot;furniture moving&quot;, ask for more detail before you
              agree.
            </p>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about furniture moving
          </h2>
          <div className="space-y-3">
            <FaqItem question="How early should I book?" defaultOpen>
              <p>
                A few days is enough for a small job. For a full home at the end
                of the month, book one to two weeks ahead.
              </p>
            </FaqItem>
            <FaqItem question="Do you pack and unpack as well?">
              <p>
                Yes. We wrap furniture as part of the job. Packing boxes and
                unpacking them can be added to the quote.
              </p>
            </FaqItem>
            <FaqItem question="Is my furniture covered by insurance?">
              <p>
                We have insurance. What it pays for depends on the item and how
                it was packed, so ask for the details and tell us the value of
                expensive pieces before the move.
              </p>
            </FaqItem>
            <FaqItem question="Can you move furniture out of a high-rise?">
              <p>
                Yes. We use the service lift and dismantle what does not fit. If
                a piece is too large for the lift and the stairs, we tell you
                the options before moving day.
              </p>
            </FaqItem>
            <FaqItem question="Can you use my own packing?">
              <p>
                Yes, but check it first. Household bedsheets slide off, and
                newspaper leaves ink on light fabric.
              </p>
            </FaqItem>
            <FaqItem question="Do you take away old furniture?">
              <p>
                We can move it to another address you choose. Ask your community
                management about bulky waste collection for items you want to
                throw away.
              </p>
            </FaqItem>
            <FaqItem question="Will you rebuild the furniture at the new place?">
              <p>
                Yes, when reassembly is in the quote. We rebuild the pieces we
                took apart, in the rooms you choose.
              </p>
            </FaqItem>
            <FaqItem question="Can furniture get damaged by the heat?">
              <p>
                It can. Glue softens, leather sticks to plastic, and wood dries
                out in a closed truck. We load close to departure and unload
                straight away. In summer, a morning slot is better for wood and
                leather.
              </p>
            </FaqItem>
            <FaqItem question="What is the hardest furniture to move?">
              <p>
                Large corner sofas, stone tables and old built-in wardrobes.
                They are possible, but they need measurements in advance.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a price from furniture movers in Dubai"
        idPrefix="furniture-quote"
        submitLabel="Get a free quote"
      >
        <p>
          Take a photo of each piece and note the floors. Send everything to 054
          707 0472 on WhatsApp, call us, or{" "}
          <Link href="/contact-us">use the quote form</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
