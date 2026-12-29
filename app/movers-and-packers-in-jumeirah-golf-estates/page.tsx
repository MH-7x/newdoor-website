import Link from "next/link";
import heroImg from "@/public/images/jumeirah-golf-estates-villa-movers-fairway.webp";
import wrappingImg from "@/public/images/furniture-wrapping-sofa-blanket.webp";
import siteVisitImg from "@/public/images/mover-site-visit-checklist.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  ClipboardIcon,
  ClockIcon,
  VillaIcon,
  BoxIcon,
  ShieldIcon,
  ApartmentIcon,
  StorageIcon,
  TagIcon,
  CompassIcon,
  CheckIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Jumeirah Golf Estates | Golf Villas",
  description:
    "Movers and packers in Jumeirah Golf Estates for golf villas, townhouses and flats. Entry permits, the four-hour rule and free home visits.",
  canonical:
    "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates",
  ogImage:
    "https://newdoormoversandpackers.com/images/jumeirah-golf-estates-villa-movers-fairway.webp",
  ogImageAlt:
    "Movers carry a covered armchair along a villa terrace that looks over a green fairway in Jumeirah Golf Estates",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates",
      name: "Movers and Packers in Jumeirah Golf Estates | Golf Villas",
      description:
        "Movers and packers in Jumeirah Golf Estates for golf villas, townhouses and flats. Entry permits, the four-hour rule and free home visits.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/jumeirah-golf-estates-villa-movers-fairway.webp",
        caption:
          "Movers carry a covered armchair along a villa terrace that looks over a green fairway in Jumeirah Golf Estates",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#service",
      name: "Movers and Packers in Jumeirah Golf Estates",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates",
      description:
        "Movers and packers in Jumeirah Golf Estates for golf villas, townhouses and flats. Entry permits, the four-hour rule and free home visits.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "Place",
        name: "Jumeirah Golf Estates",
        containedInPlace: {
          "@type": "City",
          name: "Dubai",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/jumeirah-golf-estates-villa-movers-fairway.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#breadcrumb",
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
          name: "Movers and Packers in Jumeirah Golf Estates",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-jumeirah-golf-estates#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Who applies for the entry permit?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The resident or owner normally makes the request. We send you every document you need from our side.",
          },
        },
        {
          "@type": "Question",
          name: "Can you move furniture across the golf course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The course is not a route for movers. We use the street and the side path.",
          },
        },
        {
          "@type": "Question",
          name: "Is Sunday possible?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We did not find a published rule about it. Please ask the community office before you choose the day.",
          },
        },
        {
          "@type": "Question",
          name: "Do you serve all the sub-communities?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, on both the Earth and the Fire side, as well as the apartment areas.",
          },
        },
        {
          "@type": "Question",
          name: "Can you pack the house while we are travelling?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, if someone you trust is present with the keys and the permit. We send the inventory with photos.",
          },
        },
        {
          "@type": "Question",
          name: "Do you take care of outdoor kitchens?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We move free-standing grills and fridges. Built-in units stay, and gas must be disconnected by a technician.",
          },
        },
      ],
    },
  ],
};

export default function JumeirahGolfEstatesMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="dark-split"
        breadcrumb="Movers and Packers in Jumeirah Golf Estates"
        h1="Movers and Packers in Jumeirah Golf Estates for Golf Villas and Flats"
        image={heroImg}
        imageAlt="Movers carry a covered armchair along a villa terrace that looks over a green fairway in Jumeirah Golf Estates"
      >
        <p>
          On a golf course, everybody notices a truck in the wrong place.
          NewDoor&apos;s movers and packers in Jumeirah Golf Estates work inside
          the community&apos;s own rules, keep off the grass and finish without
          leaving a mark on the kerb.
        </p>
        <p className="font-semibold text-white">
          To begin, tell us your sub-community and home type on 054 707 0472.
        </p>
      </PageHero>

      {/* The rules that matter on moving day */}
      <section className="py-12 md:py-16 bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The rules that matter on moving day
              </h2>
            </div>
            <p>
              Jumeirah Golf Estates, often shortened to JGE, has published its
              community rules. They do not include a chapter on removals, but
              several points affect one:
            </p>
          </div>

          <div className="bg-[#F2F2F2] border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8">
            <ul className="space-y-3.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Entry permits.</strong>{" "}
                Service providers and contractors need an approved entry permit
                from the Community Manager. Request it early and ask if it also
                covers movers.
              </li>
              <li>
                <strong className="text-[#191919]">Four hours.</strong>{" "}
                Commercial vehicles may stay for a short time only, up to four
                hours, while they provide a service.
              </li>
              <li>
                <strong className="text-[#191919]">Street parking.</strong>{" "}
                Oversized vehicles may not park on the street, with an exception
                for delivery and removal vehicles working for a resident.
              </li>
              <li>
                <strong className="text-[#191919]">Damage.</strong> The owner is
                responsible for the acts of house movers, including damage to
                shared facilities.
              </li>
              <li>
                <strong className="text-[#191919]">Access cards.</strong> Car
                stickers and cards must be returned when you leave.
              </li>
            </ul>
          </div>

          <div className="max-w-4xl space-y-3">
            <p>
              Rules are updated, so confirm them with the community office. Also
              ask about weekends and the largest vehicle allowed, because the
              document we read does not give moving days or gate hours.
            </p>
            <p className="font-semibold text-[#191919]">
              We provide the trade licence, vehicle papers and crew names for
              your request.
            </p>
          </div>
        </div>
      </section>

      {/* Dark numbered step band: How we work within four hours */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClockIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                How we work within four hours
              </h2>
            </div>
            <p>
              A big villa cannot be packed and loaded in four hours by one team.
              It does not need to be.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4 list-decimal list-inside marker:font-bold marker:text-[#FFAD2B]">
            <li className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-5 sm:p-6">
              <strong className="text-white">The day before:</strong> our
              packers arrive in a small vehicle and prepare the house.
            </li>
            <li className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-5 sm:p-6">
              <strong className="text-white">Early on moving day:</strong>{" "}
              furniture is dismantled, wrapped and brought close to the door.
            </li>
            <li className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-5 sm:p-6">
              <strong className="text-white">Then the truck enters:</strong> the
              four hours are used for loading alone.
            </li>
            <li className="bg-[#232323] border border-[#343434] border-t-4 border-t-[#FFAD2B] p-5 sm:p-6">
              <strong className="text-white">For larger homes:</strong> a second
              truck enters after the first one leaves.
            </li>
          </ol>

          <p className="text-white font-semibold">
            The clock at the gate is no longer a problem. It simply becomes part
            of the plan.
          </p>
        </div>
      </section>

      {/* Villa movers + Golf villa movers */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <VillaIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa movers in Jumeirah Golf Estates
              </h2>
            </div>
            <p>
              There are sixteen communities around the Earth and Fire courses.
              Villas have three to six bedrooms and private gardens. Villa
              movers in Jumeirah Golf Estates should ask on which side the
              garden lies. If it faces the course, nobody may cross the fairway
              with furniture, even if that is the shortest way.
            </p>
            <p className="font-semibold text-[#191919]">
              What we look at during a visit:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                the width of the side path between the villa and the wall
              </li>
              <li>the height of the entrance hall and any chandelier</li>
              <li>the stairs, the landing and the rooms above the garage</li>
              <li>glass fences and terraces that need covers</li>
              <li>
                the size of the outdoor furniture and the kitchen outside
              </li>
            </ul>
            <p>
              You can compare this with our general{" "}
              <Link href="/villa-movers-in-dubai">villa moving service</Link>.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Golf villa movers in Dubai: packing for people who play
              </h2>
            </div>
            <p>
              Some things appear in almost every home beside a course. Golf
              villa movers in Dubai should pack them properly.
            </p>
            <div className="space-y-3">
              <p>
                <strong className="text-[#191919]">Clubs and bags.</strong> Put
                a towel around the heads and close the travel cover. We carry
                bags upright.
              </p>
              <p>
                <strong className="text-[#191919]">Trophies and frames.</strong>{" "}
                Wrap each one alone and photograph the shelf first, so it can be
                arranged again.
              </p>
              <p>
                <strong className="text-[#191919]">
                  Simulators and screens.
                </strong>{" "}
                The supplier should disconnect the sensor and the projector. We
                move the frame, the mat and the screen roll.
              </p>
              <p>
                <strong className="text-[#191919]">Golf carts.</strong> We do
                not transport them unless we have agreed it in advance. The
                battery and the weight need a suitable vehicle.
              </p>
              <p>
                <strong className="text-[#191919]">Shoes.</strong> Clean and dry
                them. Grass in a closed box is not a pleasant surprise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury villa movers in JGE */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Luxury villa movers in JGE
              </h2>
            </div>
            <p>
              Homes with a gallery wall, a wine room or a grand piano deserve
              more time. Luxury villa movers in JGE prepare a separate sheet for
              these items, with a photo, the size, the packing method and the
              new position.
            </p>
            <p>
              Wine travels best early in the morning, in a cooled car and not in
              a truck. Paintings are packed between boards. Sculptures get a
              base so they cannot roll. For a grand piano, please read the{" "}
              <Link href="/piano-movers-in-dubai">piano page</Link>, because it
              needs its own equipment.
            </p>
            <p>
              If something is worth more than the rest of the room together,
              tell your insurer before the move and ask what kind of packing
              they expect.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={wrappingImg}
              alt="Two movers wrap a grey fabric sofa in padded blankets and clear film in a living room"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Apartment movers + Townhouses beside the course */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ApartmentIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Apartment movers in Jumeirah Golf Estates
              </h2>
            </div>
            <p>
              Al Andalus is the best-known apartment area here, and newer
              projects such as Redwood Park have added homes. Flats have one to
              four bedrooms. Apartment movers in Jumeirah Golf Estates deal with
              a lift, a basement and the entry permit for the community, all in
              one morning.
            </p>
            <p className="font-semibold text-[#191919]">
              Ask building management for:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>a service lift and the time reserved for you</li>
              <li>the maximum height of the basement</li>
              <li>a loading place at street level</li>
              <li>the refundable deposit, if there is one</li>
            </ul>
            <p>
              Prices for flats start from AED 998 with one bedroom, AED 1,418
              with two and AED 2,048 with three.
            </p>
          </div>

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <StorageIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Townhouses beside the course
              </h2>
            </div>
            <p>
              Two to four-bedroom townhouses have less storage and closer
              neighbours. If you are leaving a larger house, decide early what
              will not come. A garage full of furniture is not only annoying.
              Community rules expect the car to be there.
            </p>
            <p>
              We can carry the surplus to a partner&apos;s{" "}
              <Link href="/furniture-storage-in-dubai">storage facility</Link>{" "}
              and bring single pieces back when you have decided.
            </p>
          </div>
        </div>
      </section>

      {/* Villa prices and the free visit */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <ContentImage
              src={siteVisitImg}
              alt="A mover with a clipboard measures the width of a wardrobe while the homeowner points to it"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Villa prices and the free visit
              </h2>
            </div>
            <p>
              A move from a three-bedroom villa starts at AED 2,468, and from a
              five-bedroom villa at AED 3,308. Prices include 5% VAT.
            </p>
            <p>
              Expect a higher figure if we pack everything, build crates, move a
              piano or need two trucks. Our visit is free and gives you a list
              with each service. Nothing on it is hidden in small print, and you
              can remove what you do not need.
            </p>
            <p className="font-semibold text-[#191919]">
              To book the visit, call 054 707 0472 and tell us your cluster.
            </p>
          </div>
        </div>
      </section>

      {/* Reaching the community + House shifting without upsetting the green */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-y border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Reaching the community
              </h2>
            </div>
            <p>
              Sheikh Mohammed bin Zayed Road runs along the estate, and a metro
              station at Jumeirah Golf Estates makes the area easy to find.
              During big golf events, traffic and gate rules can change. Look at
              the event calendar before you fix a date in the winter season.
            </p>
            <p>
              For a move from the coast, the trip is not long, but trucks cannot
              use Sheikh Zayed Road in the daytime. We choose an inland road.
            </p>
          </div>

          <div className="lg:col-span-7 bg-[#191919] text-[#D0D3D6] border-l-4 border-[#FFAD2B] p-6 sm:p-8 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              House shifting without upsetting the green
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  We lay boards when a trolley has to pass over paving near the
                  lawn.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Sprinklers should be off from the previous evening.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Wrapping is collected immediately, so nothing blows onto the
                  course.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  Engines are off while we load.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckIcon className="w-3.5 h-3.5" />
                </span>
                <span className="text-white">
                  The crew keeps the noise low in the early hours.
                </span>
              </li>
            </ul>
            <p>
              These are small things. They are also the reason why a neighbour
              may smile at your truck instead of calling security.
            </p>
          </div>
        </div>
      </section>

      {/* The company */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F2F2F2] border-l-4 border-[#191919] p-6 sm:p-8 space-y-4 max-w-4xl">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ShieldIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                The company
              </h2>
            </div>
            <p>
              NewDoor has been a Dubai mover since 2012. The company is licensed
              and insured, and the crew and trucks are its own. When you talk to
              movers in Jumeirah Golf Estates, ask how they handle the four-hour
              rule. If they have never heard of it, your driver may be the one
              who explains it to the guard.
            </p>
            <p>
              The visit is the best way to test a moving company in Jumeirah
              Golf Estates. Professional movers measure the stairs, ask about
              the garden and write everything down. Our furniture movers can
              also come for one large piece after the main relocation.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Jumeirah Golf Estates
          </h2>
          <div className="space-y-3">
            <FaqItem question="Who applies for the entry permit?" defaultOpen>
              <p>
                The resident or owner normally makes the request. We send you
                every document you need from our side.
              </p>
            </FaqItem>
            <FaqItem question="Can you move furniture across the golf course?">
              <p>
                No. The course is not a route for movers. We use the street and
                the side path.
              </p>
            </FaqItem>
            <FaqItem question="Is Sunday possible?">
              <p>
                We did not find a published rule about it. Please ask the
                community office before you choose the day.
              </p>
            </FaqItem>
            <FaqItem question="Do you serve all the sub-communities?">
              <p>
                Yes, on both the Earth and the Fire side, as well as the
                apartment areas.
              </p>
            </FaqItem>
            <FaqItem question="Can you pack the house while we are travelling?">
              <p>
                Yes, if someone you trust is present with the keys and the
                permit. We send the inventory with photos.
              </p>
            </FaqItem>
            <FaqItem question="Do you take care of outdoor kitchens?">
              <p>
                We move free-standing grills and fridges. Built-in units stay,
                and gas must be disconnected by a technician.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Nearby places */}
      <section className="py-10 md:py-12 bg-white border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 nd-prose">
          <h2 className="text-2xl font-bold text-[#191919]">Nearby places</h2>
          <p>
            Our crews also visit{" "}
            <Link href="/movers-and-packers-in-dubai-sports-city">
              Dubai Sports City
            </Link>
            ,{" "}
            <Link href="/movers-and-packers-in-dubai-production-city">
              Dubai Production City
            </Link>{" "}
            and <Link href="/movers-and-packers-in-damac-hills">Damac Hills</Link>
            .
          </p>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Schedule movers and packers in Jumeirah Golf Estates"
        idPrefix="jge-quote"
        submitLabel="Book a free home visit"
      >
        <p>
          Send us your sub-community, the number of bedrooms and any special
          pieces. Use WhatsApp or phone, 054 707 0472, or{" "}
          <Link href="/contact-us">book a free home visit</Link>.
        </p>
      </QuoteSection>
    </>
  );
}
