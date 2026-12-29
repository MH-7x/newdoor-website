import Link from "next/link";
import heroImg from "@/public/images/business-bay-movers-canal-tower.webp";
import officeImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ClipboardIcon,
  ApartmentIcon,
  OfficeIcon,
  SofaIcon,
  VillaIcon,
  TagIcon,
  ShieldIcon,
  CheckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Business Bay | Homes & Offices",
  description:
    "Movers and packers in Business Bay for studios, apartments and offices. Tips on loading bays, busy lifts and truck hours, plus a free moving quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay",
  ogImage:
    "https://newdoormoversandpackers.com/images/business-bay-movers-canal-tower.webp",
  ogImageAlt:
    "Movers push a trolley of office crates into a glass tower beside the canal in Business Bay",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay",
      name: "Movers and Packers in Business Bay | Homes & Offices",
      description:
        "Movers and packers in Business Bay for studios, apartments and offices. Tips on loading bays, busy lifts and truck hours, plus a free moving quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/business-bay-movers-canal-tower.webp",
        caption:
          "Movers push a trolley of office crates into a glass tower beside the canal in Business Bay",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#service",
      name: "Movers and Packers in Business Bay",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay",
      description:
        "Movers and packers in Business Bay for studios, apartments and offices. Tips on loading bays, busy lifts and truck hours, plus a free moving quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Business Bay",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/business-bay-movers-canal-tower.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#breadcrumb",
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
          name: "Movers and Packers in Business Bay",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-business-bay#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How experienced are your crews with towers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NewDoor has been moving homes and offices in Dubai since 2012. Tell us the tower, and the team leader will go through the lift, the bay and the route with you.",
          },
        },
        {
          "@type": "Question",
          name: "Do you also clean or repair the flat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No, we do not offer cleaning or handyman work. We do mount TVs, fit curtains and remove AC units as part of a move.",
          },
        },
        {
          "@type": "Question",
          name: "How do I report damage?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Show it to the team leader before the crew leaves, take photos, and send them to our WhatsApp number. We will explain the next step under our cover.",
          },
        },
        {
          "@type": "Question",
          name: "Do packers pack clothes too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Clothes go into clean boxes or stay on hangers in a tall box. You can also leave light clothes in soft bags and carry them yourself.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move me at night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, when your building allows it. Some towers prefer night moves for offices, but limit noise for homes.",
          },
        },
      ],
    },
  ],
};

