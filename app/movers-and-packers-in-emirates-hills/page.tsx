import Link from "next/link";
import heroImg from "@/public/images/emirates-hills-movers-villa-artwork.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  CalendarIcon,
  SofaIcon,
  SafeIcon,
  VillaIcon,
  ApartmentIcon,
  TagIcon,
  ShieldIcon,
  ClipboardIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Emirates Hills | Large Villas",
  description:
    "Movers and packers in Emirates Hills for large private villas. Multi-day packing, artwork and piano care, discreet crews and a free survey at home.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills",
  ogImage:
    "https://newdoormoversandpackers.com/images/emirates-hills-movers-villa-artwork.webp",
  ogImageAlt:
    "Two movers carry a large wrapped painting through the tall entrance hall of a private villa",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills",
      name: "Movers and Packers in Emirates Hills | Large Villas",
      description:
        "Movers and packers in Emirates Hills for large private villas. Multi-day packing, artwork and piano care, discreet crews and a free survey at home.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/emirates-hills-movers-villa-artwork.webp",
        caption:
          "Two movers carry a large wrapped painting through the tall entrance hall of a private villa",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#service",
      name: "Movers and Packers in Emirates Hills",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills",
      description:
        "Movers and packers in Emirates Hills for large private villas. Multi-day packing, artwork and piano care, discreet crews and a free survey at home.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Emirates Hills",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/emirates-hills-movers-villa-artwork.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#breadcrumb",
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
          name: "Movers and Packers in Emirates Hills",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-emirates-hills#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you help with a move abroad?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We work only inside the UAE. If you are leaving the country, we can move part of the home to storage or to another address here, while an international company handles the export.",
          },
        },
        {
          "@type": "Question",
          name: "Do you have storage for large furniture?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, through a partner facility with CCTV, climate control and fire protection. Give us the sizes, so that we can reserve enough space.",
          },
        },
        {
          "@type": "Question",
          name: "Do you supply the packing materials?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We bring boxes, blankets, film, corner guards and wardrobe boxes. Crates for special pieces are ordered after the survey.",
          },
        },
        {
          "@type": "Question",
          name: "Can the move be done quietly?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We can use unmarked wrapping, fewer trips and a crew that has been told about your privacy wishes. The hours still have to follow community rules.",
          },
        },
        {
          "@type": "Question",
          name: "How far ahead should we book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Allow four weeks for a large villa. It gives time for the survey, the permit, special packing and a calm schedule.",
          },
        },
      ],
    },
  ],
};

