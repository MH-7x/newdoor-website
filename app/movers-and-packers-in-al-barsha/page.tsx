import Link from "next/link";
import heroImg from "@/public/images/al-barsha-movers-villa-street.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CheckIcon,
  CompassIcon,
  ApartmentIcon,
  VillaIcon,
  ShieldIcon,
  CalendarIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Barsha | Flats & Villas",
  description:
    "Movers and packers in Al Barsha 1, 2, 3 and South. See how flats and villas need different plans, what affects the cost and how to book a free quote.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha",
  ogImage:
    "https://newdoormoversandpackers.com/images/al-barsha-movers-villa-street.webp",
  ogImageAlt:
    "Movers load a covered dining chair set outside a walled villa on a quiet Al Barsha street",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha",
      name: "Movers and Packers in Al Barsha | Flats & Villas",
      description:
        "Movers and packers in Al Barsha 1, 2, 3 and South. See how flats and villas need different plans, what affects the cost and how to book a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/al-barsha-movers-villa-street.webp",
        caption:
          "Movers load a covered dining chair set outside a walled villa on a quiet Al Barsha street",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#service",
      name: "Movers and Packers in Al Barsha",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha",
      description:
        "Movers and packers in Al Barsha 1, 2, 3 and South. See how flats and villas need different plans, what affects the cost and how to book a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Al Barsha",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/al-barsha-movers-villa-street.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#breadcrumb",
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
          name: "Movers and Packers in Al Barsha",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-barsha#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Can you pack and unpack everything for us?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. We can pack the full home the day before and unpack it after the move. You can also choose only the kitchen and the fragile items.",
          },
        },
        {
          "@type": "Question",
          name: "Will you rebuild our beds and wardrobes?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if we took them apart. We keep the fittings in labelled bags and rebuild each piece in the room you choose.",
          },
        },
        {
          "@type": "Question",
          name: "What if something is damaged during the move?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Point it out to the team leader at once and take a photo. We note it on the job sheet and explain how our cover applies.",
          },
        },
        {
          "@type": "Question",
          name: "Do you move offices in Al Barsha?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Clinics, salons, shops and small offices can move in the evening. The office movers page has a checklist.",
          },
        },
      ],
    },
  ],
};

