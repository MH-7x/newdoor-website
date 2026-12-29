import Link from "next/link";
import heroImg from "@/public/images/movers-packers-al-ain-villa-courtyard.webp";
import truckLoadImg from "@/public/images/truck-load-straps-long-distance-move.webp";
import packingImg from "@/public/images/packing-materials-boxes-bubble-wrap.webp";
import { PageHero } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { FaqItem } from "@/components/FaqItem";
import { JsonLd } from "@/components/JsonLd";
import { QuoteSection } from "@/components/QuoteSection";
import {
  CompassIcon,
  BoxIcon,
  TruckIcon,
  VillaIcon,
  ClipboardIcon,
  TagIcon,
  CalendarIcon,
  StorageIcon,
  ShieldIcon,
} from "@/components/Icons";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Movers and Packers in Al Ain | Villa & Home Moves",
  description:
    "Movers and packers in Al Ain for villas and flats, with long-distance moves to and from Dubai. Plan loading, heat and timing, then get a free quote.",
  canonical: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain",
  ogImage:
    "https://newdoormoversandpackers.com/images/movers-packers-al-ain-villa-courtyard.webp",
  ogImageAlt:
    "Movers carry a covered majlis sofa across a walled villa courtyard with date palms in Al Ain",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#webpage",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain",
      name: "Movers and Packers in Al Ain | Villa & Home Moves",
      description:
        "Movers and packers in Al Ain for villas and flats, with long-distance moves to and from Dubai. Plan loading, heat and timing, then get a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/movers-packers-al-ain-villa-courtyard.webp",
        caption:
          "Movers carry a covered majlis sofa across a walled villa courtyard with date palms in Al Ain",
      },
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#breadcrumb",
      },
      mainEntity: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#service",
      },
    },
    {
      "@type": "Service",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#service",
      name: "Movers and Packers in Al Ain",
      serviceType: "Moving and Packing",
      url: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain",
      description:
        "Movers and packers in Al Ain for villas and flats, with long-distance moves to and from Dubai. Plan loading, heat and timing, then get a free quote.",
      provider: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      areaServed: {
        "@type": "City",
        name: "Al Ain",
        containedInPlace: {
          "@type": "AdministrativeArea",
          name: "Emirate of Abu Dhabi",
        },
      },
      image:
        "https://newdoormoversandpackers.com/images/movers-packers-al-ain-villa-courtyard.webp",
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#breadcrumb",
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
          name: "Movers and Packers in Al Ain",
          item: "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id":
        "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#faq",
      isPartOf: {
        "@id":
          "https://newdoormoversandpackers.com/movers-and-packers-in-al-ain#webpage",
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Should movers have a licence?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Any moving company should have a trade licence, and it is fair to ask about insurance too. NewDoor has both.",
          },
        },
        {
          "@type": "Question",
          name: "Which vehicles do you use?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our trucks include 3-ton box trucks. For more volume, or for narrow access, we arrange other sizes with partner companies.",
          },
        },
        {
          "@type": "Question",
          name: "How do you protect fragile and valuable items?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "They are wrapped twice, boxed tightly and loaded where nothing can press on them. Take jewellery, cash and documents in your own car.",
          },
        },
        {
          "@type": "Question",
          name: "What happens if there is a delay on the road?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The team leader calls you with the new arrival time. Because we plan long moves with spare time, a short delay does not normally affect the unloading.",
          },
        },
        {
          "@type": "Question",
          name: "How will I stay in contact with the crew?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You get the team leader's number, and our office answers day and night on 054 707 0472, by phone or WhatsApp.",
          },
        },
        {
          "@type": "Question",
          name: "What if I have a complaint?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Tell the team leader first, and then the office. Send photos and the box numbers. We look at the job list and the condition of the item, and reply to you directly.",
          },
        },
        {
          "@type": "Question",
          name: "Can you finish a move from Dubai to Al Ain in one day?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "For a flat or a small villa, often yes, if packing is done the day before. A large villa is better over two days.",
          },
        },
      ],
    },
  ],
};

