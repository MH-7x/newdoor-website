import Link from "next/link";
import heroImg from "@/public/images/moving-services-dubai-crew-truck-ramp.webp";
import storageImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import {
  BrandVillaIcon,
  BrandApartmentIcon,
  BrandOfficeIcon,
  BrandSofaIcon,
  BrandPianoIcon,
  BrandSafeIcon,
  BrandStorageIcon,
  BrandBoxIcon,
  BrandCompassIcon,
  BrandShieldIcon,
  BrandKeyIcon,
  BrandTagIcon,
  ArrowRightIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Moving and Packing Services in Dubai | NewDoor Movers",
  description:
    "Moving and packing services in Dubai for villas, flats, offices, furniture, pianos and safes, plus storage. Find the right one and get a free quote.",
  canonical: "https://newdoormoversandpackers.com/services",
  ogImage:
    "https://newdoormoversandpackers.com/images/moving-services-dubai-crew-truck-ramp.webp",
  ogImageAlt:
    "Three movers load a sofa, a desk and sealed boxes into a white truck from a paved Dubai forecourt",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://newdoormoversandpackers.com/services#webpage",
      url: "https://newdoormoversandpackers.com/services",
      name: "Moving and Packing Services in Dubai | NewDoor Movers",
      description:
        "Moving and packing services in Dubai for villas, flats, offices, furniture, pianos and safes, plus storage. Find the right one and get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/moving-services-dubai-crew-truck-ramp.webp",
        caption:
          "Three movers load a sofa, a desk and sealed boxes into a white truck from a paved Dubai forecourt",
      },
      breadcrumb: {
        "@id": "https://newdoormoversandpackers.com/services#breadcrumb",
      },
      mainEntity: {
        "@id": "https://newdoormoversandpackers.com/services#services",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://newdoormoversandpackers.com/services#services",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Villa movers in Dubai",
          url: "https://newdoormoversandpackers.com/villa-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Apartment movers in Dubai",
          url: "https://newdoormoversandpackers.com/apartment-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "House movers and packers in Dubai",
          url: "https://newdoormoversandpackers.com/house-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Local movers in Dubai",
          url: "https://newdoormoversandpackers.com/local-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 5,
          name: "Cheap movers and packers in Dubai",
          url: "https://newdoormoversandpackers.com/cheap-movers-and-packers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 6,
          name: "Office movers in Dubai",
          url: "https://newdoormoversandpackers.com/office-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 7,
          name: "Furniture movers in Dubai",
          url: "https://newdoormoversandpackers.com/furniture-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 8,
          name: "Piano movers in Dubai",
          url: "https://newdoormoversandpackers.com/piano-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 9,
          name: "Safe movers in Dubai",
          url: "https://newdoormoversandpackers.com/safe-movers-in-dubai",
        },
        {
          "@type": "ListItem",
          position: 10,
          name: "Furniture storage in Dubai",
          url: "https://newdoormoversandpackers.com/furniture-storage-in-dubai",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://newdoormoversandpackers.com/services#breadcrumb",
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
          name: "Our Services",
          item: "https://newdoormoversandpackers.com/services",
        },
      ],
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Our Services"
        h1="Moving and Packing Services in Dubai"
        image={heroImg}
        imageAlt="Three movers load a sofa, a desk and sealed boxes into a white truck from a paved Dubai forecourt"
        quoteHref="/contact-us"
      >
        <p>
          NewDoor offers ten moving and packing services in Dubai. Most
          customers need only one of them, so use this page to find the right
          one. If you are not sure, call 054 707 0472 and describe your home or
          office. We will suggest the service that covers the job, and leave out
          the parts you do not need.
        </p>
      </PageHero>

      {/* Dark Rows: Moving a home (inspired by design 4.png) */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center gap-3.5">
            <span className="w-12 h-12 bg-[#242424] border border-[#333333] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
              <BrandVillaIcon className="w-7 h-7" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Moving a home
            </h2>
          </div>

          <ul className="divide-y divide-[#2E2E2E] border-y border-[#2E2E2E]">
            <li className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 bg-[#242424] border border-[#333333] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <BrandVillaIcon className="w-7 h-7" />
                </span>
                <p>
                  <strong className="text-white">Villa:</strong> several floors,
                  a garden and often a community permit.
                </p>
              </div>
              <Link
                href="/villa-movers-in-dubai"
                className="inline-flex items-center gap-2 text-[#FFAD2B] hover:text-white font-semibold shrink-0"
              >
                <span>Villa movers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </li>

            <li className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 bg-[#242424] border border-[#333333] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <BrandApartmentIcon className="w-7 h-7" />
                </span>
                <p>
                  <strong className="text-white">Apartment:</strong> lifts,
                  loading bays and building rules.
                </p>
              </div>
              <Link
                href="/apartment-movers-in-dubai"
                className="inline-flex items-center gap-2 text-[#FFAD2B] hover:text-white font-semibold shrink-0"
              >
                <span>Apartment movers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </li>

            <li className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 bg-[#242424] border border-[#333333] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <BrandKeyIcon className="w-7 h-7" />
                </span>
                <p>
                  <strong className="text-white">Whole household:</strong> a
                  room-by-room plan for families.
                </p>
              </div>
              <Link
                href="/house-movers-in-dubai"
                className="inline-flex items-center gap-2 text-[#FFAD2B] hover:text-white font-semibold shrink-0"
              >
                <span>House movers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </li>

            <li className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 bg-[#242424] border border-[#333333] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <BrandCompassIcon className="w-7 h-7" />
                </span>
                <p>
                  <strong className="text-white">Short distance:</strong> a new
                  street, floor or district in Dubai.
                </p>
              </div>
              <Link
                href="/local-movers-in-dubai"
                className="inline-flex items-center gap-2 text-[#FFAD2B] hover:text-white font-semibold shrink-0"
              >
                <span>Local movers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </li>

            <li className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-11 h-11 bg-[#242424] border border-[#333333] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <BrandTagIcon className="w-7 h-7" />
                </span>
                <p>
                  <strong className="text-white">Tight budget:</strong> what to
                  do yourself and what to leave to us.
                </p>
              </div>
              <Link
                href="/cheap-movers-and-packers-in-dubai"
                className="inline-flex items-center gap-2 text-[#FFAD2B] hover:text-white font-semibold shrink-0"
              >
                <span>Cheap movers</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Moving a business & Moving special items */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-5 nd-prose">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
                <BrandOfficeIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a business
              </h2>
            </div>
            <ul className="space-y-3">
              <li>
                <strong className="text-[#191919]">Office:</strong> desks, files
                and IT equipment, moved outside working hours if you prefer.{" "}
                <Link href="/office-movers-in-dubai">Office movers</Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 sm:p-8 space-y-5 nd-prose">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BrandSofaIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving special items
              </h2>
            </div>
            <ul className="divide-y divide-[#DFE1E4]">
              <li className="py-3.5 flex items-start gap-3">
                <BrandSofaIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">Furniture:</strong> one
                  piece or many, taken apart and rebuilt.{" "}
                  <Link href="/furniture-movers-in-dubai">
                    Furniture movers
                  </Link>
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <BrandPianoIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">Piano:</strong> uprights
                  and grands, on boards made for them.{" "}
                  <Link href="/piano-movers-in-dubai">Piano movers</Link>
                </span>
              </li>
              <li className="py-3.5 flex items-start gap-3">
                <BrandSafeIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">
                    Steel safe or lockers:
                  </strong>{" "}
                  weight checks and lifting equipment.{" "}
                  <Link href="/safe-movers-in-dubai">Safe movers</Link>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Storing furniture — Half-text, half-photo card (design one.png) */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white border border-[#DFE1E4] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-4 nd-prose">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BrandStorageIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Storing furniture
                </h2>
              </div>
              <ul className="space-y-2">
                <li>
                  <strong className="text-[#191919]">Storage:</strong> a partner
                  facility with CCTV and climate control, with collection and
                  return.{" "}
                  <Link href="/furniture-storage-in-dubai">
                    Furniture storage
                  </Link>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-6">
              <ContentImage
                src={storageImg}
                alt="Wrapped sofas, stacked boxes and covered chairs arranged on pallets in a clean indoor storage unit"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-3 max-w-4xl">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
                <BrandBoxIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Packing services you can add
              </h2>
            </div>
            <p>
              You can hire us for packing alone, or add it to a move. Packing
              materials, full or partial packing, unpacking, dismantling and
              rebuilding, AC removal, TV mounting and curtain fitting can be
              added to any home or office move.
            </p>
          </div>
        </div>
      </section>

      {/* Areas we serve (Target for "See all areas" in Header) */}
      <section
        id="areas-we-serve"
        className="py-12 md:py-16 lg:py-20 bg-white scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 nd-prose">
          <div className="flex items-center gap-3.5">
            <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <BrandCompassIcon className="w-7 h-7" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
              Areas we serve
            </h2>
          </div>

          <div className="space-y-4">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
              <p className="leading-8">
                <strong className="text-[#191919]">Dubai communities:</strong>{" "}
                <Link href="/movers-and-packers-in-al-barsha">Al Barsha</Link>,{" "}
                <Link href="/movers-and-packers-in-al-khawaneej">
                  Al Khawaneej
                </Link>
                , <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link>,{" "}
                <Link href="/movers-and-packers-in-arabian-ranches">
                  Arabian Ranches
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-burj-khalifa">
                  Burj Khalifa
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-business-bay">
                  Business Bay
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-damac-hills">
                  Damac Hills
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-emirates-hills">
                  Emirates Hills
                </Link>
                , <Link href="/movers-and-packers-in-jlt">JLT</Link>,{" "}
                <Link href="/movers-and-packers-in-jvc">JVC</Link>,{" "}
                <Link href="/movers-and-packers-in-mira">Mira</Link>,{" "}
                <Link href="/movers-and-packers-in-palm-jumeirah">
                  Palm Jumeirah
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-the-greens">The Greens</Link>
                .
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
              <p className="leading-8">
                <strong className="text-[#191919]">More Dubai areas:</strong>{" "}
                <Link href="/movers-and-packers-in-al-barari">Al Barari</Link>,{" "}
                <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link>,{" "}
                <Link href="/movers-and-packers-in-al-sufouh">Al Sufouh</Link>,{" "}
                <Link href="/movers-and-packers-in-arjan">Arjan</Link>,{" "}
                <Link href="/movers-and-packers-in-damac-hills-2">
                  Damac Hills 2
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-dubai-production-city">
                  Dubai Production City
                </Link>{" "}
                (IMPZ),{" "}
                <Link href="/movers-and-packers-in-dubai-silicon-oasis">
                  Dubai Silicon Oasis
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-dubai-sports-city">
                  Dubai Sports City
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-dubailand">Dubailand</Link>,{" "}
                <Link href="/movers-and-packers-in-jumeirah">
                  Jumeirah 1, 2 and 3
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-jumeirah-golf-estates">
                  Jumeirah Golf Estates
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-jumeirah-park">
                  Jumeirah Park
                </Link>
                , <Link href="/movers-and-packers-in-la-mer">La Mer</Link>,{" "}
                <Link href="/movers-and-packers-in-majan">Majan</Link>,{" "}
                <Link href="/movers-and-packers-in-motor-city">Motor City</Link>
                ,{" "}
                <Link href="/movers-and-packers-in-nad-al-hamar">
                  Nad Al Hamar
                </Link>
                ,{" "}
                <Link href="/movers-and-packers-in-nad-al-sheba">
                  Nad Al Sheba
                </Link>
                , <Link href="/movers-and-packers-in-remraam">Remraam</Link>,{" "}
                <Link href="/movers-and-packers-in-tilal-al-ghaf">
                  Tilal Al Ghaf
                </Link>{" "}
                and{" "}
                <Link href="/movers-and-packers-in-villanova">Villanova</Link>.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6">
              <p className="leading-8">
                <strong className="text-[#191919]">Other emirates:</strong>{" "}
                <Link href="/movers-and-packers-in-sharjah">Sharjah</Link>,{" "}
                <Link href="/movers-and-packers-in-al-ain">Al Ain</Link>,{" "}
                <Link href="/movers-and-packers-in-al-ghadeer">Al Ghadeer</Link>
                ,{" "}
                <Link href="/movers-and-packers-in-ras-al-khaimah">
                  Ras Al Khaimah
                </Link>{" "}
                and <Link href="/movers-and-packers-in-fujairah">Fujairah</Link>
                . Our relocation services stay inside the UAE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What every service includes */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-l-4 border-[#191919] p-6 sm:p-8 space-y-3 max-w-4xl">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BrandShieldIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                What every service includes
              </h2>
            </div>
            <p>
              You get a free quote that lists each job, a team leader you can
              call on the day, and a final check before we leave. Home moves
              start from AED 683 for a studio. Prices include 5% VAT.
            </p>
          </div>
        </div>
      </section>

      <CtaBand heading="Ask which service you need" variant="closing-overlap">
        <p>
          Send your two addresses and a few photos on WhatsApp, or{" "}
          <Link href="/contact-us">get a free quote</Link> for moving and
          packing services in Dubai.
        </p>
      </CtaBand>
    </>
  );
}
