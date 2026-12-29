import Link from "next/link";
import heroImg from "@/public/images/movers-packers-sharjah-apartment-street.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import sofaWrapImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  TruckIcon,
  ClipboardIcon,
  CompassIcon,
  ApartmentIcon,
  BoxIcon,
  SofaIcon,
  OfficeIcon,
  TagIcon,
  ShieldIcon,
  CalendarIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Sharjah | Homes & Offices",
  description:
    "Movers and packers in Sharjah for flats, villas and offices, with moves to and from Dubai. Plan the municipality papers, the route and the best hour.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah",
  ogImage:
    "https://newdoormoversandpackers.com/images/movers-packers-sharjah-apartment-street.webp",
  ogImageAlt:
    "Movers load wrapped furniture into a white truck outside a mid-rise apartment building in Sharjah",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah",
      name: "Movers and Packers in Sharjah | Homes & Offices",
      description:
        "Movers and packers in Sharjah for flats, villas and offices, with moves to and from Dubai. Plan the municipality papers, the route and the best hour.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/movers-packers-sharjah-apartment-street.webp",
        caption:
          "Movers load wrapped furniture into a white truck outside a mid-rise apartment building in Sharjah",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#service",
      name: "Movers and Packers in Sharjah",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah",
      description:
        "Movers and packers in Sharjah for flats, villas and offices, with moves to and from Dubai. Plan the municipality papers, the route and the best hour.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Sharjah",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Emirate of Sharjah",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/movers-packers-sharjah-apartment-street.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#breadcrumb",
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
          name: "Movers and Packers in Sharjah",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-sharjah#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What does it cost to hire movers in Sharjah?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It starts from our normal home-size prices and changes with access, packing and distance. Send a video of the flat, and we can give you a proper figure.",
          },
        },
        {
          "@type": "Question",
          name: "Do movers bring boxes and wrapping?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We bring boxes, tape, bubble wrap, film and blankets. Tell us if you would like the boxes a few days early.",
          },
        },
        {
          "@type": "Question",
          name: "Will you take furniture apart and rebuild it?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Beds, wardrobes, desks and tables are included when they are listed in the quote.",
          },
        },
        {
          "@type": "Question",
          name: "How do I keep my belongings safe during the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Use a company with a licence and insurance, get the quote in writing, number your boxes and carry valuables yourself.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if something breaks?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tell the team leader on the day and take a photo. We record it together and explain the next step under our cover.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move heavy and fragile items?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Tell us about them beforehand. For a piano, we send the piano movers with the right boards and straps.",
          },
        },
        {
          "@type": "Question",
          name: "How early should I book a Sharjah move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "One to two weeks is comfortable. For the last days of the month, book earlier, because many contracts end at the same time.",
          },
        },
        {
          "@type": "Question",
          name: "What do packers and movers normally include?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Loading, transport and unloading are the base. Packing, dismantling, rebuilding, unpacking and fittings are added when you need them. Read the quote line by line, because every company draws this line in a different place.",
          },
        },
        {
          "@type": "Question",
          name: "Can I move from Sharjah to Dubai on the same day I book?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes, for a small flat with easy access. The Dubai building may ask for a permit first, and that can take a day or more. Check with its management before you call us.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move from Sharjah to other emirates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We cover Dubai, Al Ain, Ras Al Khaimah, Fujairah and other places inside the UAE.",
          },
        },
      ],
    },
  ],
};