export default function AlAinMoversPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageHero
        variant="photo-blocks"
        breadcrumb="Movers and Packers in Al Ain"
        h1="Movers and Packers in Al Ain for Villas and Family Homes"
        image={heroImg}
        imageAlt="Movers carry a covered majlis sofa across a walled villa courtyard with date palms in Al Ain"
      >
        <p>
          Al Ain is a different kind of move. Homes are spread out, villas are
          common, and the drive from Dubai is long enough that nobody wants to
          do it twice. NewDoor&apos;s movers and packers in Al Ain plan for one
          full, well-packed trip and enough time to unload properly at the end.
        </p>
        <p className="font-semibold text-white">
          We move homes from Dubai to Al Ain, from Al Ain to Dubai, and within
          the city by arrangement. If you are comparing house movers in Al Ain,
          ask each one how it packs for the highway. Call 054 707 0472 for a
          free quote.
        </p>
      </PageHero>

      {/* Why people move to and from Al Ain + Packers and movers in Al Ain: what we do */}
      <section className="py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <CompassIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Why people move to and from Al Ain
              </h2>
            </div>
            <p>
              Families come for space, schools, the university and government
              jobs. Others leave for work in Dubai or Abu Dhabi. Many own or
              rent villas with a majlis, a garden and more furniture than a city
              apartment could hold.
            </p>
            <p>That means three things for your move:</p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                The volume is usually bigger than the number of bedrooms
                suggests.
              </li>
              <li>
                Access is easier than in a tower, because the truck can often
                stop at the gate.
              </li>
              <li>
                Everything has to be right before we leave, since going back for
                a forgotten box costs hours.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <BoxIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Packers and movers in Al Ain: what we do
              </h2>
            </div>
            <p>You can ask for the complete service or choose parts of it.</p>
            <ol className="space-y-3 pl-5 list-decimal marker:font-bold marker:text-[#191919]">
              <li>
                <strong className="text-[#191919]">Survey.</strong> We check the
                home in person or by video. For a villa we ask to see the
                garden, the storeroom and the outside kitchen.
              </li>
              <li>
                <strong className="text-[#191919]">Packing.</strong> All packing
                materials are included when we pack: boxes, wrap, covers and
                labels for each room.
              </li>
              <li>
                <strong className="text-[#191919]">Dismantling.</strong> Beds,
                wardrobes, shelves and long dining tables.
              </li>
              <li>
                <strong className="text-[#191919]">Loading.</strong> Heavy
                pieces first, then boxes, held with straps.
              </li>
              <li>
                <strong className="text-[#191919]">The drive.</strong> Straight
                to the new home, or to storage if the dates do not match.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Unloading and rebuilding.
                </strong>{" "}
                Furniture placed by room, beds first.
              </li>
              <li>
                <strong className="text-[#191919]">Extras.</strong> Unpacking,
                AC removal, curtains and TV mounting on request.
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Loading for a long drive — Dark Band with 4:3 Photo */}
      <section className="py-14 md:py-20 bg-[#191919] text-[#D0D3D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
                Loading for a long drive
              </h2>
            </div>
            <p>
              A load that is good enough for ten minutes in the city can fall
              apart on the highway. For Al Ain we do several things differently.
            </p>
            <ul className="space-y-3 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-white">No empty gaps.</strong> Every
                space is filled, so nothing can slide when the truck brakes.
              </li>
              <li>
                <strong className="text-white">
                  Double protection for glass.
                </strong>{" "}
                Mirrors, screens and tabletops get a second layer and stand
                upright.
              </li>
              <li>
                <strong className="text-white">Straps at two heights.</strong>{" "}
                One set is not enough for tall wardrobes.
              </li>
              <li>
                <strong className="text-white">Heat planning.</strong> The
                inside of a closed truck becomes very hot. Candles, medicine,
                cosmetics, chocolate and small electronics should ride with you
                in the car.
              </li>
              <li>
                <strong className="text-white">A stop to check.</strong> On long
                trips the crew checks the straps on the way.
              </li>
            </ul>
            <p className="border-l-4 border-[#FFAD2B] pl-4 text-white">
              Pack one box marked &quot;open first&quot; and keep it by the
              truck door. Put in the kettle, cups, bedsheets, towels, soap and
              phone chargers. You will arrive tired, and it helps.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ContentImage
              src={truckLoadImg}
              alt="Furniture and boxes packed tightly in a truck, with straps across blankets for a long road trip"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* House movers and packers in Al Ain + Papers to arrange */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <VillaIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  House movers and packers in Al Ain
                </h2>
              </div>
              <p>
                Neighbourhoods here have their own character, and it affects the
                job. Property portals list flats as well as villas in areas such
                as Al Jimi, Al Manaseer and Al Sarooj, while districts like Al
                Foah are known more for villas.
              </p>
              <p>
                <strong className="text-[#191919]">In a villa,</strong> we plan
                around the majlis, the family living area and the bedrooms
                upstairs. Long sofa sections and large carpets take a lot of
                space, so we load them flat along one side. Heavy carved doors,
                swings and garden benches need to be on the list from the start.
              </p>
              <p>
                <strong className="text-[#191919]">In a flat,</strong> the lift
                and the parking matter more. Ask the watchman when moves are
                allowed and where the truck can stop.
              </p>
              <p>
                <strong className="text-[#191919]">
                  On a farm or a large plot,
                </strong>{" "}
                check the last part of the road. Soft sand is a problem for a
                loaded truck. If the ground is not firm, we stop on the paved
                road and carry from there.
              </p>
              <p>
                Our <Link href="/villa-movers-in-dubai">villa movers</Link> page
                explains room-by-room planning, and the{" "}
                <Link href="/house-movers-in-dubai">house movers</Link> page
                covers family schedules and kitchen packing.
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

          <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                <ClipboardIcon className="w-5 h-5" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Papers to arrange before you move
              </h2>
            </div>
            <p>
              Al Ain is part of the emirate of Abu Dhabi, so the system is not
              the same as in Dubai.
            </p>
            <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Tenancy.</strong> Rental
                contracts are registered in Tawtheeq, not Ejari.
              </li>
              <li>
                <strong className="text-[#191919]">Utilities.</strong> The
                electricity and water company is different from Dubai&apos;s.
                Close the old account and open the new one early, and ask how
                long the connection takes.
              </li>
              <li>
                <strong className="text-[#191919]">Community approval.</strong>{" "}
                If you leave a managed community in Dubai, you may need a
                move-out permit. The same goes for a compound in Al Ain.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Schools and medical files.
                </strong>{" "}
                Ask for transfer papers a few weeks ahead. They take longer than
                the move.
              </li>
            </ul>
            <p>
              We can give your building or compound the vehicle and crew details
              it needs. The applications themselves must come from you.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing, Tips, Storage, Summer & Why NewDoor */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <TagIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  How much does it cost to move to Al Ain?
                </h2>
              </div>
              <p>
                We do not publish one price for Al Ain, because the distance and
                the volume change it so much. For orientation, our Dubai moves
                start from AED 998 for a one-bedroom flat and AED 2,468 for a
                villa with three bedrooms. Prices include 5% VAT. A move to or
                from Al Ain costs more than that because of the travel.
              </p>
              <DataTable className="border-t-4 border-t-[#FFAD2B]">
                <thead>
                  <tr className="bg-[#191919] text-white">
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      Part of the cost
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-semibold">
                      What makes it bigger
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Truck and driving
                    </td>
                    <td className="px-4 py-3.5">
                      A second truck, or a second trip
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Crew time
                    </td>
                    <td className="px-4 py-3.5">
                      Packing on the same day, stairs, long carries
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Materials
                    </td>
                    <td className="px-4 py-3.5">
                      Many glass, wood or leather pieces
                    </td>
                  </tr>
                  <tr className="bg-[#FAFAFA]">
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Extras
                    </td>
                    <td className="px-4 py-3.5">
                      TV mounting, curtain fitting, unpacking
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3.5 font-semibold text-[#191919] align-top">
                      Storage
                    </td>
                    <td className="px-4 py-3.5">
                      A gap between leaving and arriving
                    </td>
                  </tr>
                </tbody>
              </DataTable>

              <div className="pt-4 border-t border-[#DFE1E4] space-y-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#191919]">
                  Cheap movers and packers in Al Ain: how to save
                </h3>
                <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                  <li>
                    Reduce the volume until it fits one truck. This is by far
                    the biggest saving.
                  </li>
                  <li>
                    Sell very large items in the city you are leaving, and buy
                    again where you arrive.
                  </li>
                  <li>
                    Pack the boxes yourself and leave the furniture to us.
                  </li>
                  <li>
                    Be flexible by a day or two, so we can plan the trip well.
                  </li>
                  <li>Finish everything before the crew arrives.</li>
                </ul>
                <p>
                  You can find more advice on the{" "}
                  <Link href="/cheap-movers-and-packers-in-dubai">
                    cheap movers
                  </Link>{" "}
                  page.
                </p>
                <p className="font-semibold text-[#191919]">
                  Send your list and both locations to 054 707 0472, and we will
                  tell you what the full trip costs.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                  Tips for a calmer move
                </h2>
              </div>
              <p>
                <strong className="text-[#191919]">Four weeks before.</strong>{" "}
                Walk through the villa and decide what is worth the trip. Old
                mattresses and broken garden chairs are not.
              </p>
              <p>
                <strong className="text-[#191919]">Two weeks before.</strong>{" "}
                Book the date, the utilities and the school papers. Start on the
                storeroom.
              </p>
              <p>
                <strong className="text-[#191919]">One week before.</strong>{" "}
                Pack guest rooms, books and decorations. Take photos of
                electronics before you unplug them.
              </p>
              <p>
                <strong className="text-[#191919]">The day before.</strong> Fill
                the car, charge the phones and clean the fridge. Get some sleep,
                because the day will be long.
              </p>
              <p>
                <strong className="text-[#191919]">Moving day.</strong> Someone
                should be at each end if possible. One person closes the old
                home, and the other opens the new one and turns on the AC before
                the furniture arrives.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4 border-t border-[#DFE1E4]">
            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-7 space-y-3 nd-prose">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <StorageIcon className="w-5 h-5" />
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
                  If there is a gap between homes
                </h2>
              </div>
              <p>
                A villa may need painting or repairs before you can move in. We
                can keep your belongings with our storage partner and deliver
                them later. The facility has CCTV, climate control and fire
                protection. Read the{" "}
                <Link href="/furniture-storage-in-dubai">
                  furniture storage
                </Link>{" "}
                page first, because items for storage are cleaned and wrapped in
                a different way.
              </p>
            </div>

            <div className="bg-[#F2F2F2] border border-[#DFE1E4] p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                  <CalendarIcon className="w-5 h-5" />
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#191919]">
                  Moving in the summer months
                </h2>
              </div>
              <p>
                Al Ain is dry and very hot in summer, and many family moves
                happen exactly then, during the school holidays. Plan around the
                temperature.
              </p>
              <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>
                  Start loading at first light, or in the evening if your
                  community accepts it.
                </li>
                <li>
                  Keep the AC on in the old home until the last box is out.
                </li>
                <li>
                  Do not leave leather sofas, wooden tables or mattresses
                  standing in the sun beside the truck.
                </li>
                <li>
                  Put water and a cool room at the crew&apos;s disposal. A
                  rested crew handles furniture better.
                </li>
                <li>Move plants in your own car, watered two days before.</li>
              </ul>
            </div>

            <div className="bg-[#191919] text-[#D0D3D6] border-t-4 border-[#FFAD2B] p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                  <ShieldIcon className="w-5 h-5" />
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Why NewDoor for a long-distance move
                </h2>
              </div>
              <p>
                You will deal with one company from the first box to the last.
                NewDoor has worked since 2012 from Al Quoz in Dubai, with its
                own crew, its own trucks and its own trade licence and
                insurance. For very large villas we add partner vehicles, and we
                tell you when we do.
              </p>
              <p>
                We are also clear about our limits. We do not have a branch in
                Al Ain, and we do not move goods outside the UAE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2] border-t border-[#DFE1E4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
            Frequently asked questions about moving in Al Ain
          </h2>
          <div className="space-y-3">
            <FaqItem question="Should movers have a licence?" defaultOpen>
              <p>
                Yes. Any moving company should have a trade licence, and it is
                fair to ask about insurance too. NewDoor has both.
              </p>
            </FaqItem>
            <FaqItem question="Which vehicles do you use?">
              <p>
                Our trucks include 3-ton box trucks. For more volume, or for
                narrow access, we arrange other sizes with partner companies.
              </p>
            </FaqItem>
            <FaqItem question="How do you protect fragile and valuable items?">
              <p>
                They are wrapped twice, boxed tightly and loaded where nothing
                can press on them. Take jewellery, cash and documents in your
                own car.
              </p>
            </FaqItem>
            <FaqItem question="What happens if there is a delay on the road?">
              <p>
                The team leader calls you with the new arrival time. Because we
                plan long moves with spare time, a short delay does not normally
                affect the unloading.
              </p>
            </FaqItem>
            <FaqItem question="How will I stay in contact with the crew?">
              <p>
                You get the team leader&apos;s number, and our office answers
                day and night on 054 707 0472, by phone or WhatsApp.
              </p>
            </FaqItem>
            <FaqItem question="What if I have a complaint?">
              <p>
                Tell the team leader first, and then the office. Send photos and
                the box numbers. We look at the job list and the condition of
                the item, and reply to you directly.
              </p>
            </FaqItem>
            <FaqItem question="Can you finish a move from Dubai to Al Ain in one day?">
              <p>
                For a flat or a small villa, often yes, if packing is done the
                day before. A large villa is better over two days.
              </p>
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Closing Quote Section */}
      <QuoteSection
        heading="Book movers and packers in Al Ain"
        idPrefix="al-ain-quote"
        submitLabel="Send your Al Ain moving plan"
      >
        <p>
          Send both locations, a short video of the home and your preferred
          week. Call 054 707 0472 or{" "}
          <Link href="/contact-us">send your Al Ain moving plan</Link>. We will
          tell you if it fits in one truck.
        </p>
      </QuoteSection>
    </>
  );
}
