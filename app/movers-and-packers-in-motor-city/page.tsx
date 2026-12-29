import Link from "next/link";
import heroImg from "@/public/images/motor-city-uptown-apartment-movers-street.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import officeImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  TruckIcon,
  ApartmentIcon,
  VillaIcon,
  ClipboardIcon,
  OfficeIcon,
  CalendarIcon,
  SofaIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Motor City | Uptown & Green Homes",
  description:
    "Movers and packers in Motor City for Uptown flats, Green Community villas and offices. Narrow streets, lifts and prices explained. Free quote.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city",
  ogImage:
    "https://newdoormoversandpackers.com/images/motor-city-uptown-apartment-movers-street.webp",
  ogImageAlt:
    "Movers wheel a wrapped bookcase along a paved street between low-rise apartment blocks in Uptown Motor City",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city",
      name: "Movers and Packers in Motor City | Uptown & Green Homes",
      description:
        "Movers and packers in Motor City for Uptown flats, Green Community villas and offices. Narrow streets, lifts and prices explained. Free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/motor-city-uptown-apartment-movers-street.webp",
        caption:
          "Movers wheel a wrapped bookcase along a paved street between low-rise apartment blocks in Uptown Motor City",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#service",
      name: "Movers and Packers in Motor City",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city",
      description:
        "Movers and packers in Motor City for Uptown flats, Green Community villas and offices. Narrow streets, lifts and prices explained. Free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Motor City",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/motor-city-uptown-apartment-movers-street.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#breadcrumb",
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
          name: "Movers and Packers in Motor City",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-motor-city#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can your truck stop in front of Uptown buildings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes. If not, we use a nearby bay and trolleys, or a smaller vehicle from a partner.",
          },
        },
        {
          "@type": "Question",
          name: "Do you know the building names?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A name alone is not enough, because several blocks can share it. Send a pin with the block number and entrance.",
          },
        },
        {
          "@type": "Question",
          name: "Is a Saturday possible?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on your building. Weekends are popular, so ask for the lift two weeks ahead.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move plants from terraces?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, in pots. Water them two days before, and trim long branches.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work in Studio City too?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is next to Motor City and has similar apartment buildings and offices.",
          },
        },
        {
          "@type": "Question",
          name: "How do you price a four-bedroom flat?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "After a free visit. These flats differ too much in contents for a fair fixed price.",
          },
        },
      ],
    },
  ],
};

