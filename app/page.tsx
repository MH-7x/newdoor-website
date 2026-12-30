import Image from "next/image";
import Link from "next/link";
import heroImg from "@/public/images/movers-packers-dubai-apartment-loading.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import officeImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import hallwayImg from "@/public/images/movers-carrying-boxes-dubai-hallway.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import storageImg from "@/public/images/storage-wrapped-furniture-dubai.webp";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  PhoneIcon,
  WhatsAppIcon,
  CheckIcon,
  BrandTruckIcon,
  BrandBoxIcon,
  BrandVillaIcon,
  BrandApartmentIcon,
  BrandOfficeIcon,
  BrandSofaIcon,
  BrandPianoIcon,
  BrandSafeIcon,
  BrandStorageIcon,
  BrandTagIcon,
  BrandCalendarIcon,
  BrandToolsIcon,
  BrandCompassIcon,
  BrandClipboardIcon,
  BrandShieldIcon,
  BrandKeyIcon,
  BrandCrateIcon,
} from "@/components/Icons";
import {
  buildPageMetadata,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Dubai | Prices From AED 683",
  description:
    "Movers and packers in Dubai for homes, villas and offices. See starting prices from AED 683, how a move works, and book a free site visit with NewDoor.",
  canonical: "https://newdoormoversandpackers.com/",
  ogImage:
    "https://newdoormoversandpackers.com/images/movers-packers-dubai-apartment-loading.webp",
  ogImageAlt:
    "Two movers in orange shirts load a blanket-wrapped sofa into a truck outside a Dubai apartment building",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/#webpage",
      url: "https://newdoormoversandpackers.com/",
      name: "Movers and Packers in Dubai | Prices From AED 683",
      description:
        "Movers and packers in Dubai for homes, villas and offices. See starting prices from AED 683, how a move works, and book a free site visit with NewDoor.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/movers-packers-dubai-apartment-loading.webp",
        caption:
          "Two movers in orange shirts load a blanket-wrapped sofa into a truck outside a Dubai apartment building",
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/#faq",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How early should I book movers in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Book one to two weeks ahead for an apartment and two to four weeks ahead for a villa. Month-ends and weekends fill first. If your date is flexible, a midweek move is usually easier to arrange.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move me on the same day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we do same-day moves when a crew and a truck are free. Call us first and have your building's permission ready, because many buildings will not let a truck unload without it.",
          },
        },
        {
          "@type": "Question",
          name: "Do I have to pack anything myself?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No, we can pack the whole home. Keep passports, jewellery, cash, medicine and important papers with you. Do not put them in a box or on the truck.",
          },
        },
        {
          "@type": "Question",
          name: "Which items will you not carry?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do not carry gas cylinders, fuel, fireworks, chemicals or anything illegal. Give away or use up open paint, cleaning liquids and fresh food before moving day.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work at night?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, our crews can move at night when the building or community allows it. Ask your management about noise and lift hours first, then tell us the time slot they gave you.",
          },
        },
        {
          "@type": "Question",
          name: "Is NewDoor licensed and insured?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, we hold our own trade licence and insurance. Tell us about anything of high value before the day, and ask how the cover applies to it.",
          },
        },
        {
          "@type": "Question",
          name: "Can I book on WhatsApp?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Send photos and your two addresses to 054 707 0472 on WhatsApp. Photos of the largest items help us quote faster than a written list.",
          },
        },
        {
          "@type": "Question",
          name: "What do you need to give me a quote?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We need both addresses, the floor numbers, your date and a list of large items. Tell us about pianos, safes, artwork and marble tables too, since they change the crew and the equipment.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      {/* Hero: Full-width photo with heading on solid block (inspired by design one.png) */}
      <section className="relative bg-[#191919] text-white overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImg}
            alt="Two movers in orange shirts load a blanket-wrapped sofa into a truck outside a Dubai apartment building"
            fill
            sizes="100vw"
            preload
            fetchPriority="high"
            className="object-cover opacity-35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#191919]/92 via-[#191919]/75 to-[#191919]/45"
          />
        </div>

        {/* Slanted roof motif on far right */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-36 bg-[#FFAD2B]/20 nd-roof-panel"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28">
          <div className="max-w-3xl space-y-5">
            <h1 className="inline-block bg-white text-[#191919] px-4 py-3 sm:px-6 sm:py-4 text-[28px] sm:text-4xl lg:text-[50px] font-bold leading-[1.1] border-l-[6px] border-[#FFAD2B]">
              Movers and Packers in Dubai for Homes, Villas and Offices
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#E5E7E9] max-w-2xl">
              NewDoor sends movers and packers in Dubai to apartments, villas
              and offices, and moves customers to the other emirates too. Our
              crew packs your belongings, takes large furniture apart, loads the
              truck, and puts everything back together at the new address. You
              can hand over the whole job or only the parts you do not want to
              do yourself.
            </p>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#FFAD2B] font-medium max-w-2xl">
              Call 054 707 0472 at any hour, or send us your two addresses and
              your moving date for a free quote.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[52px]"
              >
                <PhoneIcon className="w-5 h-5" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <a
                href="#get-a-quote"
                className="inline-flex items-center justify-center border-2 border-[#FFAD2B] text-[#FFAD2B] hover:bg-[#FFAD2B] hover:text-[#191919] transition-colors font-semibold text-base px-6 min-h-[52px]"
              >
                Get a Quote
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-6 min-h-[52px]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Call & WhatsApp Action Boxes (inspired by design 2.png) */}
      <section className="relative z-10 -mt-8 sm:-mt-10 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-5 sm:p-6 shadow-[0_8px_24px_rgba(25,25,25,0.08)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 bg-[#F2F2F2] text-[#191919] flex items-center justify-center shrink-0">
                  <PhoneIcon className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-sm text-[#5F6367]">Open 24 hours</p>
                  <p className="text-xl font-bold text-[#191919] tabular-nums whitespace-nowrap">
                    {PHONE_DISPLAY}
                  </p>
                </div>
              </div>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-sm px-5 min-h-[48px] shrink-0"
              >
                Call now
              </a>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#0F766B] p-5 sm:p-6 shadow-[0_8px_24px_rgba(25,25,25,0.08)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 bg-[#F2F2F2] text-[#0F766B] flex items-center justify-center shrink-0">
                  <WhatsAppIcon className="w-6 h-6" />
                </span>
                <div>
                  <p className="text-sm text-[#5F6367]">From AED 683</p>
                  <p className="text-lg xl:text-xl font-bold text-[#191919]">
                    WhatsApp photos for a quote
                  </p>
                </div>
              </div>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-sm px-5 min-h-[48px] shrink-0"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section: A Dubai moving company working since 2012 (design one.png overlapping orange block) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 relative">
              <ContentImage
                src={truckImg}
                alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
                ratio="3:2"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-[#FFAD2B] text-[#191919] px-6 py-4 shadow-md border-l-4 border-[#191919]">
                <p className="text-2xl font-bold leading-none font-[family-name:var(--font-heading)]">
                  Since 2012
                </p>
                <p className="text-sm font-semibold mt-1">
                  10+ workers · 5+ trucks · Al Quoz
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4 nd-prose">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BrandTruckIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight">
                  A Dubai moving company working since 2012
                </h2>
              </div>
              <p>
                We started in 2012 and work from Al Quoz. You can read more{" "}
                <Link href="/about-us">about our company</Link>. Our team has
                more than 10 workers and more than five trucks, including 3-ton
                moving trucks. When a job needs a smaller vehicle or extra
                trucks, we arrange them through partner companies.
              </p>
              <p>
                That matters on moving day. A studio with one lift needs a small
                crew and one trip. A five-bedroom villa needs more hands, more
                wrapping and a loading order planned in advance. We decide the
                crew and the vehicles after we know what you own and how we can
                reach it.
              </p>
              <p>
                People who compare moving companies in Dubai usually want to
                know three things: who will come to the door, what the price
                covers, and who answers if something goes wrong. Our answers are
                simple. Our own crew does the work, and one team leader is your
                contact on the day. The quote lists every job you asked for.
                NewDoor has its own trade licence and insurance, and you can ask
                what the cover includes before you book.
              </p>
              <p>
                We answer calls at all hours, and our crews can also work at
                night. A night or early morning move suits office towers, shift
                workers and buildings with busy lifts, as long as the building
                allows it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Moving services we offer */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl flex items-center gap-3.5">
            <span className="w-12 h-12 bg-white border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
              <BrandBoxIcon className="w-7 h-7" />
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight">
              Moving services we offer
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <DataTable>
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold w-1/3">
                      Service
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Choose it when
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4] nd-prose">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandVillaIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Villa moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      You have several floors, garden furniture or a gated
                      community to deal with.{" "}
                      <Link href="/villa-movers-in-dubai">See villa moving</Link>
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandApartmentIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Apartment moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      Your move depends on a service lift, a loading bay and
                      building approval.{" "}
                      <Link href="/apartment-movers-in-dubai">
                        See apartment moving
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandKeyIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>House moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      You want one team to plan and move a full family
                      household.{" "}
                      <Link href="/house-movers-in-dubai">See house moving</Link>
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandTruckIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Local moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      Both addresses are in Dubai and you want the job done
                      quickly.{" "}
                      <Link href="/local-movers-in-dubai">See local moving</Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandOfficeIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Office moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      You need desks, files and IT equipment moved with little
                      lost working time.{" "}
                      <Link href="/office-movers-in-dubai">
                        See office moving
                      </Link>
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandSofaIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Furniture moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      You are moving a few large pieces, not a whole home.{" "}
                      <Link href="/furniture-movers-in-dubai">
                        See furniture moving
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandPianoIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Piano moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      You own an upright, baby grand or grand piano.{" "}
                      <Link href="/piano-movers-in-dubai">See piano moving</Link>
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandSafeIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Safe and locker moving</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      You have a steel safe that normal lifting cannot handle.{" "}
                      <Link href="/safe-movers-in-dubai">
                        See safe and locker moving
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      <span className="inline-flex items-center gap-2.5">
                        <BrandStorageIcon className="w-6 h-6 text-[#191919] shrink-0" />
                        <span>Furniture storage</span>
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      Your new home is not ready yet, or you need space for a
                      while.{" "}
                      <Link href="/furniture-storage-in-dubai">
                        See furniture storage
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </DataTable>
            </div>

            {/* Half-photo, half-text card inspired by design one.png */}
            <div className="lg:col-span-4 bg-white border border-[#DFE1E4] flex flex-col">
              <ContentImage
                src={officeImg}
                alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="p-6 space-y-4 nd-prose">
                <p>
                  If you are not sure which one fits, start with your home size.
                  Our house movers, villa movers and local movers pack and move
                  full homes, while our office movers plan around your working
                  hours. The full household services cover packing, furniture
                  and transport together. The furniture, piano and safe services
                  are for people who only need help with certain items. The{" "}
                  <Link href="/services">services page</Link> shows all ten side
                  by side.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: What is included in a move */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BrandBoxIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight">
                  What is included in a move
                </h2>
              </div>
              <p>
                A full move covers these jobs. Tell us which ones you need, and
                the quote will list them.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">Packing materials:</strong>{" "}
                    boxes, bubble wrap, stretch film, tape and furniture
                    blankets.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">Packing:</strong> room by
                    room, with fragile boxes marked and kept apart.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">Dismantling:</strong>{" "}
                    beds, wardrobes and tables that will not fit through a door
                    or lift in one piece.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">
                      Loading and transport:
                    </strong>{" "}
                    heavy pieces first, then boxes, held in place with straps.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">
                      Reassembly and placing:
                    </strong>{" "}
                    furniture rebuilt in the room you choose.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">Unpacking:</strong> boxes
                    opened and wrapping taken away, if you ask for it.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>
                    <strong className="text-[#191919]">Fittings:</strong> AC
                    removal, TV mounting and curtain fitting, agreed before the
                    day.
                  </span>
                </li>
              </ul>
              <p>
                You can also split the work. Many customers pack clothes and
                books themselves and leave the kitchen, the glass and the large
                furniture to our professional movers. Others only want transport
                and lifting. Both are fine, and the price changes to match.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="border-t-4 border-[#FFAD2B]">
                <ContentImage
                  src={packingImg}
                  alt="Flat cardboard boxes, bubble wrap, tape, stretch film and folded grey furniture blankets on a tiled floor"
                  ratio="4:3"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: How a move works — Dark Band with Numbered Steps (inspired by design 2.png) */}
      <section className="py-14 md:py-20 bg-[#191919] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#242424] border border-[#333333] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
                  <BrandClipboardIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight">
                  How a move works
                </h2>
              </div>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <li className="bg-[#242424] border border-[#333333] p-5 space-y-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFAD2B] text-[#191919] font-bold text-sm tabular-nums">
                    01
                  </span>
                  <p className="text-[#D0D3D6] text-[15px] leading-relaxed">
                    <strong className="text-white">Tell us about the move.</strong>{" "}
                    Share both addresses, the floor numbers, your date and a
                    list of large items. Photos help.
                  </p>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-5 space-y-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFAD2B] text-[#191919] font-bold text-sm tabular-nums">
                    02
                  </span>
                  <p className="text-[#D0D3D6] text-[15px] leading-relaxed">
                    <strong className="text-white">Get a free quote.</strong>{" "}
                    For bigger homes we suggest a free site visit, because a
                    phone call can miss a narrow staircase or a full storeroom.
                  </p>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-5 space-y-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFAD2B] text-[#191919] font-bold text-sm tabular-nums">
                    03
                  </span>
                  <p className="text-[#D0D3D6] text-[15px] leading-relaxed">
                    <strong className="text-white">Sort out access.</strong> Ask
                    your building or community about its moving permit, lift
                    booking and permitted hours. Do this before you fix the
                    date.
                  </p>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-5 space-y-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFAD2B] text-[#191919] font-bold text-sm tabular-nums">
                    04
                  </span>
                  <p className="text-[#D0D3D6] text-[15px] leading-relaxed">
                    <strong className="text-white">Pack and protect.</strong> We
                    wrap furniture, box smaller items and label each box by
                    room.
                  </p>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-5 space-y-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFAD2B] text-[#191919] font-bold text-sm tabular-nums">
                    05
                  </span>
                  <p className="text-[#D0D3D6] text-[15px] leading-relaxed">
                    <strong className="text-white">
                      Load, move and unload.
                    </strong>{" "}
                    The crew protects the route, loads in a planned order, and
                    carries each box to its room.
                  </p>
                </li>
                <li className="bg-[#242424] border border-[#333333] p-5 space-y-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#FFAD2B] text-[#191919] font-bold text-sm tabular-nums">
                    06
                  </span>
                  <p className="text-[#D0D3D6] text-[15px] leading-relaxed">
                    <strong className="text-white">
                      Check before we leave.
                    </strong>{" "}
                    Walk through both homes with the team leader. Look inside
                    cupboards and on balconies.
                  </p>
                </li>
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="border-r-4 border-b-4 border-[#FFAD2B]">
                <ContentImage
                  src={hallwayImg}
                  alt="Two movers carry sealed cardboard boxes along a bright apartment corridor with floor protection"
                  ratio="4:3"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: How much do movers and packers cost in Dubai? */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 nd-prose">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BrandTagIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight">
                  How much do movers and packers cost in Dubai?
                </h2>
              </div>
              <p>
                Our moves start from AED 683 for a studio. The final price
                depends mainly on how much you own, how easy the access is, and
                how much packing you want us to do.
              </p>

              <DataTable className="border-t-4 border-t-[#FFAD2B]">
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Home size
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Starting price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-5 py-4 font-semibold text-[#191919]">
                      Studio
                    </td>
                    <td className="px-5 py-4 font-bold text-[#191919] text-lg tabular-nums">
                      From AED 683
                    </td>
                  </tr>
                  <tr className="bg-[#F2F2F2]/60">
                    <td className="px-5 py-4 font-semibold text-[#191919]">
                      1-bedroom apartment
                    </td>
                    <td className="px-5 py-4 font-bold text-[#191919] text-lg tabular-nums">
                      From AED 998
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-[#191919]">
                      2-bedroom apartment
                    </td>
                    <td className="px-5 py-4 font-bold text-[#191919] text-lg tabular-nums">
                      From AED 1,418
                    </td>
                  </tr>
                  <tr className="bg-[#F2F2F2]/60">
                    <td className="px-5 py-4 font-semibold text-[#191919]">
                      3-bedroom apartment
                    </td>
                    <td className="px-5 py-4 font-bold text-[#191919] text-lg tabular-nums">
                      From AED 2,048
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-[#191919]">
                      3-bedroom villa
                    </td>
                    <td className="px-5 py-4 font-bold text-[#191919] text-lg tabular-nums">
                      From AED 2,468
                    </td>
                  </tr>
                  <tr className="bg-[#F2F2F2]/60">
                    <td className="px-5 py-4 font-semibold text-[#191919]">
                      5-bedroom villa
                    </td>
                    <td className="px-5 py-4 font-bold text-[#191919] text-lg tabular-nums">
                      From AED 3,308
                    </td>
                  </tr>
                </tbody>
              </DataTable>

              <p>
                These are starting prices, not fixed quotes. Expect to pay more
                if there is no service lift, if the truck must park far from the
                door, or if you have a piano, a safe or a lot of glass. Moves to
                another emirate are priced separately. We accept cash and
                company bank cheques.
              </p>
              <p>
                If budget is your main concern, read about{" "}
                <Link href="/cheap-movers-and-packers-in-dubai">
                  ways to keep a move cheap
                </Link>
                . Packing your own books and clothes is the easiest place to
                start.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <ContentImage
                src={siteVisitImg}
                alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 space-y-4">
                <h3 className="text-xl font-semibold text-[#191919]">
                  What changes your moving cost
                </h3>
                <DataTable>
                  <thead>
                    <tr className="bg-[#191919] text-white">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        Factor
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        How it affects the cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFE1E4] text-sm sm:text-[15px]">
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                        Volume
                      </td>
                      <td className="px-4 py-3">
                        More boxes and furniture need more crew hours or a
                        second trip
                      </td>
                    </tr>
                    <tr className="bg-[#FAFAFA]">
                      <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                        Floor and lift
                      </td>
                      <td className="px-4 py-3">
                        A service lift saves time. Stairs or a shared passenger
                        lift add it
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                        Parking
                      </td>
                      <td className="px-4 py-3">
                        A long walk from the door to the truck slows every
                        single load
                      </td>
                    </tr>
                    <tr className="bg-[#FAFAFA]">
                      <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                        Packing
                      </td>
                      <td className="px-4 py-3">
                        Full packing costs more than transport alone, but it
                        takes days off your own work
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                        Date
                      </td>
                      <td className="px-4 py-3">
                        Month-ends and weekends are in demand, so choice is
                        limited
                      </td>
                    </tr>
                    <tr className="bg-[#FAFAFA]">
                      <td className="px-4 py-3 font-semibold text-[#191919] align-top">
                        Distance
                      </td>
                      <td className="px-4 py-3">
                        A move inside one community costs less than a relocation
                        to another emirate
                      </td>
                    </tr>
                  </tbody>
                </DataTable>
                <p className="text-[15px]">
                  Prices include 5% VAT. Ask for your total in writing before
                  you confirm, so that both sides know the final amount.
                </p>
                <p className="text-[15px] font-semibold text-[#191919]">
                  Send photos of your rooms to 054 707 0472 on WhatsApp to get a
                  price for your own home.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Moving hours and truck rules + Furniture that needs extra planning */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
                <BrandCalendarIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919] leading-tight">
                Moving hours and truck rules in Dubai
              </h2>
            </div>
            <p>
              Since 1 October 2026, trucks have been restricted on some Dubai
              roads.{" "}
              <a
                href="https://www.thenationalnews.com/news/uae/2026/09/27/dubai-to-ban-lorries-from-sheikh-zayed-road-during-peak-hours-from-october-1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                The National reported
              </a>{" "}
              that Sheikh Zayed Road is closed to lorries from 6am to 10pm, and
              that other roads have peak-hour limits. Buildings and gated
              communities set their own moving hours as well.
            </p>
            <p>
              Limits can depend on the weight of the vehicle as well as the
              hour, so the right start time is different for each job. This is
              why we ask for both addresses before we suggest a start time. We
              check the route, the building&apos;s hours and the loading area
              together. If the three do not fit into one day, we split the
              packing and the transport.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-white border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BrandToolsIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919] leading-tight">
                Furniture that needs extra planning
              </h2>
            </div>
            <p>
              Some pieces cause most of the trouble on moving day. Knowing about
              them early saves time.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <li className="bg-white border border-[#DFE1E4] p-5 flex items-start gap-3">
                <BrandToolsIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">Large wardrobes</strong>{" "}
                  often need to come apart. We keep the screws and hinges in a
                  labelled bag so the wardrobe goes back together in the right
                  order.
                </span>
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5 flex items-start gap-3">
                <BrandCrateIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">Glass tabletops</strong>{" "}
                  chip at the edges. They need corner guards and should travel
                  upright, never flat under other items.
                </span>
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5 flex items-start gap-3">
                <BrandSofaIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">L-shaped sofas</strong> may
                  fit the room but not the lift. Measure the longest section
                  before the day.
                </span>
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5 flex items-start gap-3">
                <BrandBoxIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">
                    Fridges and washing machines
                  </strong>{" "}
                  must be emptied, drained and dry before we wrap them.
                </span>
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5 flex items-start gap-3">
                <BrandCrateIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">Marble tables</strong> are
                  heavier than they look. The top travels on its edge, separate
                  from the base.
                </span>
              </li>
              <li className="bg-white border border-[#DFE1E4] p-5 flex items-start gap-3">
                <BrandKeyIcon className="w-7 h-7 text-[#191919] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#191919]">
                    Flat-pack beds and desks
                  </strong>{" "}
                  weaken each time they are rebuilt. Tell us their age, and we
                  will say if moving them whole is safer.
                </span>
              </li>
            </ul>
            <p>
              As furniture movers we handle single pieces too, so you can book a
              sofa or a dining set without booking a full house move.
            </p>
          </div>
        </div>
      </section>

      {/* Section: Need storage between two homes? */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BrandStorageIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight">
                  Need storage between two homes?
                </h2>
              </div>
              <p>
                If your lease ends before the new keys arrive, we can collect
                your furniture and place it in a partner storage facility. The
                facility has CCTV, climate control and fire protection. When
                your home is ready, we deliver everything there. Tell us at the
                quote stage, because items going into storage are packed
                differently from items that will be opened the same evening.
              </p>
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
        </div>
      </section>

      {/* Section: Areas we cover — Dark Directory Band */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 nd-prose-dark">
          <div className="flex items-center gap-3.5">
            <span className="w-12 h-12 bg-[#242424] border border-[#333333] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
              <BrandCompassIcon className="w-7 h-7" />
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight">
              Areas we cover
            </h2>
          </div>
          <p className="max-w-3xl">
            Most of our work is in Dubai. We have guides for{" "}
            <Link href="/movers-and-packers-in-palm-jumeirah">
              Palm Jumeirah
            </Link>
            ,{" "}
            <Link href="/movers-and-packers-in-business-bay">Business Bay</Link>
            , <Link href="/movers-and-packers-in-jvc">JVC</Link>,{" "}
            <Link href="/movers-and-packers-in-jlt">JLT</Link>,{" "}
            <Link href="/movers-and-packers-in-burj-khalifa">
              Burj Khalifa and Downtown
            </Link>
            ,{" "}
            <Link href="/movers-and-packers-in-arabian-ranches">
              Arabian Ranches
            </Link>{" "}
            and <Link href="/movers-and-packers-in-al-warqa">Al Warqa</Link>.
            Each one explains the access points to check in that area.
          </p>
          <p className="text-white font-medium">
            Our crews also work in these parts of the city:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li className="bg-[#242424] border border-[#333333] p-5">
              <strong className="text-white">By the coast:</strong>{" "}
              <Link href="/movers-and-packers-in-jumeirah">
                Jumeirah 1, 2 and 3
              </Link>
              , <Link href="/movers-and-packers-in-la-mer">La Mer</Link> and{" "}
              <Link href="/movers-and-packers-in-al-sufouh">Al Sufouh</Link>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5">
              <strong className="text-white">
                Villa and townhouse communities:
              </strong>{" "}
              <Link href="/movers-and-packers-in-damac-hills-2">
                Damac Hills 2
              </Link>
              , <Link href="/movers-and-packers-in-villanova">Villanova</Link>,{" "}
              <Link href="/movers-and-packers-in-tilal-al-ghaf">
                Tilal Al Ghaf
              </Link>
              , <Link href="/movers-and-packers-in-al-barari">Al Barari</Link>,{" "}
              <Link href="/movers-and-packers-in-jumeirah-park">
                Jumeirah Park
              </Link>{" "}
              and{" "}
              <Link href="/movers-and-packers-in-jumeirah-golf-estates">
                Jumeirah Golf Estates
              </Link>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5 md:col-span-2">
              <strong className="text-white">
                Areas with many apartments:
              </strong>{" "}
              <Link href="/movers-and-packers-in-arjan">Arjan</Link>,{" "}
              <Link href="/movers-and-packers-in-majan">Majan</Link>,{" "}
              <Link href="/movers-and-packers-in-remraam">Remraam</Link>,{" "}
              <Link href="/movers-and-packers-in-motor-city">Motor City</Link>,{" "}
              <Link href="/movers-and-packers-in-dubai-sports-city">
                Dubai Sports City
              </Link>
              ,{" "}
              <Link href="/movers-and-packers-in-dubai-production-city">
                Dubai Production City
              </Link>{" "}
              (IMPZ) and{" "}
              <Link href="/movers-and-packers-in-dubai-silicon-oasis">
                Dubai Silicon Oasis
              </Link>
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5">
              <strong className="text-white">
                Areas with both villas and flats:
              </strong>{" "}
              <Link href="/movers-and-packers-in-al-furjan">Al Furjan</Link> and
              the wider{" "}
              <Link href="/movers-and-packers-in-dubailand">Dubailand</Link>{" "}
              district
            </li>
            <li className="bg-[#242424] border border-[#333333] p-5">
              <strong className="text-white">Family districts:</strong>{" "}
              <Link href="/movers-and-packers-in-nad-al-sheba">
                Nad Al Sheba
              </Link>{" "}
              and{" "}
              <Link href="/movers-and-packers-in-nad-al-hamar">
                Nad Al Hamar
              </Link>
            </li>
          </ul>
          <p className="max-w-3xl pt-2">
            We also move homes and offices to and from other emirates, including{" "}
            <Link href="/movers-and-packers-in-sharjah">Sharjah</Link>,{" "}
            <Link href="/movers-and-packers-in-al-ain">Al Ain</Link>,{" "}
            <Link href="/movers-and-packers-in-ras-al-khaimah">
              Ras Al Khaimah
            </Link>{" "}
            and <Link href="/movers-and-packers-in-fujairah">Fujairah</Link>.
            We do not move goods outside the UAE.
          </p>
        </div>
      </section>

      {/* Section: How to choose + Two-week plan */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
                <BrandShieldIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919] leading-tight">
                How to choose movers and packers in Dubai
              </h2>
            </div>
            <p>
              Compare at least two or three companies, and ask each one the same
              questions:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Does the quote list packing, dismantling and reassembly, or only
                transport?
              </li>
              <li>
                Has someone seen the home, or is the price based on the number
                of bedrooms alone?
              </li>
              <li>
                Which vehicle is coming, and will one trip be enough?
              </li>
              <li>What happens if something is damaged?</li>
              <li>
                Who deals with the building permit and the lift booking?
              </li>
            </ul>
            <p>
              A low price that leaves out dismantling can cost more by the end
              of the day. Ask for the full list in writing.
            </p>
            <p>
              The best movers and packers in Dubai for you are the ones who ask
              questions back. Someone who wants to know about your lift, your
              parking and your largest wardrobe is planning the job. Someone who
              gives a price in ten seconds is guessing.
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-white border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BrandClipboardIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919] leading-tight">
                A simple plan for the last two weeks
              </h2>
            </div>
            <ul className="space-y-3.5">
              <li className="border-l-4 border-[#FFAD2B] pl-4">
                <strong className="text-[#191919]">Two weeks before:</strong>{" "}
                confirm the date, ask for the building permit and book the lift.
                Give away what you do not want to move.
              </li>
              <li className="border-l-4 border-[#FFAD2B] pl-4">
                <strong className="text-[#191919]">One week before:</strong>{" "}
                pack books, spare bedding and anything seasonal. Use up food in
                the freezer.
              </li>
              <li className="border-l-4 border-[#FFAD2B] pl-4">
                <strong className="text-[#191919]">Three days before:</strong>{" "}
                arrange the electricity and water for both homes. Send us photos
                of any item you forgot to mention.
              </li>
              <li className="border-l-4 border-[#FFAD2B] pl-4">
                <strong className="text-[#191919]">The day before:</strong>{" "}
                defrost the freezer, empty the washing machine and pack one bag
                for the first night.
              </li>
              <li className="border-l-4 border-[#FFAD2B] pl-4">
                <strong className="text-[#191919]">Moving day:</strong> keep
                keys, phones, chargers and documents with you, not in the truck.
              </li>
            </ul>
            <p className="pt-1">
              Dubai movers can lift and pack for you, but permits, keys and
              utility accounts have to be in your name. Start those first.
            </p>
          </div>
        </div>
      </section>

      {/* Section: Frequently asked questions */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919] leading-tight">
            Frequently asked questions
          </h2>
          <div className="space-y-3">
            <FaqItem question="How early should I book movers in Dubai?" defaultOpen>
              <p>
                Book one to two weeks ahead for an apartment and two to four
                weeks ahead for a villa. Month-ends and weekends fill first. If
                your date is flexible, a midweek move is usually easier to
                arrange.
              </p>
            </FaqItem>
            <FaqItem question="Can you move me on the same day?">
              <p>
                Yes, we do same-day moves when a crew and a truck are free. Call
                us first and have your building&apos;s permission ready, because
                many buildings will not let a truck unload without it.
              </p>
            </FaqItem>
            <FaqItem question="Do I have to pack anything myself?">
              <p>
                No, we can pack the whole home. Keep passports, jewellery, cash,
                medicine and important papers with you. Do not put them in a box
                or on the truck.
              </p>
            </FaqItem>
            <FaqItem question="Which items will you not carry?">
              <p>
                We do not carry gas cylinders, fuel, fireworks, chemicals or
                anything illegal. Give away or use up open paint, cleaning
                liquids and fresh food before moving day.
              </p>
            </FaqItem>
            <FaqItem question="Do you work at night?">
              <p>
                Yes, our crews can move at night when the building or community
                allows it. Ask your management about noise and lift hours first,
                then tell us the time slot they gave you.
              </p>
            </FaqItem>
            <FaqItem question="Is NewDoor licensed and insured?">
              <p>
                Yes, we hold our own trade licence and insurance. Tell us about
                anything of high value before the day, and ask how the cover
                applies to it.
              </p>
            </FaqItem>
            <FaqItem question="Can I book on WhatsApp?">
              <p>
                Yes. Send photos and your two addresses to 054 707 0472 on
                WhatsApp. Photos of the largest items help us quote faster than
                a written list.
              </p>
            </FaqItem>
            <FaqItem question="What do you need to give me a quote?">
              <p>
                We need both addresses, the floor numbers, your date and a list
                of large items. Tell us about pianos, safes, artwork and marble
                tables too, since they change the crew and the equipment.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section (design 2.png orange panel + white form card) */}
      <QuoteSection heading="Get a free moving quote" idPrefix="home-quote">
        <p>
          Looking for movers and packers in Dubai with a clear plan for your
          home? Call 054 707 0472 or{" "}
          <Link href="/contact-us">send us your moving details</Link>. If your
          home has more than two bedrooms, ask for a free site visit.
        </p>
      </QuoteSection>
    </>
  );
}