export default function EmiratesHillsMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Emirates Hills"
        h1="Movers and Packers in Emirates Hills for Large Private Villas"
        image={heroImg}
        imageAlt="Two movers carry a large wrapped painting through the tall entrance hall of a private villa"
      >
        <p>
          A home in Emirates Hills is not moved in a day. Plots run from about
          12,000 to 45,000 square feet, and the villas on them were often
          designed and furnished one room at a time. NewDoor&apos;s movers and
          packers in Emirates Hills treat the job as a project, with a survey, a
          room plan, a packing team and a schedule for each day.
        </p>
        <p className="font-semibold text-[#191919]">
          Call 054 707 0472 to arrange a private, free survey.
        </p>
      </PageHero>

      {/* What makes this community different */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              What makes this community different
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7">
              <p>
                <strong className="text-[#191919]">
                  Every villa is unique.
                </strong>{" "}
                There is no standard layout. One house has a lift, another a
                basement cinema, and a third a separate guest building. We
                cannot give a useful price from the number of bedrooms.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7">
              <p>
                <strong className="text-[#191919]">
                  The gates are controlled.
                </strong>{" "}
                Emirates Hills is gated, with security around the clock. Ask
                your community management what it needs for a move: permit,
                vehicle plates, crew names, hours and days. Rules for large
                trucks matter most, so ask about them directly.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-7">
              <p>
                <strong className="text-[#191919]">Privacy matters.</strong>{" "}
                Owners usually want fewer people in the house, no photos and no
                loud arrivals. Tell us your wishes at the survey, and the team
                leader will brief the crew.
              </p>
            </div>
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-7">
              <p>
                <strong className="text-[#191919]">
                  There are more people involved.
                </strong>{" "}
                House staff, a driver, a gardener, an interior designer and a
                family office may all have a say. Choose one person who can
                decide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Day-by-day plan (dark section) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Our villa movers in Emirates Hills: a day-by-day plan
              </h2>
            </div>
            <p>
              This is a typical shape for a large villa. The survey sets the
              real one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6 space-y-2.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Day 1: Survey
              </h3>
              <p>
                We walk through the house and grounds, measure large pieces, and
                note what needs a crate, a crane or a specialist. You mark what
                goes to the new home, to storage, to family or to be sold.
              </p>
            </div>

            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6 space-y-2.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Days 2 and 3: Packing
              </h3>
              <p>
                One team works upstairs and another works in the reception
                rooms. The kitchen is packed late. Each box is numbered by floor
                and room.
              </p>
            </div>

            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6 space-y-2.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Day 4: Dismantling and loading
              </h3>
              <p>
                Beds, wardrobes, long tables and lighting that has already been
                disconnected are taken apart and wrapped. Heavy furniture leaves
                first.
              </p>
            </div>

            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6 space-y-2.5">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Day 5: Placing and rebuilding
              </h3>
              <p>
                At the new house, one person stands at the door with the floor
                plan and directs every piece. Bedrooms are finished first, so
                the family can sleep there that night.
              </p>
            </div>

            <div className="bg-[#242424] border-l-4 border-[#FFAD2B] p-6 space-y-2.5 md:col-span-2 lg:col-span-2">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Day 6: Unpacking and checks
              </h3>
              <p>
                If you ask for it, we unpack, take the materials away and go
                through the list with you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How we protect luxury furniture */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How we protect luxury furniture
              </h2>
            </div>
            <p>
              Expensive pieces are not always the most fragile, but they are the
              hardest to replace.
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Item
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Our approach
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Paintings and mirrors
                  </td>
                  <td className="px-4 py-3.5">
                    Corner protection, padding, carried and stored upright
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Marble and onyx tables
                  </td>
                  <td className="px-4 py-3.5">
                    Top separated from base, moved on its edge
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Chandeliers
                  </td>
                  <td className="px-4 py-3.5">
                    Taken down by a qualified electrician first, then packed in
                    parts
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Carved or gilded wood
                  </td>
                  <td className="px-4 py-3.5">
                    Soft cloth against the surface, no tape near the finish
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Silk and velvet seating
                  </td>
                  <td className="px-4 py-3.5">
                    Breathable cover first, never plastic directly on fabric
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Carpets
                  </td>
                  <td className="px-4 py-3.5">
                    Vacuumed, rolled with the pile inside, wrapped
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Wine and perfume
                  </td>
                  <td className="px-4 py-3.5">
                    Kept cool, moved by you or at the coolest hour
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Outdoor kitchens and statues
                  </td>
                  <td className="px-4 py-3.5">
                    Checked for fixings, weight and lifting points
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Photograph important pieces before we wrap them, and give us a
              list with approximate values. NewDoor has its own trade licence
              and insurance. For very high values, ask in advance if you should
              arrange extra cover.
            </p>
          </div>

          <div className="lg:col-span-4 lg:pt-14">
            <ContentImage
              src={sofaWrapImg}
              alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 34vw"
            />
          </div>
        </div>
      </section>

      {/* Pianos/safes + Grounds/pool/garage */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <SafeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Pianos, safes and other heavy items
              </h2>
            </div>
            <p>
              Many homes here have a grand piano, a gym and at least one steel
              safe. They need different people and tools, and they should not be
              squeezed in between boxes.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Our <Link href="/piano-movers-in-dubai">piano movers</Link>{" "}
                remove the legs and move the body on a padded board.
              </li>
              <li>
                Our <Link href="/safe-movers-in-dubai">safe movers</Link> check
                the weight, the floor and the route, and use winches or a crane
                if necessary.
              </li>
              <li>
                Gym machines are taken apart where the maker allows it.
              </li>
            </ul>
            <p>
              We schedule these on a separate half day when the house is calm.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The grounds, the pool and the garage
              </h2>
            </div>
            <p>
              Outdoor items can fill a truck on their own. Sun loungers, sofas,
              planters, umbrellas with stone bases, golf equipment and
              children&apos;s play sets should all be on the survey list.
            </p>
            <p className="font-semibold text-[#191919]">
              A few points to settle early:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Pool equipment and chemicals stay with your pool company.
              </li>
              <li>Mature trees need a landscaper and a crane.</li>
              <li>
                Cars, golf carts and motorbikes are moved by specialist
                carriers, not in a furniture truck.
              </li>
              <li>Fuel must be removed from garden machines.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Moving from Emirates Hills to an apartment */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 max-w-4xl space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving from Emirates Hills to an apartment
              </h2>
            </div>
            <p>
              Some families leave a villa for a serviced residence or a
              penthouse. It is a smaller home with stricter rules. A six-metre
              sofa and a twelve-seat table may not reach the flat at all.
              Measure the service lift before you decide what to keep, and ask
              the tower for its hours. Our{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
              page lists the right questions.
            </p>
            <p>
              Pieces you want to keep but cannot use can go to
              climate-controlled{" "}
              <Link href="/furniture-storage-in-dubai">furniture storage</Link>{" "}
              with our partner.
            </p>
          </div>
        </div>
      </section>

      {/* Cost + Choosing a moving company */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What does a villa move here cost?
              </h2>
            </div>
            <p>
              Our published starting price for a five-bedroom villa in Dubai is
              AED 3,308. Prices include 5% VAT. A large Emirates Hills villa
              with full packing, art and garden furniture will be well above
              that, because it takes more people over more days.
            </p>
            <p className="font-semibold text-[#191919]">
              The quote you receive after the survey shows:
            </p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>the number of crew members and days</li>
              <li>
                the number and type of trucks, with partner vehicles marked
              </li>
              <li>packing materials and special crates</li>
              <li>piano, safe or crane work as separate lines</li>
              <li>unpacking and fitting work, if you want it</li>
            </ul>
            <p>
              You can remove or change any line. We would rather have a clear
              conversation about cost before the move than a difficult one after
              it.
            </p>
            <p className="font-semibold text-[#191919]">
              Call 054 707 0472 when you are ready to choose a survey time.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Choosing a moving company in Emirates Hills
              </h2>
            </div>
            <p>
              Meet the person who will lead the job. Ask them to describe how
              they would carry your most difficult piece out of the house.
              Listen for the route, the protection and the number of people.
              General promises are easy, and details are not.
            </p>
            <p>
              Then check the basics: trade licence, insurance, address and a
              written quote. NewDoor has moved homes in Dubai since 2012. We are
              a team of more than ten, not a company with hundreds of vans, so
              you will know who is in your house. Ask how the crew has been
              trained to handle your type of furniture, and ask for one team
              leader for the whole project.
            </p>
            <p>
              For the standard steps of a villa relocation, such as community
              permits, stairs and summer heat, see our{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link> guide.
            </p>
            <p>
              Professional movers for a home of this size should offer more than
              transport. Our house movers can also deliver selected furniture to
              a second address or a family office on the same schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Advice for house managers and assistants */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ClipboardIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Advice for house managers and assistants
            </h2>
          </div>
          <p>
            If you are arranging the move for the owner, this list will save you
            phone calls.
          </p>
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8">
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Send the community&apos;s moving rules to us in one message.
              </li>
              <li>Mark rooms the crew must not enter.</li>
              <li>
                Keep keys, remote controls and gate cards in one labelled box.
              </li>
              <li>Take meter readings and photos on the last day.</li>
              <li>Tell regular suppliers about the new address.</li>
              <li>Arrange lunch and rest space for staff on both sites.</li>
              <li>
                Keep a list of what goes in the family&apos;s cars: jewellery,
                passports, medicine, laptops.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Emirates Hills
          </h2>
          <div className="space-y-3">
            <FaqItem question="Can you help with a move abroad?" defaultOpen>
              <p>
                We work only inside the UAE. If you are leaving the country, we
                can move part of the home to storage or to another address here,
                while an international company handles the export.
              </p>
            </FaqItem>
            <FaqItem question="Do you have storage for large furniture?">
              <p>
                Yes, through a partner facility with CCTV, climate control and
                fire protection. Give us the sizes, so that we can reserve
                enough space.
              </p>
            </FaqItem>
            <FaqItem question="Do you supply the packing materials?">
              <p>
                Yes. We bring boxes, blankets, film, corner guards and wardrobe
                boxes. Crates for special pieces are ordered after the survey.
              </p>
            </FaqItem>
            <FaqItem question="Can the move be done quietly?">
              <p>
                Yes. We can use unmarked wrapping, fewer trips and a crew that
                has been told about your privacy wishes. The hours still have to
                follow community rules.
              </p>
            </FaqItem>
            <FaqItem question="How far ahead should we book?">
              <p>
                Allow four weeks for a large villa. It gives time for the
                survey, the permit, special packing and a calm schedule.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Arrange a survey with movers and packers in Emirates Hills"
        idPrefix="emirates-hills-quote"
        submitLabel="Request a private survey"
      >
        <p>
          Call or WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">request a private survey</Link>. Tell us your
          preferred time and who will meet us at the gate.
        </p>
      </QuoteSection>
    </>
  );
}
