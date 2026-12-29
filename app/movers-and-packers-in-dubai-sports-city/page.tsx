import Link from "next/link";
import heroImg from "@/public/images/dubai-sports-city-apartment-movers-canal.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import staircaseImg from "@/public/images/villa-staircase-furniture-carry.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  ApartmentIcon,
  VillaIcon,
  CalendarIcon,
  OfficeIcon,
  BoxIcon,
  TagIcon,
  StorageIcon,
  ClipboardIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Dubai Sports City | Flats & Villas",
  description:
    "Movers and packers in Dubai Sports City for canal-side flats, Victory Heights villas and small offices. Lift, match-day and permit advice inside.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city",
  ogImage:
    "https://newdoormoversandpackers.com/images/dubai-sports-city-apartment-movers-canal.webp",
  ogImageAlt:
    "Movers unload a bicycle and labelled boxes near a canal-side apartment tower in Dubai Sports City",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city",
      name: "Movers and Packers in Dubai Sports City | Flats & Villas",
      description:
        "Movers and packers in Dubai Sports City for canal-side flats, Victory Heights villas and small offices. Lift, match-day and permit advice inside.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/dubai-sports-city-apartment-movers-canal.webp",
        caption:
          "Movers unload a bicycle and labelled boxes near a canal-side apartment tower in Dubai Sports City",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#service",
      name: "Movers and Packers in Dubai Sports City",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city",
      description:
        "Movers and packers in Dubai Sports City for canal-side flats, Victory Heights villas and small offices. Lift, match-day and permit advice inside.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Dubai Sports City",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/dubai-sports-city-apartment-movers-canal.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#breadcrumb",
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
          name: "Movers and Packers in Dubai Sports City",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-dubai-sports-city#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do you need a no-objection letter from my landlord?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do not, but your building may. Ask security what they need before furniture leaves.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move only my gym equipment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Send the model names and photos, and both floors.",
          },
        },
        {
          "@type": "Question",
          name: "Do you cover Victory Heights townhouses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. All four clusters are covered, for villas and townhouses.",
          },
        },
        {
          "@type": "Question",
          name: "Can we move after 6pm?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only if the building or community permits it. Our crews can work in the evening.",
          },
        },
        {
          "@type": "Question",
          name: "How do you protect bicycles?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We cover the frame and the gears, turn the handlebar and tie the bike to the side of the truck. Take off lights and computers.",
          },
        },
        {
          "@type": "Question",
          name: "Is parking for the truck my responsibility?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Please ask security for a place. We help with the vehicle size and arrive at the agreed time.",
          },
        },
      ],
    },
  ],
};