export default function AlBarshaMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="framed-split"
        breadcrumb="Movers and Packers in Al Barsha"
        h1="Movers and Packers in Al Barsha, From City Flats to Family Villas"
        image={heroImg}
        imageAlt="Movers load a covered dining chair set outside a walled villa on a quiet Al Barsha street"
      >
        <p>
          Al Barsha is really several places with one name. Al Barsha 1 is full
          of apartment buildings, shops and hotels. Al Barsha 2 and 3 are quiet
          villa streets. Al Barsha South is mostly newer apartment blocks.
          NewDoor&apos;s movers and packers in Al Barsha plan each one
          differently.
        </p>
        <p className="font-semibold text-[#191919]">
          Tell us your part of Al Barsha on 054 707 0472 and we will give you a
          free quote.
        </p>
      </PageHero>

      {/* Which part of Al Barsha are you in? */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <CompassIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Which part of Al Barsha are you in?
            </h2>
          </div>

          <DataTable className="border-t-4 border-t-[#FFAD2B]">
            <thead>
              <tr className="bg-[#191919] text-white">
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Area
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Typical home
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold">
                  Main challenge
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFE1E4]">
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Al Barsha 1
                </td>
                <td className="px-4 py-3.5 align-top">
                  Studios to three-bedroom flats
                </td>
                <td className="px-4 py-3.5">
                  Paid street parking and busy roads near Sheikh Zayed Road
                </td>
              </tr>
              <tr className="bg-[#FAFAFA]">
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Al Barsha 2 and 3
                </td>
                <td className="px-4 py-3.5 align-top">
                  Walled villas with gardens
                </td>
                <td className="px-4 py-3.5">
                  High volume, storerooms and stairs
                </td>
              </tr>
              <tr>
                <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                  Al Barsha South
                </td>
                <td className="px-4 py-3.5 align-top">
                  Apartments in newer blocks
                </td>
                <td className="px-4 py-3.5">
                  Lift bookings and building work nearby
                </td>
              </tr>
            </tbody>
          </DataTable>

          <p className="max-w-4xl">
            Truck access also differs. The streets close to Sheikh Zayed Road
            fill up at rush hour, and that road has daytime limits for lorries.
            For homes further south, we normally approach from Hessa Street or
            Al Khail Road.
          </p>
        </div>
      </section>

      {/* Moving a flat in Al Barsha */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a flat in Al Barsha
              </h2>
            </div>
            <p>
              Many buildings in Al Barsha 1 are older, with one or two lifts and
              no real loading bay. The truck may have to stop on the street.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-5 nd-prose">
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Ask the watchman which hours are quiet, and where deliveries
                usually stop.
              </li>
              <li>
                Measure the lift. In an older building, a three-seat sofa may
                have to go by the stairs.
              </li>
              <li>
                Tell us if the ground floor has a shop or restaurant, since its
                deliveries use the same space.
              </li>
            </ul>
            <p>
              Flats start from AED 683 for a studio, AED 998 for one bedroom and
              AED 1,418 for two. Prices include 5% VAT. You will find packing
              tips on our{" "}
              <Link href="/apartment-movers-in-dubai">apartment movers</Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* Moving a villa in Al Barsha 2 or 3 */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a villa in Al Barsha 2 or 3
              </h2>
            </div>
            <p>
              These villas have often been lived in for years, and the storeroom
              proves it. We recommend a free site visit, because a phone list
              never includes everything. During the visit we check the gate
              width, the stairs, the outside kitchen and the majlis furniture.
            </p>
            <p>
              Private villas here are often not part of a gated community, so
              there may be no developer permit. Compounds are different and may
              have their own rules, so ask the compound manager.
            </p>
            <p>
              Many movers in Al Barsha quote villas from the number of bedrooms.
              We prefer to look first. See{" "}
              <Link href="/villa-movers-in-dubai">villa movers</Link> for the
              full process and prices from AED 2,468.
            </p>
            <p className="font-semibold text-[#191919]">
              Send your part of Al Barsha and your home size to 054 707 0472 to
              find out what your move would cost.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={siteVisitImg}
              alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Services our Al Barsha movers provide */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Services our Al Barsha movers provide
          </h2>
          <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E] nd-prose-dark">
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Packing and unpacking, for the full home or selected rooms
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Taking furniture apart and rebuilding it
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Moving single pieces, through our{" "}
                <Link href="/furniture-movers-in-dubai">furniture movers</Link>
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Office and shop moves outside opening hours
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                AC removal, TV mounting and curtain fitting
              </span>
            </li>
            <li className="py-4 flex items-start gap-3">
              <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                <CheckIcon className="w-3.5 h-3.5" />
              </span>
              <span className="text-white">
                Storage with a partner between two homes
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Choosing + Relocation plan */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How to choose between moving companies in Al Barsha
              </h2>
            </div>
            <p>
              Two quotes for the same flat can be far apart. Before you pick the
              lower one, ask:
            </p>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                Has the company seen the home or only heard the number of
                bedrooms?
              </li>
              <li>
                Is dismantling included, and will they reassemble the furniture
                too?
              </li>
              <li>How many people will come, and with which truck?</li>
              <li>Does the company hold a trade licence and insurance?</li>
              <li>What happens if the job takes longer than expected?</li>
            </ol>
            <p>
              NewDoor has clear answers to all five. We are based in Al Quoz,
              have worked since 2012 and hold our own licence and insurance.
            </p>
            <p>
              Put the same questions to any moving company in Al Barsha. Local
              movers and house movers with nothing to hide will answer them on
              the phone.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                A plan for a smooth Al Barsha relocation
              </h2>
            </div>
            <p>
              <strong className="text-[#191919]">One week before,</strong>{" "}
              confirm the lift or the gate, and tell your neighbours about the
              truck.
            </p>
            <p>
              <strong className="text-[#191919]">Two days before,</strong> empty
              the storeroom and the balcony. Put aside things for donation.
            </p>
            <p>
              <strong className="text-[#191919]">On the day,</strong> reserve
              the space in front of the door with your own car. Move it when our
              truck arrives.
            </p>
            <p>
              <strong className="text-[#191919]">Before you leave,</strong>{" "}
              check the water tank room, the roof and the garden shed. People
              forget those more than any bedroom.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Al Barsha
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="Can you pack and unpack everything for us?"
              defaultOpen
            >
              <p>
                Yes. We can pack the full home the day before and unpack it
                after the move. You can also choose only the kitchen and the
                fragile items.
              </p>
            </FaqItem>
            <FaqItem question="Will you rebuild our beds and wardrobes?">
              <p>
                Yes, if we took them apart. We keep the fittings in labelled
                bags and rebuild each piece in the room you choose.
              </p>
            </FaqItem>
            <FaqItem question="What if something is damaged during the move?">
              <p>
                Point it out to the team leader at once and take a photo. We
                note it on the job sheet and explain how our cover applies.
              </p>
            </FaqItem>
            <FaqItem question="Do you move offices in Al Barsha?">
              <p>
                Yes. Clinics, salons, shops and small offices can move in the
                evening. The{" "}
                <Link href="/office-movers-in-dubai">office movers</Link> page
                has a checklist.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Contact movers and packers in Al Barsha"
        idPrefix="al-barsha-quote"
        submitLabel="Request your Al Barsha quote"
      >
        <p>
          Call or WhatsApp 054 707 0472 at any time, or{" "}
          <Link href="/contact-us">request your Al Barsha quote</Link>. We also
          cover <Link href="/movers-and-packers-in-jvc">JVC</Link>,{" "}
          <Link href="/movers-and-packers-in-the-greens">The Greens</Link>,{" "}
          <Link href="/movers-and-packers-in-arjan">Arjan</Link> and{" "}
          <Link href="/movers-and-packers-in-al-sufouh">Al Sufouh</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
