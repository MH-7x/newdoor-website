import Link from "next/link";
import { PageBanner } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Terms and Conditions | NewDoor Movers and Packers",
  description:
    "Read the terms for booking a move with NewDoor Movers and Packers: what is included, payment, cancellations, items we do not carry and your duties.",
  canonical: "https://newdoormoversandpackers.com/terms-and-conditions",
  ogImage:
    "https://newdoormoversandpackers.com/images/newdoor-social-share.webp",
  ogImageAlt:
    "Orange and charcoal graphic with the NewDoor Movers and Packers logo",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://newdoormoversandpackers.com/terms-and-conditions#webpage",
      url: "https://newdoormoversandpackers.com/terms-and-conditions",
      name: "Terms and Conditions | NewDoor Movers and Packers",
      description:
        "Read the terms for booking a move with NewDoor Movers and Packers: what is included, payment, cancellations, items we do not carry and your duties.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      dateModified: "2026-12-29",
      breadcrumb: {
        "@id":
          "https://newdoormoversandpackers.com/terms-and-conditions#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id":
        "https://newdoormoversandpackers.com/terms-and-conditions#breadcrumb",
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
          name: "Terms and Conditions",
          item: "https://newdoormoversandpackers.com/terms-and-conditions",
        },
      ],
    },
  ],
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageBanner breadcrumb="Terms and Conditions" h1="Terms and Conditions">
        <p>Last updated: 29 December 2026</p>
      </PageBanner>

      <article className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 nd-prose">
          <p>
            These terms apply when you book a service with NewDoor Movers and
            Packers. &quot;We&quot; and &quot;us&quot; mean NewDoor.
            &quot;You&quot; means the person or company that makes the booking.
            Your written quote is part of the agreement, so please read both.
          </p>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Quotes and prices
            </h2>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Prices on our website are starting prices for normal access and
                a normal amount of furniture. They include 5% VAT.
              </li>
              <li>
                Your own quote is based on the addresses, items and services you
                describe to us.
              </li>
              <li>
                If the job is different on the day, for example because there
                are more items or no working lift, we will agree any extra
                charge with you before we continue.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              What the service includes
            </h2>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                We do only the work listed in the quote. Dismantling,
                reassembly, disconnecting appliances and fitting TVs, curtains
                or AC units must be agreed when you book.
              </li>
              <li>
                We bring normal hand tools. If an item needs a special tool or a
                specialist, tell us in advance. You may have to arrange it.
              </li>
              <li>
                We work in a loft, roof or storage space only if it has safe
                access and enough light.
              </li>
              <li>
                We may use partner companies for extra vehicles or storage.
                Stored items are also covered by the storage terms, which you
                should read before you book.
              </li>
              <li>
                We follow the safety rules of the building and take reasonable
                care of floors, walls and lifts.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Your responsibilities
            </h2>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>Give us correct addresses and phone numbers.</li>
              <li>
                Arrange building permits, lift bookings and parking, and tell us
                the allowed hours.
              </li>
              <li>
                Be present for loading and unloading, or send an adult who can
                decide for you.
              </li>
              <li>Check that your furniture will fit into the new home.</li>
              <li>
                Tell us before the move about fragile, heavy or high-value
                items.
              </li>
              <li>
                Keep cash, jewellery, passports, documents, medicine and keys
                with you.
              </li>
              <li>
                Check both homes before the crew leaves, and sign the receipts,
                delivery notes and item lists for the job.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Items we do not carry
            </h2>
            <p>
              We do not move gas cylinders, fuel, explosives, weapons,
              ammunition, drugs, dangerous chemicals or anything illegal. We can
              also refuse items that carry insects, mould or contamination. We
              may stop work if a place or a load is unsafe.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">Payment</h2>
            <p>
              We accept cash and company bank cheques. The quote shows the
              amount and when it is due.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Changing or cancelling a booking
            </h2>
            <p>
              Tell us as early as possible if you need another date. A
              cancellation or postponement fee may apply, depending on how much
              notice you give. Ask for the amount before you confirm your
              booking.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Damage and insurance
            </h2>
            <p>
              NewDoor has insurance, and the cover has conditions and limits.
              Ask us about them before the move. If something is damaged or
              missing, show the team leader on the day and send us photos as
              soon as you can.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">Delays</h2>
            <p>
              Traffic, weather, road restrictions and building management can
              delay a move. We will contact you quickly and agree a new time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">Privacy</h2>
            <p>
              Our <Link href="/privacy-policy">privacy policy</Link> explains
              how we use your details.
            </p>
          </section>

          <section className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Questions about these terms
            </h2>
            <p>
              Call 054 707 0472, email newdoormoversandpackers@gmail.com or{" "}
              <Link href="/contact-us">contact us</Link> before you book. We are
              happy to explain any point.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
