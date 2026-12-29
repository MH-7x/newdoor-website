import Link from "next/link";
import heroImg from "@/public/images/al-sufouh-compound-villa-movers.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  MapPinIcon,
  VillaIcon,
  ClipboardIcon,
  ApartmentIcon,
  ClockIcon,
  ShieldIcon,
  TruckIcon,
  BoxIcon,
  OfficeIcon,
  CompassIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Sufouh | Villas & Apartments",
  description:
    "Movers and packers in Al Sufouh 1 and 2 for villas, compounds and flats. Help with urgent moves, tram-side roads and building rules. Free quotes.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-sufouh-compound-villa-movers.webp",
  ogImageAlt:
    "Movers load a wrapped console table outside a compound villa shaded by palms in Al Sufouh, Dubai",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh",
      name: "Movers and Packers in Al Sufouh | Villas & Apartments",
      description:
        "Movers and packers in Al Sufouh 1 and 2 for villas, compounds and flats. Help with urgent moves, tram-side roads and building rules. Free quotes.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-sufouh-compound-villa-movers.webp",
        caption:
          "Movers load a wrapped console table outside a compound villa shaded by palms in Al Sufouh, Dubai",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#service",
      name: "Movers and Packers in Al Sufouh",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh",
      description:
        "Movers and packers in Al Sufouh 1 and 2 for villas, compounds and flats. Help with urgent moves, tram-side roads and building rules. Free quotes.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Sufouh",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-sufouh-compound-villa-movers.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#breadcrumb",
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
          name: "Movers and Packers in Al Sufouh",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-sufouh#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How quickly can you come in an emergency?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It depends on where our crews are. Call and we will give you an honest time, even if the answer is tomorrow.",
          },
        },
        {
          "@type": "Question",
          name: "Do you serve residents of both districts?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, Al Sufouh 1 and Al Sufouh 2, including villas, townhouses and flats.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move me to the Palm?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. It is a short trip with a different permit. Read our Palm Jumeirah page first.",
          },
        },
        {
          "@type": "Question",
          name: "Can one mover supervise if I am at work?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The team leader can send photos during the day. Someone you trust should still be present for the keys and the final check.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move furniture for hotels and serviced flats?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Small jobs, yes. Send the number of rooms and the working hours allowed.",
          },
        },
        {
          "@type": "Question",
          name: "Will you bring boxes before the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, boxes and tape can be delivered earlier if you want to pack in the evenings.",
          },
        },
      ],
    },
  ],
};

