import Link from "next/link";
import heroImg from "@/public/images/about-newdoor-crew-planning-move.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageBanner } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import {
  BrandTruckIcon,
  BrandClipboardIcon,
  BrandVillaIcon,
  BrandShieldIcon,
  BrandClockIcon,
  MapPinIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "About NewDoor Movers and Packers | Al Quoz, Dubai",
  description:
    "NewDoor Movers and Packers has moved homes and offices from Al Quoz, Dubai since 2012. Meet the company: our team, trucks, services and how we work.",
  canonical: "https://newdoormoversandpackers.com/about-us",
  ogImage:
    "https://newdoormoversandpackers.com/images/about-newdoor-crew-planning-move.webp",
  ogImageAlt:
    "Movers and a team leader look at a floor plan on a truck tailgate before starting a move",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://newdoormoversandpackers.com/about-us#webpage",
      url: "https://newdoormoversandpackers.com/about-us",
      name: "About NewDoor Movers and Packers | Al Quoz, Dubai",
      description:
        "NewDoor Movers and Packers has moved homes and offices from Al Quoz, Dubai since 2012. Meet the company: our team, trucks, services and how we work.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/about-newdoor-crew-planning-move.webp",
        caption:
          "Movers and a team leader look at a floor plan on a truck tailgate before starting a move",
      },
      mainEntity: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      breadcrumb: {
        "@id": "https://newdoormoversandpackers.com/about-us#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://newdoormoversandpackers.com/about-us#breadcrumb",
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
          name: "About Us",
          item: "https://newdoormoversandpackers.com/about-us",
        },
      ],
    },
  ],
};

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageBanner
        breadcrumb="About Us"
        h1="About NewDoor Movers and Packers"
      >
        <p>
          NewDoor Movers and Packers is a moving company in Al Quoz, Dubai. We
          started in 2012. Today we move homes, villas, apartments and offices
          across the city, and we take customers to and from the other emirates.
        </p>
      </PageBanner>

      {/* Hero Photo + Our Team and Trucks (inspired by about.png & design one.png) */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 relative">
              <ContentImage
                src={heroImg}
                alt="Movers and a team leader look at a floor plan on a truck tailgate before starting a move"
                ratio="16:9"
                sizes="(max-width: 1024px) 100vw, 58vw"
                preload
              />
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 bg-[#FFAD2B] text-[#191919] px-6 py-4 shadow-md border-l-4 border-[#191919]">
                <p className="text-2xl font-bold leading-none font-[family-name:var(--font-heading)]">
                  Since 2012
                </p>
                <p className="text-sm font-semibold mt-1">
                  Al Quoz, Dubai
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <BrandTruckIcon className="w-7 h-7" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Our team and trucks
                </h2>
              </div>
              <p>
                We have more than ten workers and more than five trucks,
                including 3-ton moving trucks. That is enough for most homes.
                For a very large villa, or a street where a big truck cannot
                stop, we bring in vehicles from partner companies and tell you
                before the day.
              </p>
              <p className="font-semibold text-[#191919]">
                NewDoor has its own trade licence and insurance.
              </p>
              <div className="pt-2">
                <ContentImage
                  src={truckImg}
                  alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
                  ratio="3:2"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Band: How we work */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex items-center gap-3.5">
            <span className="w-12 h-12 bg-[#242424] border border-[#333333] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
              <BrandClipboardIcon className="w-7 h-7" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              How we work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">We look before we quote.</strong>{" "}
                Photos, a video or a free site visit give a better price than a
                guess on the phone.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">We write it down.</strong> Your
                quote lists each job: packing, dismantling, transport,
                rebuilding and any extras.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">
                  We say what we cannot do.
                </strong>{" "}
                We do not carry dangerous goods, and we do not move goods
                outside the UAE. Cleaning, painting and pest control are not our
                work.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6">
              <p>
                <strong className="text-white">
                  We stay for the last check.
                </strong>{" "}
                The team leader walks through both homes with you before
                leaving.
              </p>
            </div>
            <div className="bg-[#242424] border border-[#333333] border-t-2 border-t-[#FFAD2B] p-6 md:col-span-2">
              <p>
                <strong className="text-white">
                  We respect your privacy.
                </strong>{" "}
                Your address, your belongings and your documents are not topics
                for conversation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who we work for, What we do, When we work, Where to find us */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-white border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BrandShieldIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Who we work for
              </h2>
            </div>
            <p>
              Families, couples, students, landlords and small companies all
              move for different reasons. A landlord wants an empty flat by
              noon. A parent wants the cot built before bedtime. An office wants
              its screens working on Monday morning. We ask what matters most to
              you first, and we plan the order of the work around the answer.
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-3 nd-prose">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shrink-0">
                <BrandVillaIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">What we do</h2>
            </div>
            <p>
              Our main work is{" "}
              <Link href="/villa-movers-in-dubai">villa</Link>,{" "}
              <Link href="/apartment-movers-in-dubai">apartment</Link> and{" "}
              <Link href="/house-movers-in-dubai">house moving</Link>, along
              with <Link href="/office-movers-in-dubai">office moves</Link>. We
              also move single pieces of furniture, pianos and steel safes, and
              we arrange storage through a partner facility that has CCTV,
              climate control and fire protection. You will find the complete
              list on our <Link href="/services">services</Link> page.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 bg-[#F2F2F2] border border-[#DFE1E4] border-b-2 border-b-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <BrandClockIcon className="w-7 h-7" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                When we work
              </h2>
            </div>
            <p>
              You can reach us 24 hours a day. We move on weekdays, at weekends
              and at night, as long as your building or community allows it. If
              a crew and a truck are free, we can help on the same day.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <MapPinIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-bold text-[#191919]">
                Where to find us
              </h2>
            </div>
            <p className="font-medium text-[#191919]">
              15 17A St - Al Qouz Ind.second - Al Quoz - Dubai - United Arab
              Emirates
            </p>
            <p>
              Phone and WhatsApp: 054 707 0472
              <br />
              Email: newdoormoversandpackers@gmail.com
            </p>
          </div>
        </div>
      </section>

      <CtaBand heading="Talk to us about your move" variant="closing-overlap">
        <p>
          A free quote costs you nothing but a few photos. Call us, send a
          message or <Link href="/contact-us">use the contact form</Link>, and
          tell us what worries you most about the move. We will start with that.
        </p>
      </CtaBand>
    </>
  );
}
