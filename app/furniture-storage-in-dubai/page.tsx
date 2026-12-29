import Link from "next/link";
import heroImg from "@/public/images/furniture-storage-dubai-wrapped-sofa-unit.webp";
import facilityImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import wrappingImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import inventoryImg from "@/public/images/furniture-inventory-labels-storage.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  StorageIcon,
  ShieldIcon,
  CalendarIcon,
  BoxIcon,
  SofaIcon,
  ClipboardIcon,
  TruckIcon,
  TagIcon,
  CompassIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Furniture Storage in Dubai | Short & Long Term",
  description:
    "Furniture storage in Dubai with collection, wrapping and return. Partner facility with CCTV, climate control and fire protection. Ask for a quote.",
  canonical: "https://newdoormoversandpackers.com/furniture-storage-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/furniture-storage-dubai-wrapped-sofa-unit.webp",
  ogImageAlt:
    "A mover places a covered sofa on a pallet in a clean, bright indoor storage unit in Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/furniture-storage-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/furniture-storage-in-dubai",
      name: "Furniture Storage in Dubai | Short & Long Term",
      description:
        "Furniture storage in Dubai with collection, wrapping and return. Partner facility with CCTV, climate control and fire protection. Ask for a quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/furniture-storage-dubai-wrapped-sofa-unit.webp",
        caption:
          "A mover places a covered sofa on a pallet in a clean, bright indoor storage unit in Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/furniture-storage-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/furniture-storage-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/furniture-storage-in-dubai#service",
      name: "Furniture Storage in Dubai",
      serviceType: "Furniture Storage",
      url: "https://newdoormoversandpackers.com/furniture-storage-in-dubai",
      description:
        "Furniture storage in Dubai with collection, wrapping and return. Partner facility with CCTV, climate control and fire protection. Ask for a quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/furniture-storage-dubai-wrapped-sofa-unit.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/furniture-storage-in-dubai#breadcrumb",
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
          name: "Furniture Storage in Dubai",
          item: "https://newdoormoversandpackers.com/furniture-storage-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/furniture-storage-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/furniture-storage-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I visit my furniture whenever I want?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can visit during the facility's access hours. Tell us beforehand, so that your items can be reached without moving everyone else's.",
          },
        },
        {
          "@type": "Question",
          name: "What kind of furniture can I store?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Beds, sofas, wardrobes, tables, chairs, desks, shelves, appliances and boxed household goods. Tell us about pianos, antiques and artwork, because they need special conditions.",
          },
        },
        {
          "@type": "Question",
          name: "What is the longest I can store my things?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "There is no fixed limit from our side. Agree the period in the storage terms, and let us know before it ends if you want to extend.",
          },
        },
        {
          "@type": "Question",
          name: "How is furniture protected while it is stored?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "By preparation first: clean, dry, wrapped and numbered. Then by the facility, which has cameras, climate control and fire protection.",
          },
        },
        {
          "@type": "Question",
          name: "Which areas in Dubai do you collect from?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "All of them, including towers, villas and gated communities. We cover Nad Al Sheba, Remraam, Al Furjan, Dubai Silicon Oasis and Damac Hills 2, as well as the areas closer to the centre. If your area needs a moving permit, ask for it before you fix the collection date.",
          },
        },
        {
          "@type": "Question",
          name: "Are my things covered by insurance in storage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Ask us for the storage terms before you sign. They explain what is covered, up to what value and what you need to declare.",
          },
        },
        {
          "@type": "Question",
          name: "Can I store only one or two items?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. A single sofa or a few boxes is fine. The transport may cost more than the space, so ask for both figures.",
          },
        },
      ],
    },
  ],
};