export default function DubaiSportsCityMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Dubai Sports City"
        h1="Movers and Packers in Dubai Sports City for Flats, Villas and Offices"
        image={heroImg}
        imageAlt="Movers unload a bicycle and labelled boxes near a canal-side apartment tower in Dubai Sports City"
      >
        <p>
          Few places in Dubai have so many treadmills, bicycles and golf bags
          per building. NewDoor&apos;s movers and packers in Dubai Sports City
          are ready for them, and for the ordinary sofa and fridge that come
          along too.
        </p>
        <p className="font-semibold text-[#191919]">
          Call 054 707 0472 with your tower or villa cluster for a free quote.
        </p>
      </PageHero>

      {/* Two very different halves */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Two very different halves
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8">
              <p>
                <strong className="text-[#191919]">The apartment side</strong>{" "}
                has mid-rise towers with studios and one to three-bedroom flats.
                Canal Residence, Elite Sports Residence, Red Residence and
                Giovanni Boutique Suites are some of the names you will see. The
                lift and the loading area decide the day.
              </p>
            </div>
            <div className="bg-[#191919] text-[#D0D3D6] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8">
              <p>
                <strong className="text-white">Victory Heights</strong> is a
                gated golf community with more than a thousand villas and
                townhouses. There the gate, the driveway and the stairs matter.
              </p>
            </div>
          </div>

          <p className="max-w-4xl">
            There are also townhouses at Bloomingdale and family homes at
            Gallery Villas. Tell us which side you are on. &quot;Sports
            City&quot; alone could be a studio on the tenth floor or a
            six-bedroom villa.
          </p>
        </div>
      </section>

      {/* Apartment movers in Sports City + Moving a home gym */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ApartmentIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Apartment movers in Sports City
                </h2>
              </div>
              <p>
                Each tower is managed on its own, so rules differ even between
                two buildings that share a name. Apartment movers in Sports City
                need this information about yours:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>the tower number, not just the project name</li>
                <li>moving days and hours</li>
                <li>the service lift and how to reserve it</li>
                <li>where a truck can stop without blocking the ramp</li>
                <li>a no-objection letter or deposit, if required</li>
              </ul>
              <p>
                Get it at least a week before. If security asks for the
                crew&apos;s identity papers, we send copies in time.
              </p>
              <p>
                A normal one-bedroom flat with packed boxes takes about half a
                day. The most frequent delay is a lift that was promised to two
                families. Ask for a written confirmation with the time on it.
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

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-8 space-y-4 max-w-4xl">
            <h3 className="text-xl sm:text-2xl font-bold text-[#191919]">
              Moving a home gym
            </h3>
            <p>Treadmills, bikes and weights need a separate plan.</p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Unplug the treadmill an hour before we come. Fold it if the
                model allows it, and lock the deck.
              </li>
              <li>
                Take the weights off their bars. We spread them over many small
                boxes near the floor of the truck.
              </li>
              <li>
                Remove pedals from exercise bikes and keep them in a bag.
              </li>
              <li>Roll up mats and tie them.</li>
              <li>Tell us if any machine weighs more than 100 kilograms.</li>
            </ol>
            <p className="font-semibold text-[#191919]">
              Dumbbells in a large carton are the fastest way to break a carton,
              and sometimes a toe.
            </p>
          </div>
        </div>
      </section>

      {/* Villa movers in Victory Heights */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={staircaseImg}
              alt="Two movers carry a padded chest of drawers down a wide villa staircase covered with floor protection"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Victory Heights
              </h2>
            </div>
            <p>
              Victory Heights has four main clusters: Oliva, Calida, Estella and
              Esmeralda. Homes are Mediterranean or Spanish in style, with four
              to six bedrooms. The smaller ones have around 2,500 square feet
              and the largest many times that.
            </p>
            <p className="font-semibold text-[#191919]">
              Villa movers in Victory Heights should plan for:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">The gate.</strong> Ask
                community management for the current permit, hours and vehicle
                rules. We found no public version.
              </li>
              <li>
                <strong className="text-[#191919]">The carport.</strong> It
                usually fits one or two cars and is a good place for boxes.
              </li>
              <li>
                <strong className="text-[#191919]">Tiled stairs.</strong> They
                look beautiful and are slippery, so we cover them.
              </li>
              <li>
                <strong className="text-[#191919]">The golf side.</strong>{" "}
                Furniture never goes over the course, only by the street.
              </li>
            </ul>
            <p>
              For homes with five or six bedrooms we suggest two days. Read the{" "}
              <Link href="/villa-movers-in-dubai">villa page</Link> for a
              complete timetable.
            </p>
          </div>
        </div>
      </section>

      {/* Dark two-column band: Match days + Office movers */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Match days and event traffic
              </h2>
            </div>
            <p>
              The cricket stadium, the academies and the golf club bring
              visitors, mainly in the evening and at weekends in the cooler
              months. On those days, the roads near the stadium can be slow and
              street parking disappears.
            </p>
            <p>
              Before you confirm a date, check for a match or a tournament. If
              there is one, we start early and plan to be out before the crowd
              arrives. Hessa Street, Al Khail Road and Sheikh Mohammed bin Zayed
              Road are the main connections, and they do not all get busy at the
              same hour.
            </p>
          </div>

          <div className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-4 nd-prose-dark">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Office movers in Sports City
              </h2>
            </div>
            <p>
              Small companies, clinics, gyms and training centres rent space
              here. Office movers in Sports City often work in the hours between
              the last class and the first one of the next day.
            </p>
            <p>
              Give us a list with desks, reception furniture, lockers, mirrors,
              machines and stock. Wall mirrors are the item that people forget.
              They are glued or fixed with clips, and a glass company should
              remove them. We can then pack and move them. For computers and
              larger teams, see{" "}
              <Link href="/office-movers-in-dubai">office moving</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* House shifting for shared flats + Starting prices */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting for shared flats
              </h2>
            </div>
            <p>
              Friends who share an apartment rarely leave on the same day. House
              shifting for one room is a small job, but the building still sees
              it as a move. Follow these steps to avoid trouble with your
              flatmates:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Put a coloured sticker on everything that is yours, including
                kitchen items.
              </li>
              <li>Take a photo of the shared rooms before you leave.</li>
              <li>
                Ask the person on the tenancy contract to approve your exit.
              </li>
              <li>Book the lift for one hour, not half a day.</li>
            </ul>
            <p>
              We price single rooms by the item. A few pieces with some boxes
              may cost less than the studio price.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Starting prices in Dubai Sports City
              </h2>
            </div>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Home
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    From
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Studio
                  </td>
                  <td className="px-4 py-3.5">AED 683</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    One-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 998</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Two-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 1,418</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom flat
                  </td>
                  <td className="px-4 py-3.5">AED 2,048</td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Three-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 2,468</td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919]">
                    Five-bedroom villa
                  </td>
                  <td className="px-4 py-3.5">AED 3,308</td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              Prices include 5% VAT. Gym machines, full packing and long walks
              from the truck can add to these numbers. We list each item, so you
              can see what you pay for.
            </p>
            <p className="font-semibold text-[#191919]">
              Message your tower and floor to 054 707 0472 to get a price for
              your flat.
            </p>
          </div>
        </div>
      </section>

      {/* Storage + What is included */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Storage for athletes and everyone else
              </h2>
            </div>
            <p>
              Seasonal things take up space: snowboards for trips abroad, winter
              clothes, a second bicycle, camping gear. If the new flat is
              smaller, a partner facility can keep them. It has climate control,
              which is useful for wax, rubber and leather. You will find the
              steps on the{" "}
              <Link href="/furniture-storage-in-dubai">storage page</Link>.
            </p>
          </div>

          <div className="bg-white border-2 border-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What is included, and what is extra
              </h2>
            </div>
            <p>
              <strong className="text-[#191919]">Usually included:</strong>{" "}
              crew, truck, blankets, straps, loading, transport, unloading and
              placing.
            </p>
            <p>
              <strong className="text-[#191919]">Agreed in the quote:</strong>{" "}
              packing and materials, dismantling, rebuilding, TV mounting,
              curtain fitting, AC removal, unpacking and extra stops.
            </p>
            <p>
              <strong className="text-[#191919]">Not possible:</strong> gas
              cylinders, fuel, paint, pets and moves outside the UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Why people pick NewDoor */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why people pick NewDoor
              </h2>
            </div>
            <p>
              We have been moving people since 2012 and have our own crew and
              trucks. The company is licensed and insured. You can call at night
              after training and still speak to someone. There are plenty of
              movers in Dubai Sports City, so test them with one question: how
              will you get my treadmill into the lift?
            </p>
            <p>
              You can use the same moving company in Dubai Sports City for a
              studio, a villa in Victory Heights or a treatment room. Our house
              movers and furniture movers take small jobs too, and a relocation
              to another area is planned in the same call.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Dubai Sports City
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Do you need a no-objection letter from my landlord?"
              defaultOpen
            >
              <p>
                We do not, but your building may. Ask security what they need
                before furniture leaves.
              </p>
            </FaqItem>
            <FaqItem question="Can you move only my gym equipment?">
              <p>Yes. Send the model names and photos, and both floors.</p>
            </FaqItem>
            <FaqItem question="Do you cover Victory Heights townhouses?">
              <p>
                Yes. All four clusters are covered, for villas and townhouses.
              </p>
            </FaqItem>
            <FaqItem question="Can we move after 6pm?">
              <p>
                Only if the building or community permits it. Our crews can work
                in the evening.
              </p>
            </FaqItem>
            <FaqItem question="How do you protect bicycles?">
              <p>
                We cover the frame and the gears, turn the handlebar and tie the
                bike to the side of the truck. Take off lights and computers.
              </p>
            </FaqItem>
            <FaqItem question="Is parking for the truck my responsibility?">
              <p>
                Please ask security for a place. We help with the vehicle size
                and arrive at the agreed time.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Around Sports City */}
      <section className="py-10 md:py-12 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">
            Around Sports City
          </h2>
          <p>
            You can also book us in{" "}
            <Link href="/movers-and-packers-in-motor-city">Motor City</Link>,{" "}
            <Link href="/movers-and-packers-in-jvc">JVC</Link> and{" "}
            <Link href="/movers-and-packers-in-tilal-al-ghaf">
              Tilal Al Ghaf
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Start with movers and packers in Dubai Sports City"
        idPrefix="sports-city-quote"
        submitLabel="Send your Sports City details"
      >
        <p>
          Send the tower or cluster, the date and a list of heavy equipment to
          054 707 0472. If you prefer email or a form,{" "}
          <Link href="/contact-us">write to us here</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
