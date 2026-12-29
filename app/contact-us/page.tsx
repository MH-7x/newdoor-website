import Link from "next/link";
import contactImg from "@/public/images/contact-newdoor-phone-moving-list.webp";
import { PageBanner } from "@/components/PageHero";
import { ContentImage } from "@/components/ContentImage";
import { DataTable } from "@/components/DataTable";
import { QuoteForm } from "@/components/QuoteForm";
import { JsonLd } from "@/components/JsonLd";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  ClockIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import {
  buildPageMetadata,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Contact NewDoor Movers and Packers | Free Quote",
  description:
    "Contact NewDoor Movers and Packers in Al Quoz, Dubai. Call or WhatsApp 054 707 0472 at any hour, or send your moving details for a free quote.",
  canonical: "https://newdoormoversandpackers.com/contact-us",
  ogImage:
    "https://newdoormoversandpackers.com/images/contact-newdoor-phone-moving-list.webp",
  ogImageAlt:
    "A person at a table with moving boxes holds a phone and writes a list of furniture",
});

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://newdoormoversandpackers.com/contact-us#webpage",
      url: "https://newdoormoversandpackers.com/contact-us",
      name: "Contact NewDoor Movers and Packers | Free Quote",
      description:
        "Contact NewDoor Movers and Packers in Al Quoz, Dubai. Call or WhatsApp 054 707 0472 at any hour, or send your moving details for a free quote.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://newdoormoversandpackers.com/images/contact-newdoor-phone-moving-list.webp",
        caption:
          "A person at a table with moving boxes holds a phone and writes a list of furniture",
      },
      mainEntity: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      breadcrumb: {
        "@id": "https://newdoormoversandpackers.com/contact-us#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://newdoormoversandpackers.com/contact-us#breadcrumb",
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
          name: "Contact Us",
          item: "https://newdoormoversandpackers.com/contact-us",
        },
      ],
    },
  ],
};

export default function ContactUsPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageBanner
        breadcrumb="Contact Us"
        h1="Contact NewDoor Movers and Packers"
        actions={
          <>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[50px]"
            >
              <PhoneIcon className="w-5 h-5" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-6 min-h-[50px]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
          </>
        }
      >
        <p>
          Call, send a WhatsApp message or fill in the form. We answer 24 hours
          a day, and quotes and site visits are free.
        </p>
      </PageBanner>

      {/* Two-column Contact Layout (inspired by contact us page.png) */}
      <section className="py-12 md:py-16 lg:py-20 bg-[#F2F2F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact details + What to have ready */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#DFE1E4] p-6 sm:p-8 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Contact details
              </h2>

              <DataTable className="border-0">
                <tbody className="divide-y divide-[#DFE1E4]">
                  <tr>
                    <th
                      scope="row"
                      className="block sm:table-cell pt-3.5 pb-1 sm:py-3.5 sm:pr-4 font-semibold text-[#191919] align-top whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-8 h-8 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                          <PhoneIcon className="w-4 h-4" />
                        </span>
                        <span>Phone and WhatsApp</span>
                      </span>
                    </th>
                    <td className="block sm:table-cell pb-3.5 pl-10 sm:pl-0 sm:py-3.5 font-semibold text-[#191919]">
                      <a
                        href={PHONE_HREF}
                        className="underline decoration-[#FFAD2B] decoration-2 underline-offset-4 whitespace-nowrap"
                      >
                        054 707 0472
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="block sm:table-cell pt-3.5 pb-1 sm:py-3.5 sm:pr-4 font-semibold text-[#191919] align-top whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-8 h-8 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                          <MailIcon className="w-4 h-4" />
                        </span>
                        <span>Email</span>
                      </span>
                    </th>
                    <td className="block sm:table-cell pb-3.5 pl-10 sm:pl-0 sm:py-3.5 break-all">
                      <a
                        href={EMAIL_HREF}
                        className="text-[#191919] font-medium underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                      >
                        newdoormoversandpackers@gmail.com
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="block sm:table-cell pt-3.5 pb-1 sm:py-3.5 sm:pr-4 font-semibold text-[#191919] align-top whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-8 h-8 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                          <MapPinIcon className="w-4 h-4" />
                        </span>
                        <span>Address</span>
                      </span>
                    </th>
                    <td className="block sm:table-cell pb-3.5 pl-10 sm:pl-0 sm:py-3.5">
                      15 17A St - Al Qouz Ind.second - Al Quoz - Dubai - United
                      Arab Emirates
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="block sm:table-cell pt-3.5 pb-1 sm:py-3.5 sm:pr-4 font-semibold text-[#191919] align-top whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-8 h-8 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                          <ClockIcon className="w-4 h-4" />
                        </span>
                        <span>Hours</span>
                      </span>
                    </th>
                    <td className="block sm:table-cell pb-3.5 pl-10 sm:pl-0 sm:py-3.5">
                      Open 24 hours, every day
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="block sm:table-cell pt-3.5 pb-1 sm:py-3.5 sm:pr-4 font-semibold text-[#191919] align-top whitespace-nowrap"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="w-8 h-8 bg-[#191919] text-[#FFAD2B] flex items-center justify-center shrink-0">
                          <MapPinIcon className="w-4 h-4" />
                        </span>
                        <span>Area</span>
                      </span>
                    </th>
                    <td className="block sm:table-cell pb-3.5 pl-10 sm:pl-0 sm:py-3.5">
                      Dubai, with moves to and from the other emirates
                    </td>
                  </tr>
                </tbody>
              </DataTable>
            </div>

            <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#FFAD2B] p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-bold text-[#191919]">
                What to have ready
              </h2>
              <ul className="space-y-2.5 pl-5 list-disc marker:text-[#FFAD2B]">
                <li>Both addresses, with the building or villa name</li>
                <li>Floor numbers, and whether there is a service lift</li>
                <li>Your moving date, and a second date if you have one</li>
                <li>The size of the home or the number of desks</li>
                <li>A list or photos of large and heavy items</li>
                <li>
                  The services you want, such as packing, storage or TV mounting
                </li>
              </ul>
              <p className="pt-1 font-medium text-[#191919]">
                For villas and larger homes, ask for a free site visit. If you
                want to move today, please call instead of using the form.
              </p>
            </div>
          </div>

          {/* Right Column: Request a free quote + Form + Photo beside the form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3 nd-prose">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#191919]">
                Request a free quote
              </h2>
              <p>
                Fill in the form below. We use your details to reply to you and
                prepare your quote. Our{" "}
                <Link href="/privacy-policy">privacy policy</Link> explains how
                we handle them, and our{" "}
                <Link href="/terms-and-conditions">terms and conditions</Link>{" "}
                explain how a booking works.
              </p>
            </div>

            <QuoteForm
              idPrefix="contact-quote"
              submitLabel="Request a free quote"
            />

            <div className="border-t-4 border-[#FFAD2B]">
              <ContentImage
                src={contactImg}
                alt="A person at a table with moving boxes holds a phone and writes a list of furniture"
                ratio="16:9"
                sizes="(max-width: 1024px) 100vw, 58vw"
                preload
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
