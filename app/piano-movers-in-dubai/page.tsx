import Link from "next/link";
import heroImg from "@/public/images/piano-movers-dubai-grand-piano-skid-board.webp";
import uprightImg from "@/public/images/upright-piano-moving-dolly-corridor.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  PianoIcon,
  TruckIcon,
  ShieldIcon,
  ApartmentIcon,
  TagIcon,
  ClipboardIcon,
  StorageIcon,
  CalendarIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Piano Movers in Dubai | Upright, Baby Grand & Grand",
  description:
    "Piano movers in Dubai for uprights, baby grands and full concert models. Skid boards, padded wrapping and cooled transport. Get a quote for your piano.",
  canonical: "https://newdoormoversandpackers.com/piano-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/piano-movers-dubai-grand-piano-skid-board.webp",
  ogImageAlt:
    "Movers strap a padded grand piano on its side to a skid board in a bright Dubai living room",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/piano-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/piano-movers-in-dubai",
      name: "Piano Movers in Dubai | Upright, Baby Grand & Grand",
      description:
        "Piano movers in Dubai for uprights, baby grands and full concert models. Skid boards, padded wrapping and cooled transport. Get a quote for your piano.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/piano-movers-dubai-grand-piano-skid-board.webp",
        caption:
          "Movers strap a padded grand piano on its side to a skid board in a bright Dubai living room",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/piano-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/piano-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id": "https://newdoormoversandpackers.com/piano-movers-in-dubai#service",
      name: "Piano Movers in Dubai",
      serviceType: "Piano Moving",
      url: "https://newdoormoversandpackers.com/piano-movers-in-dubai",
      description:
        "Piano movers in Dubai for uprights, baby grands and full concert models. Skid boards, padded wrapping and cooled transport. Get a quote for your piano.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/piano-movers-dubai-grand-piano-skid-board.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/piano-movers-in-dubai#breadcrumb",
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
          name: "Piano Movers in Dubai",
          item: "https://newdoormoversandpackers.com/piano-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/piano-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/piano-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How many hours does a piano move need?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most local piano moves take between two and five hours, depending on the stairs, the lift and the distance.",
          },
        },
        {
          "@type": "Question",
          name: "Do I need to prepare the piano?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Only a little. Remove photos, lamps and sheet music, empty the bench, and clear the way to the door. We do the wrapping.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move a piano from a high floor?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, by the service lift or the stairs if they are suitable. We check the measurements first.",
          },
        },
        {
          "@type": "Question",
          name: "Is a same-day piano move possible?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sometimes, for an upright with easy access. Grand pianos need planning, so please allow a few days.",
          },
        },
        {
          "@type": "Question",
          name: "Will the piano need tuning afterwards?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Probably. Give it time to adjust to the room before the tuner visits.",
          },
        },
        {
          "@type": "Question",
          name: "Can two strong friends move an upright?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We do not advise it. Many uprights weigh 200 kilograms or more, and they fall quickly once they pass the balance point.",
          },
        },
      ],
    },
  ],
};