export default function FurnitureStoragePage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Furniture Storage in Dubai"
        h1="Furniture Storage in Dubai With Collection and Return"
        image={heroImg}
        imageAlt="A mover places a covered sofa on a pallet in a clean, bright indoor storage unit in Dubai"
      >
        <p>
          Sometimes the furniture and the home do not fit together. The keys are
          late, the renovation runs over, or the new flat is half the size.
          NewDoor&apos;s furniture storage in Dubai fills that gap. We collect
          your furniture, wrap it for storage, take it to a partner facility and
          bring it back when you are ready.
        </p>
        <p className="font-semibold text-[#191919]">
          Call or WhatsApp 054 707 0472 with a rough list and the dates.
        </p>
      </PageHero>

      {/* Who stores furniture, and why */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <StorageIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Who stores furniture, and why
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
              <strong className="text-[#191919]">Between two homes.</strong> The
              old lease ends on the 30th and the new one starts on the 10th.
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
              <strong className="text-[#191919]">During a renovation.</strong>{" "}
              Dust and paint reach everything, even under sheets.
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
              <strong className="text-[#191919]">While working abroad.</strong>{" "}
              You want to keep the furniture but not the rent.
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
              <strong className="text-[#191919]">After downsizing.</strong> You
              need time to decide what stays.
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
              <strong className="text-[#191919]">When a family grows.</strong>{" "}
              The guest room becomes a nursery, and the bed has to go somewhere.
            </li>
            <li className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
              <strong className="text-[#191919]">For a business.</strong>{" "}
              Offices store spare desks, shops store displays, and event
              companies store props between seasons.
            </li>
          </ul>

          <p className="max-w-3xl">
            Dubai furniture storage can be booked for a few weeks or for many
            months. If your situation is not listed, ask. The question is
            usually about dates and volume, not about the reason.
          </p>
        </div>
      </section>

      {/* What the storage facility provides */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What the storage facility provides
                </h2>
              </div>
              <p>
                The space belongs to a storage partner, not to NewDoor. We tell
                you this openly because it matters who holds your belongings.
                The facility has:
              </p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>CCTV cameras</li>
                <li>Climate control</li>
                <li>Fire protection</li>
                <li>Set hours when customers can get to their items</li>
              </ul>
              <p>
                We arrange the space, do the packing and handle the transport,
                so you deal with one team. Ask us for the access hours and the
                storage terms before you sign, and keep a copy.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={facilityImg}
                alt="Wrapped sofas, stacked boxes and covered chairs arranged on pallets in a clean indoor storage unit"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="bg-white border-l-4 border-[#FFAD2B] border border-[#DFE1E4] p-6 sm:p-8 space-y-3">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#191919]">
              Why climate-controlled storage matters here
            </h3>
            <p>
              A closed room without cooling gets extremely hot in a Dubai
              summer. Glue softens, veneer lifts, leather dries, candles melt,
              and damp air can cause mould on fabric. Climate-controlled storage
              keeps the conditions steadier. It is worth having for wood,
              leather, mattresses, electronics, artwork and instruments, and for
              anything that will be stored through the summer.
            </p>
          </div>
        </div>
      </section>

      {/* Short-term and long-term storage + How much space do you need */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Short-term and long-term storage
              </h2>
            </div>

            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    <span className="sr-only">Category</span>
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Short-term storage
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Long-term storage
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Typical reason
                  </td>
                  <td className="px-4 py-3.5">
                    Gap between homes, renovation
                  </td>
                  <td className="px-4 py-3.5">
                    Work abroad, downsizing, spare office furniture
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Wrapping
                  </td>
                  <td className="px-4 py-3.5">Same as for a move</td>
                  <td className="px-4 py-3.5">
                    Breathable covers, extra care for leather and wood
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Placing
                  </td>
                  <td className="px-4 py-3.5">
                    Easy to reach, ready to leave
                  </td>
                  <td className="px-4 py-3.5">
                    Most-needed items at the front, the rest behind
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Before storing
                  </td>
                  <td className="px-4 py-3.5">Clean and dry</td>
                  <td className="px-4 py-3.5">
                    Clean, dry, and checked for marks and insects
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    During storage
                  </td>
                  <td className="px-4 py-3.5">Usually no visit needed</td>
                  <td className="px-4 py-3.5">
                    Check the items from time to time
                  </td>
                </tr>
              </tbody>
            </DataTable>

            <p className="max-w-3xl">
              Give us your best guess for the end date, even if it may change.
              It decides how we wrap and where we place things.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How much space do you need?
              </h2>
            </div>
            <p>
              Space is priced by size and time, so a good estimate saves money.
              The storage unit you need depends on how well the furniture
              stacks. A dismantled wardrobe takes a fraction of the room of a
              standing one. Sofas are the opposite. They cannot be stacked, and
              nothing heavy should sit on them.
            </p>
            <p className="font-semibold text-[#191919]">
              To help us estimate, send:
            </p>
            <ol className="space-y-2 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>A photo of each room or each large item</li>
              <li>The number of boxes</li>
              <li>Anything that cannot be laid on its side</li>
              <li>Anything you may need during the storage period</li>
            </ol>
            <p>
              We then suggest a size and explain what it is based on. If you can
              sell or give away a few bulky pieces, you may be able to take the
              next size down.
            </p>
          </div>
        </div>
      </section>

      {/* Preparing furniture for storage & An inventory for every item */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Preparing furniture for storage
                </h2>
              </div>
              <p>
                Preparation decides the condition in which your furniture comes
                back.
              </p>
              <p>
                <strong className="text-[#191919]">Clean everything.</strong>{" "}
                Crumbs attract insects, and sweat or spills become permanent
                marks after a few months.
              </p>
              <p>
                <strong className="text-[#191919]">Dry everything.</strong>{" "}
                Fridges, washing machines and garden furniture must be
                completely dry. Leave the fridge door slightly open.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Take apart what you can.
                </strong>{" "}
                Beds, tables and wardrobes store better as panels. The fittings
                stay in a labelled bag with each piece.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Use covers that breathe.
                </strong>{" "}
                Plastic film is fine for a short truck ride. For months in
                storage, wood and leather need cloth or a blanket next to the
                surface.
              </p>
              <p>
                <strong className="text-[#191919]">Do not store:</strong> food,
                plants, fuel, gas cylinders, chemicals, cash, jewellery,
                passports or anything illegal.
              </p>
              <p>
                Our crew can do the wrapping and dismantling, or you can prepare
                the furniture yourself. If you are moving the rest of the home
                too, our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                can handle both on the same day.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={wrappingImg}
                alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-8 border-t border-[#DFE1E4]">
            <div className="lg:col-span-5">
              <ContentImage
                src={inventoryImg}
                alt="A mover checks a list beside numbered boxes and wrapped chairs before they go into storage"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ClipboardIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  An inventory for every item
                </h2>
              </div>
              <p>
                Every box and every piece gets a number. The list shows the
                number, what it is, and any marks that were already there. You
                get a copy, and so do we.
              </p>
              <p>
                At the facility, heavy items stand on the floor or on pallets,
                boxes are stacked with the lightest on top, and mirrors stand
                upright. We leave a gap from the walls so that air can move.
                Things you may need soon go near the front. A storage facility
                works like a library: if the position is not written down, the
                item is hard to find.
              </p>
              <p>
                The list is also the easiest way to ask for something. Tell us
                &quot;number 14 and number 22&quot; and there is no need to
                search the whole unit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* From collection to return — Dark Band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <TruckIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
              From collection to return
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 list-decimal list-inside marker:font-bold marker:text-[#FFAD2B]">
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <strong className="text-white">List and dates.</strong> You send
              photos and tell us how long you expect to store.
            </li>
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <strong className="text-white">Quote.</strong> You see the cost of
              collection, wrapping, storage and return as separate lines.
            </li>
            <li className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <strong className="text-white">Collection.</strong> We wrap,
              number and load your furniture. The building may need a permit,
              just as for a normal move.
            </li>
            <li className="bg-[#242424] border border-[#333333] p-6">
              <strong className="text-white">Storage.</strong> The items are
              placed and checked against the list.
            </li>
            <li className="bg-[#242424] border border-[#333333] p-6">
              <strong className="text-white">Access.</strong> If you need
              something, tell us in advance and we arrange a visit in the
              facility&apos;s hours.
            </li>
            <li className="bg-[#242424] border border-[#333333] p-6">
              <strong className="text-white">Return.</strong> We deliver to the
              new address, rebuild the furniture and check the list with you.
            </li>
          </ol>

          <p className="border-l-4 border-[#FFAD2B] pl-4 text-white font-medium max-w-3xl">
            Try to give a few days&apos; notice before the return. At the end of
            the month, a week is safer.
          </p>
        </div>
      </section>

      {/* Costs, Coverage & Is storage the right choice */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  What furniture storage costs
                </h2>
              </div>
              <p>
                We quote each case, because the price depends on volume, time,
                wrapping and transport. Four questions help you compare storage
                quotes fairly:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Is collection and return included, or only the space?</li>
                <li>Is there a minimum period?</li>
                <li>What does an extra month cost if the dates move?</li>
                <li>Is there a charge for visiting your items?</li>
              </ul>
              <p>
                Ask for the answers in writing. We accept cash and company bank
                cheques.
              </p>
              <p className="font-semibold text-[#191919]">
                Message your list and dates to 054 707 0472, and we will price
                the collection, the space and the return.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                    <CompassIcon className="w-5 h-5" />
                  </span>
                  <h2 className="text-2xl font-bold text-[#191919]">
                    Storage for homes and offices across Dubai
                  </h2>
                </div>
                <p>
                  We collect from all parts of the city. Common starting points
                  are a <Link href="/villa-movers-in-dubai">villa move</Link>{" "}
                  with a late handover, or an{" "}
                  <Link href="/apartment-movers-in-dubai">apartment move</Link>{" "}
                  where the new building has not approved the date yet. Offices
                  often store desks and archive boxes during a fit-out, and our{" "}
                  <Link href="/office-movers-in-dubai">office movers</Link> plan
                  that as part of the move.
                </p>
                <p>
                  Collection from another emirate is possible too. It is quoted
                  together with the transport.
                </p>
              </div>

              <div className="bg-[#F2F2F2] border-l-4 border-[#191919] border border-[#DFE1E4] p-6 sm:p-8 space-y-3">
                <h2 className="text-2xl font-bold text-[#191919]">
                  Is storage the right choice for you?
                </h2>
                <p>
                  People store furniture for good reasons and for bad ones.
                  Storage is sensible when the need has an end. It is less
                  sensible for an old sofa that you do not really like. Add up
                  the likely cost for the whole period and compare it with the
                  price of replacing the item. Two years of storage for a cheap
                  table makes no sense.
                </p>
                <p>
                  Items with personal or real value are different. For those,
                  secure furniture storage with the right wrapping is usually
                  cheaper than regret.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about furniture storage
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can I visit my furniture whenever I want?"
              defaultOpen
            >
              <p>
                You can visit during the facility&apos;s access hours. Tell us
                beforehand, so that your items can be reached without moving
                everyone else&apos;s.
              </p>
            </FaqItem>
            <FaqItem question="What kind of furniture can I store?">
              <p>
                Beds, sofas, wardrobes, tables, chairs, desks, shelves,
                appliances and boxed household goods. Tell us about pianos,
                antiques and artwork, because they need special conditions.
              </p>
            </FaqItem>
            <FaqItem question="What is the longest I can store my things?">
              <p>
                There is no fixed limit from our side. Agree the period in the
                storage terms, and let us know before it ends if you want to
                extend.
              </p>
            </FaqItem>
            <FaqItem question="How is furniture protected while it is stored?">
              <p>
                By preparation first: clean, dry, wrapped and numbered. Then by
                the facility, which has cameras, climate control and fire
                protection.
              </p>
            </FaqItem>
            <FaqItem question="Which areas in Dubai do you collect from?">
              <p>
                All of them, including towers, villas and gated communities. We
                cover{" "}
                <Link href="/movers-and-packers-in-nad-al-sheba">
                  Nad Al Sheba
                </Link>
                , <Link href="/movers-and-packers-in-remraam">Remraam</Link>,{" "}
                <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link>,{" "}
                <Link href="/movers-and-packers-in-dubai-silicon-oasis">
                  Dubai Silicon Oasis
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-damac-hills-2">
                  Damac Hills 2
                </Link>
                , as well as the areas closer to the centre. If your area needs
                a moving permit, ask for it before you fix the collection date.
              </p>
            </FaqItem>
            <FaqItem question="Are my things covered by insurance in storage?">
              <p>
                Ask us for the storage terms before you sign. They explain what
                is covered, up to what value and what you need to declare.
              </p>
            </FaqItem>
            <FaqItem question="Can I store only one or two items?">
              <p>
                Yes. A single sofa or a few boxes is fine. The transport may
                cost more than the space, so ask for both figures.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Arrange furniture storage in Dubai"
        idPrefix="storage-quote"
        submitLabel="Ask for a storage quote"
      >
        <p>
          Send photos, your address and the dates to 054 707 0472, or{" "}
          <Link href="/contact-us">ask for a storage quote</Link>. We will
          suggest a size and explain the terms before you decide.
        </p>
      </QuoteSection>
    </>
  );
}