export default function SharjahMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Movers and Packers in Sharjah"
        h1="Movers and Packers in Sharjah for Homes and Offices"
        image={heroImg}
        imageAlt="Movers load wrapped furniture into a white truck outside a mid-rise apartment building in Sharjah"
      >
        <p>
          A Sharjah move often crosses a border that thousands of commuters use
          every day. The furniture is the easy part. The timing, the
          municipality papers and the parking decide how the day goes.
          NewDoor&apos;s movers and packers in Sharjah plan those three first.
        </p>
        <p className="font-semibold text-[#191919]">
          We move homes and offices inside the city, and between Sharjah and
          Dubai in both directions. Call or WhatsApp 054 707 0472 for a free
          quote.
        </p>
      </PageHero>

      {/* Moves our Sharjah movers handle + Sort out the paperwork early */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moves our Sharjah movers handle
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>A flat in Al Nahda to a bigger flat in Al Majaz</li>
              <li>A family home in Muwaileh to a villa in the suburbs</li>
              <li>A studio near Rolla to a shared home in Dubai</li>
              <li>
                A Dubai apartment to a larger place in Sharjah for the same rent
              </li>
              <li>A shop, clinic or small office moving to a new unit</li>
              <li>
                One or two pieces of furniture bought from a private seller
              </li>
            </ul>
            <p className="font-semibold text-[#191919]">
              The first question we ask is always the same: which building,
              which floor, and where can a truck stop?
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Sort out the paperwork early
              </h2>
            </div>
            <p>
              You need to deal with this yourself, because it is tied to your
              name and your contract.
            </p>
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                <strong className="text-[#191919]">Tenancy contract.</strong>{" "}
                Sharjah Municipality attests rental contracts. You will need the
                attested contract for other services.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Electricity and water.
                </strong>{" "}
                Sharjah&apos;s utility is SEWGA, which many people still call
                SEWA. Ask for the account to be opened at the new address and
                closed at the old one.
              </li>
              <li>
                <strong className="text-[#191919]">Leaving Sharjah.</strong> The
                final SEWGA bill and clearance come before your deposit is
                returned. Ask SEWGA and the municipality which documents they
                want in your case.
              </li>
              <li>
                <strong className="text-[#191919]">Arriving from Dubai.</strong>{" "}
                Close your Dubai utility account and check if your Dubai
                building needs a move-out permit.
              </li>
              <li>
                <strong className="text-[#191919]">Building permission.</strong>{" "}
                Ask the building&apos;s watchman or management about moving
                hours and the lift.
              </li>
            </ol>
            <p>
              Start one to two weeks before the move. If the electricity is not
              connected on time, you will be unpacking in the dark and without
              AC.
            </p>
          </div>
        </div>
      </section>

      {/* Moving between Dubai and Sharjah — Dark Band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
                Moving between Dubai and Sharjah
              </h2>
            </div>
            <p>
              The distance is short, but the road is busy. Morning traffic runs
              towards Dubai and evening traffic runs back, so a truck in the
              wrong lane at the wrong hour can lose half a day.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 sm:p-8 space-y-3">
              <h3 className="text-xl font-semibold text-white">
                Truck limits on the way
              </h3>
              <p>
                The National reported in September 2026 that trucks are kept off
                part of Sheikh Mohammed bin Zayed Road, up to the Sharjah
                border, during three peak periods: 6.30am to 8.30am, 1.30pm to
                3.30pm, and 5.30pm to 8pm. Other roads have their own limits.
                Rules can change, so we check them again before we confirm your
                start time.
              </p>
            </div>

            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 sm:p-8 space-y-3">
              <h3 className="text-xl font-semibold text-white">
                How we plan the crossing
              </h3>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  We pack the day before if the home is larger than one bedroom.
                </li>
                <li>We load early and cross between the peak periods.</li>
                <li>
                  We ask for the unloading slot at the new building before we
                  set off.
                </li>
                <li>
                  For some moves, an evening or night run works better. Our
                  crews can do that if both buildings agree.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* House shifting in Sharjah */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919]">
                House shifting in Sharjah
              </h2>
            </div>
            <p>
              House shifting here is mostly about apartments, and many blocks
              are older than the towers in new Dubai districts. That has some
              practical effects.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <p className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">Lifts are smaller.</strong>{" "}
                Measure the lift before you assume the sofa will fit. In some
                buildings, wardrobes always have to come apart.
              </p>
              <p className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">
                  There may be no loading bay.
                </strong>{" "}
                The truck stops on the street, so the distance to the door
                depends on what is free. A parking space held by a family
                member&apos;s car can save an hour.
              </p>
              <p className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">
                  Families move with full kitchens.
                </strong>{" "}
                Large pots, spice jars, gas cookers and freezers need time. Use
                up frozen food in the last two weeks. Have the gas disconnected
                by a qualified person, and do not put the cylinder on our truck.
              </p>
              <p className="bg-[#F2F2F2] border border-[#DFE1E4] p-5">
                <strong className="text-[#191919]">
                  Neighbours are close.
                </strong>{" "}
                Tell them about the date. It helps when the corridor is full of
                boxes for an hour.
              </p>
            </div>
          </div>

          <div className="space-y-4 nd-prose">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#191919]">
              Which areas need which plan
            </h3>
            <DataTable className="border-t-4 border-t-[#FFAD2B]">
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Area
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    What to think about
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Al Nahda
                  </td>
                  <td className="px-4 py-3.5">
                    Close to the Dubai border and very busy at commuter hours.
                    Choose the start time with care
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Al Majaz
                  </td>
                  <td className="px-4 py-3.5">
                    Taller buildings around the lagoon. Ask about lift slots and
                    visitor parking
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Rolla and the old centre
                  </td>
                  <td className="px-4 py-3.5">
                    Shops at street level and little space to stop. Early
                    morning is easiest
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Muwaileh
                  </td>
                  <td className="px-4 py-3.5">
                    Newer blocks near the universities, with many families
                    moving in summer
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                    Villa suburbs
                  </td>
                  <td className="px-4 py-3.5">
                    More space for the truck, but far more furniture to pack
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p className="max-w-3xl">
              For villas in areas such as Al Rahmaniya or the university side,
              access is easier, but there is much more to pack. The planning is
              closer to what we describe for{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Moving and packing services + Furniture movers + Office moving services */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BoxIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Moving and packing services in Sharjah
                </h2>
              </div>
              <p>You can book everything or only part of it.</p>
              <DataTable>
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Service
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      What we do
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Packing
                    </td>
                    <td className="px-4 py-3.5">
                      Boxes, bubble wrap, film and labels, room by room
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Furniture
                    </td>
                    <td className="px-4 py-3.5">
                      Dismantling, blankets, carrying and rebuilding
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Loading and transport
                    </td>
                    <td className="px-4 py-3.5">
                      Trolleys, straps and our own trucks, with partner vehicles
                      when needed
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Unpacking
                    </td>
                    <td className="px-4 py-3.5">
                      Boxes opened and wrapping taken away
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Fittings
                    </td>
                    <td className="px-4 py-3.5">
                      AC removal, curtains and TV mounting
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Storage
                    </td>
                    <td className="px-4 py-3.5">
                      A partner facility if the new home is late
                    </td>
                  </tr>
                </tbody>
              </DataTable>
              <p>
                We supply the packing materials, so there is no need to buy
                them. If you have already collected good boxes, use them for
                clothes and toys, and leave the heavy and fragile things to us.
              </p>
              <p>
                If there is a gap between your homes, read about{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>
                . The facility has CCTV, climate control and fire protection.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={packingImg}
                alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pt-8 border-t border-[#DFE1E4]">
            <div className="lg:col-span-5">
              <ContentImage
                src={sofaWrapImg}
                alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>

            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <SofaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Furniture movers in Sharjah
                </h2>
              </div>
              <p>
                Sometimes a full move is not needed. You may have bought a
                bedroom set, or you want to send a dining table to your parents.
                Our furniture movers in Sharjah can collect a few pieces, wrap
                them and deliver them the same day when a crew is free.
              </p>
              <p>
                Photos make this quick. Send one of each item, with the longest
                side in centimetres, plus the floor and lift details at both
                addresses. You will find more about dismantling and wrapping on
                our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>{" "}
                page.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <OfficeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Office moving services in Sharjah
              </h2>
            </div>
            <p>
              Businesses in Sharjah range from small trading offices to clinics,
              workshops and schools. We help with desks, shelves, files, screens
              and stock.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Move after closing time or at the weekend to protect a working
                day.
              </li>
              <li>
                Number the desks and use the same number on the chair, screen
                and crate.
              </li>
              <li>Back up your data and take photos of the cables.</li>
              <li>Ask the landlord of the new unit about loading times.</li>
              <li>
                Check with the authority that issued your trade licence about
                changing your registered address.
              </li>
            </ul>
            <p>
              For a bigger team, follow the step-by-step plan on our{" "}
              <Link href="/office-movers-in-dubai">office movers</Link> page. It
              works the same way in Sharjah.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing, Professional crew, Moving with family, Why NewDoor & Preparing */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How much do movers in Sharjah cost?
                </h2>
              </div>
              <p>
                Our starting prices are for a normal amount of furniture and
                good access:
              </p>
              <DataTable className="border-t-4 border-t-[#FFAD2B]">
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Home
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Starting price in our price list
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      Studio
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      AED 683
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      1-bedroom flat
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      AED 998
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      2-bedroom flat
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      AED 1,418
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      3-bedroom flat
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-[#191919]">
                      AED 2,048
                    </td>
                  </tr>
                </tbody>
              </DataTable>
              <p>
                Prices include 5% VAT. A move between Dubai and Sharjah, or one
                that starts far from our base in Al Quoz, is quoted separately,
                because the driving time is part of the job.
              </p>
              <p>These points change the cost most:</p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>The floor, and if the lift is large enough</li>
                <li>The number of large pieces to take apart</li>
                <li>Packing by us or by you</li>
                <li>How far the truck must park from the entrance</li>
                <li>The date, with month-ends being the busiest</li>
                <li>One trip or two</li>
              </ul>

              <div className="pt-4 border-t border-[#DFE1E4] space-y-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#191919]">
                  Moving on a budget
                </h3>
                <p>
                  Budget-friendly moves are possible when you prepare. Give away
                  what you will not use, pack the simple boxes, and choose a
                  weekday. One full truck is cheaper than two small trips, so
                  avoid moving in several stages unless you must. Our page on{" "}
                  <Link href="/cheap-movers-and-packers-in-dubai">
                    cheap movers and packers
                  </Link>{" "}
                  has more ideas, and they apply in Sharjah too.
                </p>
                <p className="font-semibold text-[#191919]">
                  Tell us both buildings on 054 707 0472 and we will send the
                  full cost, driving included.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-[#191919]">
                  What a professional crew changes
                </h2>
                <p>
                  Some families move by asking cousins and renting a pickup. It
                  can work for a studio. For a full flat, a trained crew gives
                  you three things.
                </p>
                <p>
                  <strong className="text-[#191919]">Less strain.</strong>{" "}
                  Lifting a washing machine down four floors is a job for people
                  who do it with straps and a trolley.
                </p>
                <p>
                  <strong className="text-[#191919]">Better protection.</strong>{" "}
                  An open pickup leaves furniture in the sun, the dust and the
                  wind. A closed truck with blankets and straps does not.
                </p>
                <p>
                  <strong className="text-[#191919]">More time.</strong>{" "}
                  Packing a two-bedroom flat can take a family several evenings.
                  A crew does it in hours.
                </p>
              </div>

              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
                <h2 className="text-2xl font-bold text-[#191919]">
                  Moving with children, parents or housemates
                </h2>
                <p>
                  Many homes in Sharjah hold more than one generation, or
                  several housemates sharing a flat. That changes the packing.
                </p>
                <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                  <li>
                    <strong className="text-[#191919]">Shared flats:</strong>{" "}
                    give each person one colour of tape, so nobody&apos;s boxes
                    get mixed. Agree in writing who owns the fridge and the
                    washing machine before the day.
                  </li>
                  <li>
                    <strong className="text-[#191919]">Children:</strong> keep
                    school bags, uniforms and books out of the boxes. A Friday
                    or Saturday move leaves time to settle before school.
                  </li>
                  <li>
                    <strong className="text-[#191919]">Older parents:</strong>{" "}
                    move their room last and rebuild it first. Keep their
                    medicine and chair in the car.
                  </li>
                  <li>
                    <strong className="text-[#191919]">Work from home:</strong>{" "}
                    pack the desk last and set up the internet at the new flat
                    before the date.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 border-t border-[#DFE1E4]">
            <div className="bg-[#191919] text-[#D0D3D6] border-t-4 border-[#FFAD2B] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-white">
                  Why use NewDoor in Sharjah?
                </h2>
              </div>
              <p>
                We are a relocation company from Al Quoz in Dubai, and we have
                been working since 2012. We do not claim to have a branch in
                every emirate. We bring our own crew and truck to Sharjah, and
                we tell you what that costs.
              </p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Our own team of more than ten workers</li>
                <li>Trucks up to 3 tons, and other sizes through partners</li>
                <li>A trade licence and insurance held by NewDoor</li>
                <li>Phone lines open 24 hours</li>
                <li>
                  A free quote before you decide, and a free site visit for
                  larger homes
                </li>
              </ul>
              <p>
                If you are comparing Sharjah movers, ask each one if they will
                come into the building, dismantle and rebuild. Some low prices
                are only for transport from door to door.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl font-bold text-[#191919]">
                  Preparing for moving day
                </h2>
              </div>
              <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  <strong className="text-[#191919]">Seven days before:</strong>{" "}
                  confirm the lift, the date and the parking. Start with books,
                  winter clothes and decorations.
                </li>
                <li>
                  <strong className="text-[#191919]">Three days before:</strong>{" "}
                  label boxes by room, in the language your family reads most
                  easily.
                </li>
                <li>
                  <strong className="text-[#191919]">One day before:</strong>{" "}
                  defrost the freezer, empty the washing machine, and pack a bag
                  with clothes, medicine and chargers.
                </li>
                <li>
                  <strong className="text-[#191919]">On the day:</strong> keep
                  children away from the lift and the truck. Carry passports,
                  contracts, cash and jewellery yourself.
                </li>
                <li>
                  <strong className="text-[#191919]">After unloading:</strong>{" "}
                  check the number of boxes, test the AC and take photos of the
                  old flat before you return the keys.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Sharjah
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="What does it cost to hire movers in Sharjah?"
              defaultOpen
            >
              <p>
                It starts from our normal home-size prices and changes with
                access, packing and distance. Send a video of the flat, and we
                can give you a proper figure.
              </p>
            </FaqItem>
            <FaqItem question="Do movers bring boxes and wrapping?">
              <p>
                Yes. We bring boxes, tape, bubble wrap, film and blankets. Tell
                us if you would like the boxes a few days early.
              </p>
            </FaqItem>
            <FaqItem question="Will you take furniture apart and rebuild it?">
              <p>
                Yes. Beds, wardrobes, desks and tables are included when they
                are listed in the quote.
              </p>
            </FaqItem>
            <FaqItem question="How do I keep my belongings safe during the move?">
              <p>
                Use a company with a licence and insurance, get the quote in
                writing, number your boxes and carry valuables yourself.
              </p>
            </FaqItem>
            <FaqItem question="What happens if something breaks?">
              <p>
                Tell the team leader on the day and take a photo. We record it
                together and explain the next step under our cover.
              </p>
            </FaqItem>
            <FaqItem question="Can you move heavy and fragile items?">
              <p>
                Yes. Tell us about them beforehand. For a piano, we send the{" "}
                <Link href="/piano-movers-in-dubai">piano movers</Link> with the
                right boards and straps.
              </p>
            </FaqItem>
            <FaqItem question="How early should I book a Sharjah move?">
              <p>
                One to two weeks is comfortable. For the last days of the month,
                book earlier, because many contracts end at the same time.
              </p>
            </FaqItem>
            <FaqItem question="What do packers and movers normally include?">
              <p>
                Loading, transport and unloading are the base. Packing,
                dismantling, rebuilding, unpacking and fittings are added when
                you need them. Read the quote line by line, because every
                company draws this line in a different place.
              </p>
            </FaqItem>
            <FaqItem question="Can I move from Sharjah to Dubai on the same day I book?">
              <p>
                Sometimes, for a small flat with easy access. The Dubai building
                may ask for a permit first, and that can take a day or more.
                Check with its management before you call us.
              </p>
            </FaqItem>
            <FaqItem question="Do you move from Sharjah to other emirates?">
              <p>
                Yes. We cover Dubai,{" "}
                <Link href="/movers-and-packers-in-al-ain">Al Ain</Link>,{" "}
                <Link href="/movers-and-packers-in-ras-al-khaimah">
                  Ras Al Khaimah
                </Link>
                , <Link href="/movers-and-packers-in-fujairah">Fujairah</Link>{" "}
                and other places inside the UAE.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Sharjah"
        idPrefix="sharjah-quote"
        submitLabel="Send us your Sharjah address"
      >
        <p>
          Tell us your building, your floor and where you are going. We will
          reply with the best time to cross and a free quote. Call 054 707 0472
          or <Link href="/contact-us">send us your Sharjah address</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
