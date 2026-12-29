import Link from "next/link";
import heroImg from "@/public/images/al-warqa-movers-low-rise-street.webp";
import sofaImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ApartmentIcon,
  BoxIcon,
  CheckIcon,
  ClipboardIcon,
  CompassIcon,
  ShieldIcon,
  StorageIcon,
  TagIcon,
  TruckIcon,
  VillaIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Warqa | Flats & Villas",
  description:
    "Movers and packers in Al Warqa for Warqa 1 apartments and family villas in Warqa 2, 3 and 4. See prices, timings and tips, then get a free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-warqa-movers-low-rise-street.webp",
  ogImageAlt:
    "Movers bring a wrapped washing machine out of a mid-rise apartment building in Al Warqa",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa",
      name: "Movers and Packers in Al Warqa | Flats & Villas",
      description:
        "Movers and packers in Al Warqa for Warqa 1 apartments and family villas in Warqa 2, 3 and 4. See prices, timings and tips, then get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-warqa-movers-low-rise-street.webp",
        caption:
          "Movers bring a wrapped washing machine out of a mid-rise apartment building in Al Warqa",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#service",
      name: "Movers and Packers in Al Warqa",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa",
      description:
        "Movers and packers in Al Warqa for Warqa 1 apartments and family villas in Warqa 2, 3 and 4. See prices, timings and tips, then get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Warqa",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-warqa-movers-low-rise-street.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#breadcrumb",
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
          name: "Movers and Packers in Al Warqa",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-warqa#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you have same day movers for Al Warqa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if a crew and a truck are free. Call early, and have the boxes packed and the building or landlord informed.",
          },
        },
        {
          "@type": "Question",
          name: "How do I hire movers in Al Warqa?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Send your details, get a quote, and confirm it in writing. For a villa, allow time for a visit. Then fix the date once your landlord or building agrees.",
          },
        },
        {
          "@type": "Question",
          name: "How much do movers in Al Warqa charge?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "One-bedroom flats begin at AED 998, and three-bedroom flats at AED 2,048. Villas start higher. Packing, volume and stairs change the final figure.",
          },
        },
        {
          "@type": "Question",
          name: "Which services are included?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The quote shows it line by line. Loading, transport and unloading are the base, and the rest is your choice.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a typical move take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A flat normally takes one day. A villa takes one to two days, or longer with full packing and a second load.",
          },
        },
        {
          "@type": "Question",
          name: "Can the house movers start early in the morning?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. An early start is good in summer. Check that your building or neighbours have no objection to noise at that hour.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move fish tanks and plants?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We can carry plants and an empty, dry tank. Fish need to be moved by you or by an aquarium shop.",
          },
        },
      ],
    },
  ],
};

