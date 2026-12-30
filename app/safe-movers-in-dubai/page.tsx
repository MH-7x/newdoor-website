import Link from "next/link";
import heroImg from "@/public/images/safe-movers-dubai-steel-safe-trolley.webp";
import craneImg from "@/public/images/safe-lifting-crane-window-dubai.webp";
import truckImg from "@/public/images/newdoor-moving-truck-dubai.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  SafeIcon,
  ClipboardIcon,
  WrenchIcon,
  TruckIcon,
  ShieldIcon,
  OfficeIcon,
  TagIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Safe Movers in Dubai | Steel Safe & Locker Moving",
  description:
    "Safe movers in Dubai for steel safes, vaults and heavy lockers at home or work. Weight checks, stairs, winches and cranes planned before moving day.",
  canonical: "https://newdoormoversandpackers.com/safe-movers-in-dubai",
  ogImage:
    "https://newdoormoversandpackers.com/images/safe-movers-dubai-steel-safe-trolley.webp",
  ogImageAlt:
    "Two movers tilt a grey steel safe onto a heavy-duty trolley over floor boards in a Dubai home",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/safe-movers-in-dubai#webpage",
      url: "https://newdoormoversandpackers.com/safe-movers-in-dubai",
      name: "Safe Movers in Dubai | Steel Safe & Locker Moving",
      description:
        "Safe movers in Dubai for steel safes, vaults and heavy lockers at home or work. Weight checks, stairs, winches and cranes planned before moving day.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/safe-movers-dubai-steel-safe-trolley.webp",
        caption:
          "Two movers tilt a grey steel safe onto a heavy-duty trolley over floor boards in a Dubai home",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/safe-movers-in-dubai#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/safe-movers-in-dubai#service",
      },
    },
    {
      "@type": "Service",
      "@id": "https://newdoormoversandpackers.com/safe-movers-in-dubai#service",
      name: "Safe Movers in Dubai",
      serviceType: "Safe and Locker Moving",
      url: "https://newdoormoversandpackers.com/safe-movers-in-dubai",
      description:
        "Safe movers in Dubai for steel safes, vaults and heavy lockers at home or work. Weight checks, stairs, winches and cranes planned before moving day.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
      },
      image:
        "https://newdoormoversandpackers.com/images/safe-movers-dubai-steel-safe-trolley.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/safe-movers-in-dubai#breadcrumb",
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
          name: "Safe Movers in Dubai",
          item: "https://newdoormoversandpackers.com/safe-movers-in-dubai",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://newdoormoversandpackers.com/safe-movers-in-dubai#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/safe-movers-in-dubai#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How much time does a safe move need?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "From under an hour for a small safe on a level route to a full day for a heavy one with stairs or a crane.",
          },
        },
        {
          "@type": "Question",
          name: "Can you take a safe up or down stairs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Often, yes, if the stairs are strong and wide enough. We check them first. If they are not suitable, we look at a window or balcony route.",
          },
        },
        {
          "@type": "Question",
          name: "How do you stop the safe from being damaged?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It is wrapped, strapped and kept upright. The door is locked shut, and the handle is padded so that it does not take a knock.",
          },
        },
        {
          "@type": "Question",
          name: "What should I do before you arrive?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Empty the safe, test the lock, note the code somewhere private and move furniture and rugs out of the route.",
          },
        },
        {
          "@type": "Question",
          name: "Is the move covered by insurance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NewDoor has its own insurance and trade licence. Tell us the value of the safe itself, and ask what the cover includes. Contents are not part of the job, because the safe travels empty.",
          },
        },
      ],
    },
  ],
};