export default function MotorCityMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Motor City"
        h1="Movers and Packers in Motor City for Uptown Flats and Green Community Villas"
        image={heroImg}
        imageAlt="Movers wheel a wrapped bookcase along a paved street between low-rise apartment blocks in Uptown Motor City"
      >
        <p>
          Motor City was built to feel like a small town. It has low buildings,
          paved streets, shops under the flats and children on bicycles.
          NewDoor&apos;s movers and packers in Motor City choose a vehicle that
          suits those streets, because the wrong truck can block a whole corner.
        </p>
        <p className="font-semibold text-white">
          For a quote, call 054 707 0472 or send a video on WhatsApp.
        </p>
      </PageHero>

      {/* Uptown or Green Community? */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Uptown or Green Community?
              </h2>
            </div>
            <p>
              Most people who write to us say only &quot;Motor City&quot;. The
              next question is always which part.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">Uptown Motor City</strong>{" "}
                has low-rise apartment buildings around parks and shops. Flats
                go from studios to four bedrooms, and many are larger than the
                Dubai average.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6">
              <p>
                <strong className="text-[#191919]">
                  Green Community Motor City
                </strong>{" "}
                has villas, townhouses, bungalows and terraced apartments in a
                leafy setting on the south-western side.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-[#191919]">The business side</strong>{" "}
                has office towers, showrooms and workshops.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            Sherlock House, Dickens Circus and similar building names sound like
            a novel, and there can be several numbered blocks under one name.
            Send both the name and the number.
          </p>
        </div>
      </section>

      {/* Movers in Uptown Motor City */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Movers in Uptown Motor City: small streets, big flats
              </h2>
            </div>
            <p>
              Movers in Uptown Motor City face an unusual mix. The flats are
              generous, so there is a lot of furniture, but the streets are
              narrow and become busy at school time and in the evening.
            </p>
            <p className="font-semibold text-[#191919]">Our approach:</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Visit the street, or look at your photos, and pick the corner
                where a truck can stand.
              </li>
              <li>
                Use a smaller vehicle if the corner is too tight, and make a
                second trip.
              </li>
              <li>
                Avoid the hours when parents are driving to the schools.
              </li>
              <li>
                Bring a platform trolley with rubber wheels, since paved stones
                shake furniture on hard ones.
              </li>
              <li>
                Keep shop entrances and prams in mind. The pavement must stay
                open.
              </li>
            </ol>
            <p>
              Ask your building about the lift, the padded walls and the hours.
              Low-rise blocks often have just one lift, and the stairs may be
              quicker for small boxes from the first floor.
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

      {/* Apartment movers + Villa movers */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in Motor City: what to prepare
              </h2>
            </div>
            <p>
              Apartment movers in Motor City often find two things in a family
              flat: a large balcony with furniture, and a storage room full of
              history. Clear both before the visit, or at least show them to us.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Measure sofas and dining tables against the lift, not against
                the front door.
              </li>
              <li>
                Take pictures off the walls, and fill a small bag with the
                hooks.
              </li>
              <li>Defrost the freezer the day before.</li>
              <li>
                Give your parking card and gate remote to the person who hands
                over the flat.
              </li>
            </ul>
            <p>
              A studio starts from AED 683. One bedroom starts from AED 998, two
              from AED 1,418 and three from AED 2,048. For four bedrooms, please
              ask for a visit. The page about{" "}
              <Link href="/apartment-movers-in-dubai">apartment moves</Link> has
              further tips.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Motor City: the Green Community
              </h2>
            </div>
            <p>
              The villas have three to five bedrooms, a garden, a terrace and a
              covered garage. Listings range from about 2,580 to almost 10,000
              square feet. Trees are older here than in most of new Dubai, and
              that is lovely until a branch hangs over the place where the truck
              should stand.
            </p>
            <p className="font-semibold text-[#191919]">
              Villa movers in Motor City should check:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>branches and cables above the street</li>
              <li>the slope and width of the driveway</li>
              <li>the garden gate, if furniture leaves that way</li>
              <li>rooms on half levels, which some layouts have</li>
              <li>
                the bungalow or terrace door, often wider than the main one
              </li>
            </ul>
            <p>
              A three-bedroom villa move starts from AED 2,468. Prices include
              5% VAT. See <Link href="/villa-movers-in-dubai">villa movers</Link>{" "}
              for larger homes.
            </p>
            <p className="font-semibold text-[#191919]">
              Ask for your quote on 054 707 0472, and mention which side of
              Motor City you live on.
            </p>
          </div>
        </div>
      </section>

      {/* Dark band: Do I need permission? */}
      <section className="py-12 md:py-16 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ClipboardIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Do I need permission?
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 border-l-4 border-[#FFAD2B] pl-5 sm:pl-6">
            <p>
              For most homes here, some approval is needed from the building or
              the community management. We could not confirm the current steps
              from a public source, so ask your landlord, the building office or
              the Green Community team for the form, the hours and the papers.
            </p>
            <p>
              A good question to ask is: &quot;What will the guard want to see
              at the gate?&quot; The answer is usually more useful than a long
              policy. Send it to us, and we will match the documents to it.
            </p>
          </div>
        </div>
      </section>

      {/* Office movers in Motor City */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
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
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Office movers in Motor City
              </h2>
            </div>
            <p>
              Showrooms, design offices, clinics and small trading companies
              work here. Office movers in Motor City can come after closing
              time, pack the desks and have the team working again the next day.
            </p>
            <p className="font-semibold text-[#191919]">
              Special cases to tell us about:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">
                  Display furniture and glass counters
                </strong>{" "}
                need boards and a team of four.
              </li>
              <li>
                <strong className="text-[#191919]">Car parts and tools</strong>{" "}
                are heavier than they look. Use small boxes. No oil, fuel or
                batteries.
              </li>
              <li>
                <strong className="text-[#191919]">Reception desks</strong> are
                often built in the room. Find the original fitter, or let us
                look at the joints.
              </li>
              <li>
                <strong className="text-[#191919]">Archives</strong> should be
                listed and sealed before we arrive.
              </li>
            </ul>
            <p>
              More about floor plans and IT is on our{" "}
              <Link href="/office-movers-in-dubai">office page</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* House shifting with school-age children */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting with school-age children
              </h2>
            </div>
            <p>
              Many families choose this area for the schools and parks nearby.
              House shifting in term time works better with a small plan:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-[#191919]">Two weeks before:</strong>{" "}
                tell the school and the bus company.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-[#191919]">One week before:</strong> let
                each child pack one box and draw on it.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-[#191919]">The day before:</strong> put
                uniforms, bags, books and lunch boxes in the car.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-5">
              <p>
                <strong className="text-[#191919]">The day itself:</strong> do
                the move while they are in class.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-5">
              <p>
                <strong className="text-[#191919]">That evening:</strong> beds,
                a lamp and a familiar blanket. Everything else can wait.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            If you are only changing buildings inside Motor City, walk the way
            to school from the new place at the weekend. It turns the move into
            a small adventure.
          </p>
        </div>
      </section>

      {/* Furniture, storage and the rest + Getting here with a truck */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SofaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Furniture, storage and the rest
              </h2>
            </div>
            <p>
              You may not need a whole move. Our{" "}
              <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
              can collect one bookcase, one bed or a piano stool. If you are
              going abroad for a year, a partner&apos;s{" "}
              <Link href="/furniture-storage-in-dubai">storage facility</Link>{" "}
              can hold the flat&apos;s contents with climate control and CCTV.
              We do not ship goods outside the country, but we can keep them
              here for you until you return.
            </p>
            <p>
              Packing materials, AC removal, TV mounting, curtain fitting and
              unpacking are optional. Each one is a line in the quote.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Getting here with a truck
              </h2>
            </div>
            <p>
              Motor City is beside Sheikh Mohammed bin Zayed Road, with Hessa
              Street close to the Green Community. Both have heavy traffic at
              rush hour. We aim to pass them before seven or in the middle of
              the morning.
            </p>
            <p>
              If there is an event at the Autodrome, roads and noise levels
              change. Check the calendar if your move is on a weekend.
            </p>
          </div>
        </div>
      </section>

      {/* Dark callout: Why NewDoor */}
      <section className="py-12 md:py-16 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl border-l-4 border-[#FFAD2B] pl-5 sm:pl-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Why NewDoor
              </h2>
            </div>
            <p>
              Movers in Motor City are easy to find. A crew that asks about the
              corner, the tree and the school run is less common. NewDoor is
              based in Al Quoz and has worked across Dubai since 2012, with its
              own people and vehicles, a trade licence and insurance. Site
              visits and quotes are free.
            </p>
            <p>
              One moving company in Motor City can cover the flat, the villa and
              the shop downstairs. Our house movers and local movers work with
              the same checklists, so a relocation from Uptown to the Green
              Community needs only one phone call.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Motor City
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can your truck stop in front of Uptown buildings?"
              defaultOpen
            >
              <p>
                Sometimes. If not, we use a nearby bay and trolleys, or a
                smaller vehicle from a partner.
              </p>
            </FaqItem>
            <FaqItem question="Do you know the building names?">
              <p>
                A name alone is not enough, because several blocks can share it.
                Send a pin with the block number and entrance.
              </p>
            </FaqItem>
            <FaqItem question="Is a Saturday possible?">
              <p>
                It depends on your building. Weekends are popular, so ask for
                the lift two weeks ahead.
              </p>
            </FaqItem>
            <FaqItem question="Do you move plants from terraces?">
              <p>
                Yes, in pots. Water them two days before, and trim long
                branches.
              </p>
            </FaqItem>
            <FaqItem question="Do you work in Studio City too?">
              <p>
                Yes. It is next to Motor City and has similar apartment
                buildings and offices.
              </p>
            </FaqItem>
            <FaqItem question="How do you price a four-bedroom flat?">
              <p>
                After a free visit. These flats differ too much in contents for
                a fair fixed price.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Next to Motor City */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Next to Motor City
          </h2>
          <p>
            We also work in{" "}
            <Link href="/movers-and-packers-in-arjan">Arjan</Link>,{" "}
            <Link href="/movers-and-packers-in-dubai-sports-city">
              Dubai Sports City
            </Link>{" "}
            and{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Meet movers and packers in Motor City"
        idPrefix="motor-city-quote"
        submitLabel="Ask for a visit by form"
      >
        <p>
          Tell us Uptown, Green Community or office, and which day suits you.
          Reach us on 054 707 0472 or{" "}
          <Link href="/contact-us">ask for a visit by form</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