export default function PianoMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Piano Movers in Dubai"
        h1="Piano Movers in Dubai for Upright and Grand Pianos"
        image={heroImg}
        imageAlt="Movers strap a padded grand piano on its side to a skid board in a bright Dubai living room"
      >
        <p>
          A piano is heavy, but weight is not the hard part. Inside there are
          thousands of small parts, a soundboard that reacts to heat and damp,
          and a finish that shows every scratch. NewDoor&apos;s piano movers in
          Dubai use boards, straps, ramps and lifts made for this job, and we
          move the piano as an instrument, not as furniture.
        </p>
        <p className="font-semibold text-white">
          Call or WhatsApp 054 707 0472 with the make, the type and the floor.
        </p>
      </PageHero>

      {/* Who books a piano move */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <PianoIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Who books a piano move
              </h2>
            </div>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Families moving to a new villa or apartment</li>
              <li>Buyers and sellers of second-hand pianos</li>
              <li>Music schools and teachers</li>
              <li>Hotels, event venues and studios</li>
              <li>
                Homeowners who need a piano out of the way during a renovation
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white border-l-4 border-[#FFAD2B] border border-[#DFE1E4] p-6 sm:p-8 nd-prose">
            <p className="text-[#191919] leading-relaxed">
              You can book the piano on its own or add it to a{" "}
              <Link href="/house-movers-in-dubai">house move</Link> or an{" "}
              <Link href="/apartment-movers-in-dubai">apartment move</Link>. If
              you combine them, we send the right people for the piano and
              schedule it as a separate step.
            </p>
          </div>
        </div>
      </section>

      {/* How we move each type of piano */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
              <ShieldIcon className="w-5 h-5" />
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919]">
              How we move each type of piano
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-3">
              <h3 className="text-xl sm:text-2xl font-semibold text-[#191919]">
                Upright pianos
              </h3>
              <p>
                An upright piano has most of its weight at the back and the top,
                so it wants to fall backwards. We close and secure the lid, wrap
                it in blankets, and strap it to a board or dolly. It stays
                standing for the whole trip. Small front legs are the weak point
                on many models, so we never drag it.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ContentImage
                src={uprightImg}
                alt="Two movers roll a blanket-wrapped upright piano on a dolly along a wide apartment corridor"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 space-y-3">
              <h3 className="text-xl font-semibold text-[#191919]">
                Baby grand pianos
              </h3>
              <p>
                A baby grand piano cannot go through a normal door on its legs.
                We remove the lid if needed, then the pedal unit and the legs,
                one at a time. The body goes onto its long flat side on a padded
                skid board. Each leg is wrapped and marked, because they are not
                always identical.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-6 space-y-3">
              <h3 className="text-xl font-semibold text-[#191919]">
                Concert grand pianos
              </h3>
              <p>
                The method is the same as for a baby grand, with more people and
                a stronger board. A concert grand can be close to three metres
                long, so the question is often the turn into the corridor rather
                than the lift itself. We measure the full route before we agree
                to a date.
              </p>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 space-y-3">
              <h3 className="text-xl font-semibold text-[#191919]">
                Digital pianos
              </h3>
              <p>
                These are lighter, but the keys and sockets break easily. Remove
                the stand, pack the pedals and power supply separately, and keep
                the keyboard flat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our piano moving services in Dubai — Dark Band with 3:2 Truck Photo */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
                Our piano moving services in Dubai
              </h2>
            </div>

            <ol className="space-y-4 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">Check.</strong> We ask for the
                type, size, floors and photos of the route. For grand pianos we
                usually visit.
              </li>
              <li>
                <strong className="text-white">Protection.</strong> Lid closed,
                keys covered, blankets on every side, corner guards on the
                edges.
              </li>
              <li>
                <strong className="text-white">Lifting.</strong> Skid boards,
                ramps, trolleys and lifting equipment, chosen for the route.
              </li>
              <li>
                <strong className="text-white">Piano transport.</strong> The
                piano is strapped to the truck wall in a closed truck, away from
                boxes that could shift.
              </li>
              <li>
                <strong className="text-white">Placing.</strong> We refit the
                legs and pedals and set the piano where you want it, level and
                steady.
              </li>
            </ol>

            <p className="border-l-4 border-[#FFAD2B] pl-4 text-white font-medium">
              Floors, door frames and lift walls are covered along the way.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={truckImg}
              alt="White 3-ton box truck with an orange stripe parked on a Dubai residential street, rear door open"
              ratio="3:2"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Climate + Towers & Villas */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CalendarIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Moving a piano in Dubai&apos;s climate
              </h2>
            </div>
            <p>
              Wood and felt react to changes in heat and humidity. Going from a
              cool room to a hot loading bay and into another cool room is a
              shock for the instrument.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                We keep the time outdoors as short as possible and avoid the
                hottest hours in summer.
              </li>
              <li>
                Leave the piano wrapped for a while at the new home, so that it
                warms or cools slowly.
              </li>
              <li>
                Place it away from direct sun, AC vents and outside doors.
              </li>
              <li>
                Try not to leave it in an empty home with the AC switched off.
              </li>
            </ul>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Pianos in towers and villas
              </h2>
            </div>
            <p>
              In a high-rise, the service lift decides the plan. Measure the
              lift door, the depth and the height, and ask the building for its
              weight limit. An upright normally fits. A grand on its side needs
              a deep lift.
            </p>
            <p>
              In a villa, stairs are the challenge. A straight, wide staircase
              is manageable with enough people. A curved one may not be. When
              there is no good route inside, a balcony lift with a crane can be
              an option, and that needs approval and extra planning.
            </p>
          </div>
        </div>
      </section>

      {/* Cost, After the move & Storage */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How much does piano moving cost?
                </h2>
              </div>
              <p>
                Every piano is quoted individually, because access changes the
                work so much. Tell us:
              </p>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>The make and model, or the length and height</li>
                <li>The floor and lift details at both addresses</li>
                <li>The number of steps, including outdoor ones</li>
                <li>Any tight corners</li>
                <li>The distance between the two addresses</li>
              </ul>
              <p>
                Moves to Sharjah, Abu Dhabi and other emirates are possible. The
                price is agreed before the day.
              </p>
              <p className="font-semibold text-[#191919]">
                Send these details to 054 707 0472 on WhatsApp, and we will tell
                you how we would move it and what it costs.
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                    <ClipboardIcon className="w-5 h-5" />
                  </span>
                  <h2 className="text-2xl font-bold text-[#191919]">
                    After the move
                  </h2>
                </div>
                <p>
                  Do not play it hard on the first evening. Let the piano settle
                  in the new room for about two weeks, then book a tuner. Moving
                  can change the tuning slightly, and the new room&apos;s
                  humidity will change it more. We move the instrument, and a
                  qualified technician should do the tuning and any repair.
                </p>
                <p>
                  Check the finish, the pedals and the keys with our team leader
                  before we go. NewDoor has a trade licence and insurance. If
                  your piano is valuable, tell us its worth in advance and ask
                  how it is covered.
                </p>
              </div>

              <div className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] border border-[#DFE1E4] p-6 sm:p-8 space-y-3 nd-prose">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                    <StorageIcon className="w-5 h-5" />
                  </span>
                  <h2 className="text-2xl font-bold text-[#191919]">
                    Need to store the piano?
                  </h2>
                </div>
                <p>
                  If the new home is not ready, choose climate-controlled space.
                  Our partner&apos;s{" "}
                  <Link href="/furniture-storage-in-dubai">
                    furniture storage
                  </Link>{" "}
                  facility has it. A normal storeroom or garage is a poor place
                  for a piano in summer.
                </p>
                <p>
                  Other heavy pieces to move? See{" "}
                  <Link href="/furniture-movers-in-dubai">
                    furniture movers
                  </Link>{" "}
                  for large tables and cabinets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about piano moving
          </h2>
          <div className="space-y-3">
            <FaqItem
              question="How many hours does a piano move need?"
              defaultOpen
            >
              <p>
                Most local piano moves take between two and five hours,
                depending on the stairs, the lift and the distance.
              </p>
            </FaqItem>
            <FaqItem question="Do I need to prepare the piano?">
              <p>
                Only a little. Remove photos, lamps and sheet music, empty the
                bench, and clear the way to the door. We do the wrapping.
              </p>
            </FaqItem>
            <FaqItem question="Can you move a piano from a high floor?">
              <p>
                Yes, by the service lift or the stairs if they are suitable. We
                check the measurements first.
              </p>
            </FaqItem>
            <FaqItem question="Is a same-day piano move possible?">
              <p>
                Sometimes, for an upright with easy access. Grand pianos need
                planning, so please allow a few days.
              </p>
            </FaqItem>
            <FaqItem question="Will the piano need tuning afterwards?">
              <p>
                Probably. Give it time to adjust to the room before the tuner
                visits.
              </p>
            </FaqItem>
            <FaqItem question="Can two strong friends move an upright?">
              <p>
                We do not advise it. Many uprights weigh 200 kilograms or more,
                and they fall quickly once they pass the balance point.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book piano movers in Dubai"
        idPrefix="piano-quote"
        submitLabel="Tell us about your piano"
      >
        <p>
          Send a photo of the piano, the staircase and the entrance to 054 707
          0472. You can also{" "}
          <Link href="/contact-us">tell us about your piano</Link> on the form,
          and we will reply with the next step.
        </p>
      </QuoteSection>
    </>
  );
}