export default function SafeMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="slanted-light"
        breadcrumb="Safe Movers in Dubai"
        h1="Safe Movers in Dubai for Steel Safes and Heavy Lockers"
        image={heroImg}
        imageAlt="Two movers tilt a grey steel safe onto a heavy-duty trolley over floor boards in a Dubai home"
      >
        <p>
          This page is about moving a safe: the heavy steel box that holds cash,
          jewellery or important documents. Many people search for safe movers
          and packers in Dubai when they mean careful movers. Here, the safe is
          the item itself. NewDoor&apos;s safe movers in Dubai move home safes,
          office safes, fire cabinets and heavy lockers, using lifting equipment
          that ordinary house movers do not carry.
        </p>
        <p className="font-semibold text-[#191919]">
          Call 054 707 0472 and have the size, the make and the floor number
          ready.
        </p>
      </PageHero>

      {/* Why a safe is different + What we need to know first */}
      <section className="py-12 md:py-16 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <SafeIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why a safe is different from other furniture
              </h2>
            </div>
            <p>
              A small safe can weigh more than a large fridge, and a big one can
              weigh over a tonne. The weight sits in a compact block, so it
              presses hard on a small area of floor. It is also smooth, with
              nothing to hold.
            </p>
            <p>
              Three things usually go wrong when people try to move a safe on
              their own:
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Injury.</strong> A safe that
                starts to tip cannot be caught by hand.
              </li>
              <li>
                <strong className="text-[#191919]">Floor damage.</strong> Tiles
                crack under a narrow trolley wheel, and thresholds break.
              </li>
              <li>
                <strong className="text-[#191919]">A damaged lock.</strong> A
                hard knock can stop the door from opening, even with the correct
                code.
              </li>
            </ul>
            <p>
              That is why we plan a safe move as its own job, even when it is
              part of a full house or office relocation.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                What we need to know first
              </h2>
            </div>
            <ol className="space-y-2.5 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                <strong className="text-[#191919]">Weight.</strong> Look for a
                metal plate on the door or the back. If there is none, send us
                the brand, model or serial number.
              </li>
              <li>
                <strong className="text-[#191919]">Size.</strong> Height, width
                and depth, including the handle.
              </li>
              <li>
                <strong className="text-[#191919]">Position.</strong> Which
                floor it is on, and whether it is bolted down.
              </li>
              <li>
                <strong className="text-[#191919]">Route.</strong> Stairs,
                lifts, door widths, corners and steps at both addresses.
              </li>
              <li>
                <strong className="text-[#191919]">Destination.</strong> The
                exact spot, and the type of floor there.
              </li>
            </ol>
            <p>
              Send photos of the safe and the whole route on WhatsApp. For a
              heavy safe we visit before giving a price.
            </p>

            <div className="pt-4 border-t border-[#DFE1E4] space-y-2">
              <h3 className="text-xl font-semibold text-[#191919]">
                Is the safe bolted to the floor?
              </h3>
              <p>
                Many are. The bolts are reached from the inside, so the safe has
                to be opened by you. We can release standard fixings. If the
                safe is set in concrete or built into a wall, a builder may need
                to free it first.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment our locker movers use */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <WrenchIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#191919]">
                Equipment our locker movers use
              </h2>
            </div>
            <p>The method depends on the route, not only on the weight.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <DataTable className="border-t-4 border-t-[#FFAD2B]">
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Situation
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      How it can be done
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Ground floor, level route
                    </td>
                    <td className="px-4 py-3.5">
                      Heavy-duty trolley, floor boards and straps
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      A few steps or a truck ramp
                    </td>
                    <td className="px-4 py-3.5">Winch, ramp and ropes</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Narrow staircase
                    </td>
                    <td className="px-4 py-3.5">
                      Slow, controlled lowering with straps, after the stairs
                      are checked
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Handrail in the way
                    </td>
                    <td className="px-4 py-3.5">
                      Railing removed and refitted, with the owner&apos;s
                      permission
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Upper floor with no safe route inside
                    </td>
                    <td className="px-4 py-3.5">
                      Passing through a window or balcony with a crane truck or
                      a mini spider crane
                    </td>
                  </tr>
                </tbody>
              </DataTable>

              <p>
                Lifts need special care. Every lift has a weight limit that
                includes the people and the trolley. If the safe is close to
                that limit, it does not go in.
              </p>
              <p>
                A crane outside a building may need approval from the building,
                the community or the authorities. We find that out before
                agreeing a date.
              </p>
            </div>

            <div className="lg:col-span-5">
              <ContentImage
                src={craneImg}
                alt="A wrapped steel safe hangs from a small spider crane beside a villa balcony with a cleared area below"
                ratio="4:3"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How a safe move works — Dark Band with 3:2 Truck Photo */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
                How a safe move works
              </h2>
            </div>

            <ol className="space-y-4 pl-5 list-decimal marker:font-bold marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">Survey.</strong> We check the
                weight, the route and the floors.
              </li>
              <li>
                <strong className="text-white">Method and quote.</strong> You
                are told how we will do it, how many people are coming and what
                it costs.
              </li>
              <li>
                <strong className="text-white">Preparation.</strong> You empty
                the safe. We lay boards, pad corners and clear the path.
              </li>
              <li>
                <strong className="text-white">Moving the safe.</strong> One
                person gives the instructions, and nobody stands below the load.
              </li>
              <li>
                <strong className="text-white">Loading and transport.</strong>{" "}
                The safe is strapped to the truck wall, low and close to the
                front.
              </li>
              <li>
                <strong className="text-white">Placing.</strong> We set it down
                where you want it and check that the door opens and closes.
              </li>
            </ol>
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

      {/* Privacy & Discretion + Lockers + Cost */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Privacy and discretion
                </h2>
              </div>
              <p>
                People prefer not to announce that they own a safe. Tell us if
                you want it wrapped before it leaves the room, moved at a quiet
                hour, or described in a neutral way on the paperwork. Our crews
                can work at night where the building allows it.
              </p>
              <p>
                Move the contents yourself. We ask every customer to empty the
                safe before we arrive and to keep the code private. We never
                need to know what was inside.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <OfficeIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Lockers, cabinets and other heavy items
                </h2>
              </div>
              <p>
                The same crew handles banks of steel lockers from gyms, schools
                and staff rooms, fireproof filing cabinets, and strongroom doors
                that have already been removed. Lockers joined together are
                separated first, because a long row bends when it is lifted.
              </p>
              <p>
                If the safe is part of a bigger move, combine the jobs. Our{" "}
                <Link href="/office-movers-in-dubai">office movers</Link> and{" "}
                <Link href="/villa-movers-in-dubai">villa movers</Link> can
                schedule the safe for the start or the end of the day.
              </p>
            </div>
          </div>

          <div className="bg-white border-l-4 border-[#FFAD2B] border border-[#DFE1E4] p-6 sm:p-8 max-w-4xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TagIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                How much does it cost to move a safe?
              </h2>
            </div>
            <p>
              We quote each safe separately. The weight, the number of steps,
              the equipment and the time all matter. A small safe on the ground
              floor is simple. A heavy one that needs a crane is a project. You
              will have the full price before we lift anything. Message the
              weight and a photo to 054 707 0472.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving a safe
          </h2>
          <div className="space-y-3">
            <FaqItem question="How much time does a safe move need?" defaultOpen>
              <p>
                From under an hour for a small safe on a level route to a full
                day for a heavy one with stairs or a crane.
              </p>
            </FaqItem>
            <FaqItem question="Can you take a safe up or down stairs?">
              <p>
                Often, yes, if the stairs are strong and wide enough. We check
                them first. If they are not suitable, we look at a window or
                balcony route.
              </p>
            </FaqItem>
            <FaqItem question="How do you stop the safe from being damaged?">
              <p>
                It is wrapped, strapped and kept upright. The door is locked
                shut, and the handle is padded so that it does not take a knock.
              </p>
            </FaqItem>
            <FaqItem question="What should I do before you arrive?">
              <p>
                Empty the safe, test the lock, note the code somewhere private
                and move furniture and rugs out of the route.
              </p>
            </FaqItem>
            <FaqItem question="Is the move covered by insurance?">
              <p>
                NewDoor has its own insurance and trade licence. Tell us the
                value of the safe itself, and ask what the cover includes.
                Contents are not part of the job, because the safe travels
                empty.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book safe movers in Dubai"
        idPrefix="safe-quote"
        submitLabel="Describe your safe"
      >
        <p>
          Send the size, the weight and a few photos to 054 707 0472, or{" "}
          <Link href="/contact-us">describe your safe on the form</Link>. We
          will tell you if a visit is needed.
        </p>
      </QuoteSection>
    </>
  );
}