export default function AlWarqaMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Al Warqa"
        h1="Movers and Packers in Al Warqa for Apartments and Villas"
        image={heroImg}
        imageAlt="Movers bring a wrapped washing machine out of a mid-rise apartment building in Al Warqa"
      >
        <p>
          Al Warqa is a family area. People move here for bigger rooms and
          quieter streets, and they often move again inside the same area when
          the family grows. NewDoor&apos;s movers and packers in Al Warqa handle
          both ends of that story: the two-bedroom flat in Warqa 1 and the
          five-bedroom villa in Warqa 3.
        </p>
        <p className="font-semibold text-[#191919]">
          Call 054 707 0472 for a free quote, or send a video of your home on
          WhatsApp.
        </p>
      </PageHero>

      {/* Al Warqa by number */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Al Warqa by number
            </h2>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Area
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What you find there
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  What it means for a move
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] whitespace-nowrap">
                  Al Warqa 1
                </td>
                <td className="px-4 py-3.5">
                  Mid-rise apartment buildings, shops, busy streets
                </td>
                <td className="px-4 py-3.5">
                  Lift times and parking decide the day
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] whitespace-nowrap">
                  Al Warqa 2
                </td>
                <td className="px-4 py-3.5">
                  Independent villas on residential streets
                </td>
                <td className="px-4 py-3.5">
                  Easy truck access, larger volume
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] whitespace-nowrap">
                  Al Warqa 3
                </td>
                <td className="px-4 py-3.5">
                  Villas, popular with families renting four or five bedrooms
                </td>
                <td className="px-4 py-3.5">
                  Plan a visit and often two loads
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] whitespace-nowrap">
                  Al Warqa 4
                </td>
                <td className="px-4 py-3.5">
                  Villas, with newer homes and some building work
                </td>
                <td className="px-4 py-3.5">
                  Check the street and the parking first
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] whitespace-nowrap">
                  Al Warqa 5
                </td>
                <td className="px-4 py-3.5">Home of Dubai Safari Park</td>
                <td className="px-4 py-3.5">Very few residential moves</td>
              </tr>
            </tbody>
          </DataTable>

          <p className="max-w-3xl font-medium text-[#191919]">
            Tell us the number, the street and the villa or building number.
            &quot;Near the mosque&quot; describes several places here.
          </p>
        </div>
      </section>

      {/* Moving a flat in Al Warqa 1 & Villas in Al Warqa 2, 3 and 4 */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 lg:p-10 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a flat in Al Warqa 1
              </h2>
            </div>
            <p>
              Apartment movers in Al Warqa work mainly here. Most blocks are
              mid-rise, with one or two lifts and basement parking for
              residents. The truck normally loads from the street.
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Ask the building&apos;s watchman for the quiet hours. School
                runs and evening shopping are the worst times.
              </li>
              <li>
                Ask if the lift needs a cover, and who provides it. We can bring
                padding.
              </li>
              <li>
                Close and label all your boxes before the crew arrives.
              </li>
              <li>
                Move your own car early, so there is space in front of the
                entrance.
              </li>
              <li>
                Tell us about the kitchen. Family kitchens in this area are
                often larger and heavier than people say.
              </li>
            </ol>
            <p>
              Studios start from AED 683 and two-bedroom flats from AED 1,418.
              Prices include 5% VAT. The{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
              page explains what may change those prices.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Villas in Al Warqa 2, 3 and 4
                </h2>
              </div>
              <p>
                These villas are independent, so there is often no developer and
                no community gate. You do not have to wait for a permit in most
                cases, but compounds may have their own rules. Ask the landlord.
              </p>
              <p>What makes them big jobs for villa movers in Al Warqa:</p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>a majlis with long seating</li>
                <li>a maid&apos;s room, a laundry and an outside store</li>
                <li>four or five beds with wide headboards</li>
                <li>garden furniture, bicycles and a barbecue</li>
                <li>two or three fridges and a chest freezer</li>
              </ul>
              <p>
                We start with a free site visit. Then we decide how many people
                and loads are needed. Villa prices start from AED 2,468 for
                three bedrooms. See{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> for a
                complete description.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={sofaImg}
                alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Loading and unloading: where time goes (Dark Band) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Loading and unloading: where time goes
              </h2>
            </div>
            <p>
              People think a move is about driving. In Al Warqa the drive may
              take ten minutes, while loading and unloading take the rest of the
              day. Good order makes the difference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">First in:</strong> fridges,
                washing machines and wardrobe panels, against the front wall of
                the truck.
              </p>
            </div>
            <div className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Next:</strong> sofas standing on
                their ends when the model allows it, tables with their legs off,
                mattresses along the side.
              </p>
            </div>
            <div className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Then:</strong> boxes, heavy ones
                below and light ones above, with no gaps.
              </p>
            </div>
            <div className="bg-[#232323] border-t-4 border-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">Last in:</strong> the box for the
                first night, the children&apos;s things, the tools and the
                cleaning kit.
              </p>
            </div>
          </div>

          <p className="max-w-3xl text-white">
            Unloading runs in the opposite order, so the things you need first
            come off first. One person at the door reads the label and sends
            each box to its room.
          </p>
        </div>
      </section>

      {/* Our packing kit */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={packingImg}
              alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Our packing kit
              </h2>
            </div>
            <p>
              A good packing company brings the right material for each item,
              not one roll of plastic for everything.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Small strong boxes</strong>{" "}
                for books, tins and tools
              </li>
              <li>
                <strong className="text-[#191919]">Large boxes</strong> for
                bedding, toys and lampshades
              </li>
              <li>
                <strong className="text-[#191919]">Hanging boxes</strong> for
                suits, abayas and dresses
              </li>
              <li>
                <strong className="text-[#191919]">Paper</strong> for plates,
                and dividers for glasses
              </li>
              <li>
                <strong className="text-[#191919]">Bubble wrap</strong> for
                screens, frames and ornaments
              </li>
              <li>
                <strong className="text-[#191919]">
                  Blankets and stretch film
                </strong>{" "}
                for furniture
              </li>
              <li>
                <strong className="text-[#191919]">Covers</strong> for
                mattresses and sofas
              </li>
              <li>
                <strong className="text-[#191919]">
                  Tape, labels and markers
                </strong>
                , and small bags for screws
              </li>
            </ul>
            <p>
              If you want to pack alone, we can bring the materials a few days
              earlier. Agree on that when you book.
            </p>
          </div>
        </div>
      </section>

      {/* Moving services + Storage */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Moving services in Al Warqa you can combine
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Full packing or part packing</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Furniture dismantling and rebuilding</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>
                  Moving a single item, with our{" "}
                  <Link href="/furniture-movers-in-dubai">furniture movers</Link>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Loading and unloading only</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>TV mounting, curtain fitting and AC removal</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Unpacking and removal of used boxes</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>Small offices, clinics and shops after hours</span>
              </li>
            </ul>
            <p>
              Our relocation services also cover other emirates. For a move to
              Sharjah, look at the{" "}
              <Link href="/movers-and-packers-in-sharjah">Sharjah page</Link>,
              because the truck hours on Sheikh Mohammed bin Zayed Road affect
              the start time.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border-t-4 border-t-[#191919] border-x border-b border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Storage for the weeks in between
              </h2>
            </div>
            <p>
              A common situation in Al Warqa: the new villa is still being
              painted, and the old flat has to be empty by the end of the month.
              We can collect everything, place it with our storage partner and
              deliver it when the paint is dry.
            </p>
            <p>
              The facility has CCTV, climate control and fire protection. Clean
              and dry the furniture before it goes in. You can find the full
              list on the{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* Keeping the move affordable + How a move is booked */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Keeping the move affordable
              </h2>
            </div>
            <p>
              An affordable move needs a little work from your side. The best
              ideas for this area are:
            </p>
            <p>
              <strong className="text-[#191919]">
                Move within the area on a weekday.
              </strong>{" "}
              For house shifting in Al Warqa over a short distance, a weekday
              mid-morning start avoids both school and office traffic.
            </p>
            <p>
              <strong className="text-[#191919]">
                Carry the small things yourself.
              </strong>{" "}
              If the new home is a few streets away, take clothes, plants, toys
              and food in your car during the week before. That can remove a
              whole load.
            </p>
            <p>
              <strong className="text-[#191919]">Sell the third fridge.</strong>{" "}
              Old appliances are heavy, and they cost more to move than they are
              worth.
            </p>
            <p>
              <strong className="text-[#191919]">Ask for two prices.</strong>{" "}
              One with full packing and one without. Then you can judge if your
              evenings are worth the difference.
            </p>
            <p>
              <strong className="text-[#191919]">
                Do not leave packing for the morning.
              </strong>{" "}
              An unfinished kitchen is the most common reason a move runs late.
            </p>
            <p>
              You will find more on our{" "}
              <Link href="/cheap-movers-and-packers-in-dubai">cheap movers</Link>{" "}
              page.
            </p>
            <p className="font-semibold text-[#191919]">
              Ready to compare? Ask us for both prices on 054 707 0472.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#191919] text-[#D0D3D6] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-white">
                How a move in Al Warqa is booked
              </h2>
            </div>
            <ol className="space-y-4 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">Send details.</strong> Address,
                floor, list or video, date and new address.
              </li>
              <li>
                <strong className="text-white">Get a quote.</strong> For a
                villa we visit first. For a flat, a video is often enough.
              </li>
              <li>
                <strong className="text-white">Confirm in writing.</strong>{" "}
                Check that packing, dismantling and extras are listed.
              </li>
              <li>
                <strong className="text-white">Prepare.</strong> We tell you
                what to do before the day.
              </li>
              <li>
                <strong className="text-white">Move.</strong> The team leader
                calls before arriving and stays until the last item is placed.
              </li>
              <li>
                <strong className="text-white">Check and pay.</strong> We accept
                cash and company bank cheques.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Why families choose NewDoor + Before you hand back the old keys */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border-l-4 border-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why families choose NewDoor for shifting in Al Warqa
              </h2>
            </div>
            <p>
              <strong className="text-[#191919]">
                We tell you the length of the day.
              </strong>{" "}
              If your villa needs two days, we say two days.
            </p>
            <p>
              <strong className="text-[#191919]">
                We work at different hours.
              </strong>{" "}
              Our phones are open 24 hours. Evening and night moves are possible
              when the building and the neighbours are comfortable with it.
            </p>
            <p>
              <strong className="text-[#191919]">
                We bring our own tools.
              </strong>{" "}
              You do not have to look for a drill or a ladder.
            </p>
            <p>
              <strong className="text-[#191919]">
                We are a proper company.
              </strong>{" "}
              NewDoor began in 2012, is based in Al Quoz, and has a trade
              licence and insurance. We have more than ten workers and more than
              five trucks.
            </p>
            <p>
              If you are comparing movers in Al Warqa, ask each of them what
              happens when the job takes longer than planned. The answer tells
              you a lot about the final bill.
            </p>
            <p>
              Local movers and a large moving company can both do good work
              here, and so can cheap movers in Al Warqa, if the quote is
              complete. Check that dismantling and packing are written down. Our
              office movers can also shift a small clinic or shop in the
              evening.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-bold text-[#191919]">
              Before you hand back the old keys
            </h2>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Clean the fridge shelf, the oven and the balcony.</li>
              <li>Remove hooks and fill holes if the lease asks for it.</li>
              <li>Read the electricity and water meters, and take photos.</li>
              <li>
                Collect the deposit receipt, the access cards and the parking
                card.
              </li>
              <li>
                Change your address with the school, the bank and the delivery
                apps.
              </li>
              <li>Ask a neighbour to accept late parcels for a week.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Al Warqa
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Do you have same day movers for Al Warqa?"
              defaultOpen
            >
              <p>
                Yes, if a crew and a truck are free. Call early, and have the
                boxes packed and the building or landlord informed.
              </p>
            </FaqItem>
            <FaqItem question="How do I hire movers in Al Warqa?">
              <p>
                Send your details, get a quote, and confirm it in writing. For a
                villa, allow time for a visit. Then fix the date once your
                landlord or building agrees.
              </p>
            </FaqItem>
            <FaqItem question="How much do movers in Al Warqa charge?">
              <p>
                One-bedroom flats begin at AED 998, and three-bedroom flats at
                AED 2,048. Villas start higher. Packing, volume and stairs
                change the final figure.
              </p>
            </FaqItem>
            <FaqItem question="Which services are included?">
              <p>
                The quote shows it line by line. Loading, transport and
                unloading are the base, and the rest is your choice.
              </p>
            </FaqItem>
            <FaqItem question="How long does a typical move take?">
              <p>
                A flat normally takes one day. A villa takes one to two days, or
                longer with full packing and a second load.
              </p>
            </FaqItem>
            <FaqItem question="Can the house movers start early in the morning?">
              <p>
                Yes. An early start is good in summer. Check that your building
                or neighbours have no objection to noise at that hour.
              </p>
            </FaqItem>
            <FaqItem question="Can you move fish tanks and plants?">
              <p>
                We can carry plants and an empty, dry tank. Fish need to be
                moved by you or by an aquarium shop.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in Al Warqa"
        idPrefix="al-warqa-quote"
        submitLabel="Send an Al Warqa moving request"
      >
        <p>
          Share your Warqa number, your home size and your date. Call or
          WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">send an Al Warqa moving request</Link>. We
          also move homes in{" "}
          <Link href="/movers-and-packers-in-al-khawaneej">Al Khawaneej</Link>,{" "}
          <Link href="/movers-and-packers-in-nad-al-hamar">Nad Al Hamar</Link>{" "}
          and{" "}
          <Link href="/movers-and-packers-in-dubai-silicon-oasis">
            Dubai Silicon Oasis
          </Link>
          .
        </p>
      </QuoteSection>
    </>
  );
}