export default function AlSufouhMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Al Sufouh"
        h1="Movers and Packers in Al Sufouh for Villas and Apartments"
        image={heroImg}
        imageAlt="Movers load a wrapped console table outside a compound villa shaded by palms in Al Sufouh, Dubai"
      >
        <p>
          Al Sufouh sits between the beach, the business parks and the road to
          the Palm. That is why people like it, and also why a truck can lose
          half an hour within two kilometres. NewDoor&apos;s movers and packers
          in Al Sufouh pick the hour first and the vehicle second.
        </p>
        <p className="font-semibold text-[#191919]">
          Tell us your building or compound on 054 707 0472 and ask for a free
          quote.
        </p>
      </PageHero>

      {/* Al Sufouh 1 and Al Sufouh 2 */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Al Sufouh 1 and Al Sufouh 2
              </h2>
            </div>
            <p>The two halves are neighbours, but they are not the same job.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8">
              <p>
                <strong className="text-[#191919]">Al Sufouh 1</strong> lies
                between Umm Suqeim Street and Hessa Street. It has villa
                compounds, low and mid-rise flats and some offices. Acacia
                Avenues has both apartments and villas. Parking is easier on
                this side.
              </p>
            </div>
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8">
              <p>
                <strong className="text-[#191919]">Al Sufouh 2</strong> is next
                to Dubai Internet City, Media City and Knowledge Park. It has
                compounds such as Flamingo Villas, Arenco Villas and Cordoba
                Residence, along with apartment towers and hotels. In office
                hours, the roads and the visitor bays fill quickly.
              </p>
            </div>
          </div>

          <p className="font-semibold text-[#191919] max-w-4xl">
            When you write to us, give the number, the compound and the unit.
            &ldquo;Near the tram&rdquo; fits a very long road.
          </p>
        </div>
      </section>

      {/* Villa movers + Luxury villa movers */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Al Sufouh
              </h2>
            </div>
            <p>
              Many villas here stand in small compounds with one gate and one
              guard. The lanes are short, and a large truck may block them.
              Villa movers in Al Sufouh solve this in one of two ways. Either
              the truck parks at your door for a short agreed time, or it waits
              outside and we bring the load on trolleys.
            </p>
            <p>
              To choose, we need to know the width of the gate, the turning
              space inside and how far your door is from the entrance. A
              one-minute phone video from the gate to the villa answers all
              three.
            </p>
            <p>
              Older villas may have narrow internal stairs and heavy wooden
              doors. We take the doors off their hinges if that saves your
              wardrobe from a scratch, and put them back afterwards. The full
              plan for larger homes is under{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link>.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#191919] text-[#D0D3D6] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Luxury villa movers in Al Sufouh
              </h2>
            </div>
            <p>
              A larger home near the coast can contain imported kitchens,
              sculpture, wine fridges and a home cinema. Luxury villa movers in
              Al Sufouh should not discover these on the morning of the move.
            </p>
            <p className="font-semibold text-white">
              We make a separate list for them:
            </p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>the item, its size and an estimated weight</li>
              <li>how it came into the house</li>
              <li>
                who will disconnect it, if it uses water, gas or fixed wiring
              </li>
              <li>
                the kind of packing it needs, such as a crate, a blanket or a
                carton
              </li>
              <li>where it goes in the new home</li>
            </ul>
            <p>
              You sign off the list, and the team leader keeps a copy.
              Projectors and cinema speakers are best removed by the company
              that installed them. We then pack and move them.
            </p>
          </div>
        </div>
      </section>

      {/* Apartment movers in Al Sufouh */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in Al Sufouh
              </h2>
            </div>
            <p>
              Flats range from studios to three bedrooms, from about 590 to more
              than 2,100 square feet. Buildings differ: a serviced tower has a
              loading bay and a strict schedule, while a small block may have a
              single lift.
            </p>
            <p className="font-semibold text-[#191919]">
              Apartment movers in Al Sufouh ask for these details:
            </p>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Question
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Why it matters
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Is there a service lift?
                  </td>
                  <td className="px-4 py-3.5">
                    Passenger lifts are often forbidden for furniture
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    What is the height of the basement?
                  </td>
                  <td className="px-4 py-3.5">
                    Most removal trucks do not fit in a car park
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Where can a truck wait?
                  </td>
                  <td className="px-4 py-3.5">
                    The road outside may be a no-stopping zone
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Is there a deposit?
                  </td>
                  <td className="px-4 py-3.5">
                    It must be paid before the day
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              More about towers can be found on our{" "}
              <Link href="/apartment-movers-in-dubai">apartment page</Link>.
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

      {/* Dark Charcoal Band: Emergency movers in Al Sufouh */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 nd-prose-dark">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <ClockIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Emergency movers in Al Sufouh
            </h2>
          </div>
          <p className="max-w-4xl">
            Burst pipes, a failed AC in August, a lease dispute or a cancelled
            mover can leave you with hours and not weeks. Emergency movers in Al
            Sufouh cannot promise miracles, but the right order helps:
          </p>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <li className="bg-[#242424] border border-[#2E2E2E] border-t-2 border-t-[#FFAD2B] p-5 space-y-2">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center">
                1
              </span>
              <p className="text-[15px] leading-relaxed">
                <strong className="text-white">Make it safe.</strong> Switch off
                water and power in the affected rooms.
              </p>
            </li>
            <li className="bg-[#242424] border border-[#2E2E2E] border-t-2 border-t-[#FFAD2B] p-5 space-y-2">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center">
                2
              </span>
              <p className="text-[15px] leading-relaxed">
                <strong className="text-white">Take photos</strong> for your
                landlord and your insurer.
              </p>
            </li>
            <li className="bg-[#242424] border border-[#2E2E2E] border-t-2 border-t-[#FFAD2B] p-5 space-y-2">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center">
                3
              </span>
              <p className="text-[15px] leading-relaxed">
                <strong className="text-white">Call us</strong> instead of
                filling in a form. Our phones are answered around the clock.
              </p>
            </li>
            <li className="bg-[#242424] border border-[#2E2E2E] border-t-2 border-t-[#FFAD2B] p-5 space-y-2">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center">
                4
              </span>
              <p className="text-[15px] leading-relaxed">
                <strong className="text-white">
                  Get a yes from the building.
                </strong>{" "}
                One message from the manager to security can open the lift.
              </p>
            </li>
            <li className="bg-[#242424] border border-[#2E2E2E] border-t-2 border-t-[#FFAD2B] p-5 space-y-2">
              <span className="w-7 h-7 bg-[#FFAD2B] text-[#191919] font-bold text-sm flex items-center justify-center">
                5
              </span>
              <p className="text-[15px] leading-relaxed">
                <strong className="text-white">Choose the destination.</strong>{" "}
                If there is no new home yet, a partner{" "}
                <Link href="/furniture-storage-in-dubai">storage facility</Link>{" "}
                can take the furniture.
              </p>
            </li>
          </ol>
          <p className="max-w-4xl">
            If a crew is free, we can often bring people for the most important
            items first. The rest can follow the next day.
          </p>
        </div>
      </section>

      {/* Who gives permission + Roads, trams and timing */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Who gives permission here?
              </h2>
            </div>
            <p>
              Sufouh Gardens appears on the community list of Dubai Holding
              Community Management. For homes under its rules, a permit is
              needed before moving in, with three days&apos; notice and no
              removals on Sundays or public holidays.
            </p>
            <p>
              Other compounds and buildings belong to private owners or
              companies. Their rules are not public, so ask your landlord or the
              manager. Request the answer by email. It is useful to show at the
              gate if the guard on duty has changed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TruckIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Roads, trams and timing
                </h2>
              </div>
              <p>
                Sheikh Zayed Road is on one side and the coastal road with the
                tram line is on the other. Trucks have not been allowed on
                Sheikh Zayed Road between 6am and 10pm since October 2026. Hessa
                Street and Umm Suqeim Street lead inland and are busy at both
                rush hours.
              </p>
              <p>
                Our usual choice is to load in the middle of the morning, once
                offices have opened. A night move is also possible with our crew
                if your building accepts it.
              </p>
            </div>

            <div className="lg:col-span-6">
              <ContentImage
                src={truckImg}
                alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* House shifting + Company lease */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                House shifting: what is in the service
              </h2>
            </div>
            <p>
              House shifting with NewDoor can include packing materials, packing
              by room, furniture dismantling, loading, transport, rebuilding and
              unpacking. AC removal, TV mounting and curtain fitting are extras.
              Offices in the area can use our{" "}
              <Link href="/office-movers-in-dubai">office crew</Link> in the
              evening.
            </p>
            <p>
              Flats start from AED 683 for a studio. Add a bedroom and the
              figure is AED 998, then AED 1,418 for two and AED 2,048 for three.
              Villa moves begin at AED 2,468. Prices include 5% VAT. An urgent
              job can cost more if it needs a partner vehicle or a night crew,
              and we say so before we start.
            </p>
            <p className="font-semibold text-[#191919]">
              For a figure that fits your home, call 054 707 0472 with your
              building or villa location.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving in with a company lease
              </h2>
            </div>
            <p>
              Many tenants near Internet City and Media City live in homes paid
              by their employer. Clear up a few questions with your HR team
              before booking:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Who pays the mover, and in whose name is the invoice?</li>
              <li>Is there a limit for packing or storage?</li>
              <li>Does the company need two or three quotes?</li>
              <li>Who signs the permit form, you or the employer?</li>
            </ul>
            <p>
              We can write the quote with the services in separate lines, which
              makes approval quicker.
            </p>
          </div>
        </div>
      </section>

      {/* The people behind the name */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 lg:p-10 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The people behind the name
              </h2>
            </div>
            <p>
              NewDoor is an Al Quoz company that started in 2012. We have more
              than ten workers, over five trucks, a trade licence and insurance.
              Among movers in Al Sufouh, look for one that asks about your gate,
              your lift and your deadline before talking about price.
            </p>
            <p>
              We are a moving company for Al Sufouh villas, flats and offices
              alike. House movers and furniture movers come from one team, so a
              relocation that includes a company flat and a few office chairs
              stays on one quote.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Al Sufouh
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="How quickly can you come in an emergency?"
              defaultOpen
            >
              <p>
                It depends on where our crews are. Call and we will give you an
                honest time, even if the answer is tomorrow.
              </p>
            </FaqItem>
            <FaqItem question="Do you serve residents of both districts?">
              <p>
                Yes, Al Sufouh 1 and Al Sufouh 2, including villas, townhouses
                and flats.
              </p>
            </FaqItem>
            <FaqItem question="Can you move me to the Palm?">
              <p>
                Yes. It is a short trip with a different permit. Read our{" "}
                <Link href="/movers-and-packers-in-palm-jumeirah">
                  Palm Jumeirah page
                </Link>{" "}
                first.
              </p>
            </FaqItem>
            <FaqItem question="Can one mover supervise if I am at work?">
              <p>
                Yes. The team leader can send photos during the day. Someone you
                trust should still be present for the keys and the final check.
              </p>
            </FaqItem>
            <FaqItem question="Do you move furniture for hotels and serviced flats?">
              <p>
                Small jobs, yes. Send the number of rooms and the working hours
                allowed.
              </p>
            </FaqItem>
            <FaqItem question="Will you bring boxes before the move?">
              <p>
                Yes, boxes and tape can be delivered earlier if you want to pack
                in the evenings.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Contact movers and packers in Al Sufouh"
        idPrefix="al-sufouh-quote"
        submitLabel="Send Al Sufouh move details"
      >
        <p>
          Say if you are in district 1 or 2, and if your date is fixed or
          urgent. Ring 054 707 0472 for urgent help, or{" "}
          <Link href="/contact-us">send the details</Link> for a planned move.
        </p>
      </QuoteSection>
    </>
  );
}