export default function BusinessBayMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Business Bay"
        h1="Movers and Packers in Business Bay for Flats, Studios and Offices"
        image={heroImg}
        imageAlt="Movers push a trolley of office crates into a glass tower beside the canal in Business Bay"
      >
        <p>
          In Business Bay, a family moving into a one-bedroom flat may share the
          loading bay with a company moving forty desks. The towers are full,
          the streets are busy, and the lift slot is worth more than the truck.
          NewDoor&apos;s movers and packers in Business Bay build the job around
          that slot.
        </p>
        <p className="font-semibold text-white">
          Call 054 707 0472 with your tower name and floor.
        </p>
      </PageHero>

      {/* Before you book: loading bay, lift and hours */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Before you book: loading bay, lift and hours
              </h2>
            </div>
            <p>
              Every tower has its own management and its own rules. Get these
              four answers in writing:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>the days and hours when moves are allowed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>how to book the service lift, and for how long</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>the height limit of the loading bay</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-5 h-5 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-1">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span>the papers needed for the truck and the crew</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4">
            <p>
              Then think about the road. Sheikh Zayed Road has been closed to
              lorries from 6am to 10pm since October 2026, and Business Bay sits
              right beside it. We look for another route or work at a different
              hour. Night moves are possible with our crews if the tower agrees.
            </p>
            <p>
              The streets around the canal have paid parking and limited space.
              If the bay is taken, a truck cannot simply wait outside.
            </p>
          </div>
        </div>
      </section>

      {/* Studio movers & Apartment relocation */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Studio movers in Business Bay
              </h2>
            </div>
            <p>
              Studios are the quickest jobs here. A well-packed studio can be
              loaded in one lift slot. The usual surprise is furniture that was
              built inside the flat: a wall bed, a tall shelf, or a sofa that
              came up in pieces. Tell us if you remember the delivery being
              difficult.
            </p>
            <p className="font-semibold text-[#191919]">
              Studio moves start from AED 683. Prices include 5% VAT.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment relocation
              </h2>
            </div>
            <p>
              One to three-bedroom flats need two things: a dismantling plan and
              a count of the lift loads. We take beds and wardrobes apart before
              the slot begins, so that the lift is used only for moving.
            </p>
            <p>
              Canal-view flats often have glass dining tables, large screens and
              balcony furniture. Bring the balcony items inside the day before,
              since wind picks up between the towers. Our{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link> page
              lists prices and packing advice.
            </p>
          </div>
        </div>
      </section>

      {/* Office movers in Business Bay (with office-desks-packed-for-move-dubai.webp) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={officeImg}
              alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Office movers in Business Bay
              </h2>
            </div>
            <p>
              For a company, the cost of a move is mostly lost working time. We
              suggest three habits:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>Number every desk, screen and crate from the floor plan.</li>
              <li>Book both towers for the same evening or weekend.</li>
              <li>
                Have the internet working at the new office before the desks
                arrive.
              </li>
            </ol>
            <p>
              Confidential files travel in sealed boxes with codes, not names.
              For server cabinets, clinics and large teams, see the full{" "}
              <Link href="/office-movers-in-dubai">office movers</Link> plan.
            </p>
          </div>
        </div>
      </section>

      {/* Furniture shifting + Moving from Business Bay to a villa */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Furniture shifting for one or two items
              </h2>
            </div>
            <p>
              You may only need a sofa taken to a friend&apos;s tower or a desk
              brought from a shop. Furniture shifting is booked by the item.
              Send photos, sizes and both floors, and our{" "}
              <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
              will quote for that alone. Remember that your tower may ask for a
              permit even for a single sofa.
            </p>
            <p>
              Moving between two towers on the same street? It still takes two
              lift bookings and two loading bays. Ask for slots with a gap of
              about an hour, so that a delay at the first building does not cost
              you the second one.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving from Business Bay to a villa
              </h2>
            </div>
            <p>
              People often leave a tower here for a townhouse or a villa. The
              furniture looks small in the new rooms, and there is suddenly a
              garden. Our house movers can pack the flat, and our{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link> can advise
              on the gate, the community permit and the stairs at the other end.
            </p>
          </div>
        </div>
      </section>

      {/* Affordable moves (Dark band) + Why call NewDoor? */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Affordable moves without the usual shortcuts
              </h2>
            </div>
            <p>
              Cheap movers in a tower district can become expensive if they miss
              the lift slot. A few ways to keep the price down honestly:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Pack everything small before the crew arrives.</li>
              <li>Choose a weekday slot in the middle of the month.</li>
              <li>Ask for the longest lift booking your tower offers.</li>
              <li>Give away what will not fit the new flat.</li>
            </ul>
            <p>
              Read more about{" "}
              <Link href="/cheap-movers-and-packers-in-dubai">
                keeping a move cheap
              </Link>
              .
            </p>
            <p className="font-semibold text-white">
              Already have your lift slot? Message the time to 054 707 0472 and
              ask for a price that fits it.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#242424] border border-[#333333] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Why call NewDoor?
              </h2>
            </div>
            <p>
              A moving company in Business Bay should not need a long speech. It
              needs the right truck height, the correct papers and enough hands
              for the slot. We come from nearby Al Quoz, have worked in Dubai
              since 2012, and hold a trade licence and insurance. When you
              compare movers in Business Bay, ask who will stand at the lift and
              who will stand at the truck. A job with nobody at one end is a
              slow job.
            </p>
            <p>
              We also cover{" "}
              <Link href="/movers-and-packers-in-burj-khalifa">
                Burj Khalifa and Downtown
              </Link>{" "}
              next door, as well as{" "}
              <Link href="/movers-and-packers-in-jumeirah">
                Jumeirah 1, 2 and 3
              </Link>
              , <Link href="/movers-and-packers-in-la-mer">La Mer</Link> and{" "}
              <Link href="/movers-and-packers-in-nad-al-sheba">
                Nad Al Sheba
              </Link>
              .
            </p>
            <p>
              A few customers ask us for professional movers in Business Bay but
              only need part of the job done. That is fine. Moving services can
              be booked separately, and storage with a partner is possible if
              your next lease starts later.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Business Bay
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="How experienced are your crews with towers?"
              defaultOpen
            >
              <p>
                NewDoor has been moving homes and offices in Dubai since 2012.
                Tell us the tower, and the team leader will go through the lift,
                the bay and the route with you.
              </p>
            </FaqItem>
            <FaqItem question="Do you also clean or repair the flat?">
              <p>
                No, we do not offer cleaning or handyman work. We do mount TVs,
                fit curtains and remove AC units as part of a move.
              </p>
            </FaqItem>
            <FaqItem question="How do I report damage?">
              <p>
                Show it to the team leader before the crew leaves, take photos,
                and send them to our WhatsApp number. We will explain the next
                step under our cover.
              </p>
            </FaqItem>
            <FaqItem question="Do packers pack clothes too?">
              <p>
                Yes. Clothes go into clean boxes or stay on hangers in a tall
                box. You can also leave light clothes in soft bags and carry
                them yourself.
              </p>
            </FaqItem>
            <FaqItem question="Can you move me at night?">
              <p>
                Yes, when your building allows it. Some towers prefer night
                moves for offices, but limit noise for homes.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Get a quote from movers and packers in Business Bay"
        idPrefix="business-bay-quote"
        submitLabel="Use the moving form"
      >
        <p>
          Send the tower, the floor, the lift rules and your date. Call or
          WhatsApp 054 707 0472, or{" "}
          <Link href="/contact-us">use the moving form</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
