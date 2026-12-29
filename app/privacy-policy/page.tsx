import Link from "next/link";
import { PageBanner } from "@/components/PageHero";
import { DataTable } from "@/components/DataTable";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "Privacy Policy | NewDoor Movers and Packers",
  description:
    "Read how NewDoor Movers and Packers collects, uses, shares and protects your details when you use our website, ask for a quote or book a move.",
  canonical: "https://newdoormoversandpackers.com/privacy-policy",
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
      "@id": "https://newdoormoversandpackers.com/privacy-policy#webpage",
      url: "https://newdoormoversandpackers.com/privacy-policy",
      name: "Privacy Policy | NewDoor Movers and Packers",
      description:
        "Read how NewDoor Movers and Packers collects, uses, shares and protects your details when you use our website, ask for a quote or book a move.",
      isPartOf: {
        "@id": "https://newdoormoversandpackers.com/#website",
      },
      about: {
        "@id": "https://newdoormoversandpackers.com/#business",
      },
      inLanguage: "en-AE",
      dateModified: "2026-12-29",
      breadcrumb: {
        "@id": "https://newdoormoversandpackers.com/privacy-policy#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://newdoormoversandpackers.com/privacy-policy#breadcrumb",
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
          name: "Privacy Policy",
          item: "https://newdoormoversandpackers.com/privacy-policy",
        },
      ],
    },
  ],
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />

      <PageBanner breadcrumb="Privacy Policy" h1="Privacy Policy">
        <p>Last updated: 29 December 2026</p>
      </PageBanner>

      <article className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 nd-prose">
          <div className="space-y-4">
            <p>
              This policy explains what NewDoor Movers and Packers
              (&quot;NewDoor&quot;, &quot;we&quot;, &quot;us&quot;) does with
              personal information. It covers our website,
              newdoormoversandpackers.com, and the calls, messages, emails and
              forms you use to ask about a move.
            </p>
            <p>
              We have tried to write it in plain language. If something is not
              clear, ask us before you send your details.
            </p>
          </div>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Who is responsible for your information
            </h2>
            <p>
              NewDoor Movers and Packers decides how and why your information is
              used.
            </p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Address: 15 17A St - Al Qouz Ind.second - Al Quoz - Dubai -
                United Arab Emirates
              </li>
              <li>Phone: 054 707 0472</li>
              <li>Email: newdoormoversandpackers@gmail.com</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#191919]">
              The information we collect
            </h2>
            <h3 className="text-xl font-semibold text-[#191919]">
              Details you give us
            </h3>
            <p>When you ask for a quote or book a move, we may receive:</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>your name, phone number and email address</li>
              <li>the address you are leaving and the address you are going to</li>
              <li>your moving date and preferred time</li>
              <li>the size of your home or office</li>
              <li>a list, photos or videos of your belongings</li>
              <li>
                building or community details, such as lift times and permit
                papers
              </li>
              <li>anything else you write in a message</li>
            </ul>
            <p>
              Please do not send card details, passwords, safe codes or alarm
              codes. We do not need them to move your home.
            </p>
            <p>
              If your building asks for identity or tenancy papers, give them to
              the building directly where you can. If you send us a copy because
              the permit requires it, we use it only for that permit.
            </p>

            <h3 className="text-xl font-semibold text-[#191919] pt-2">
              Details collected by the website
            </h3>
            <p>
              When you visit the site, some technical information is collected
              automatically. It can include your IP address, browser, device
              type, approximate location, the pages you open, the time you spend
              on them and the link or advert that brought you to us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Why we use your information
            </h2>
            <p>We use personal information to:</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>answer your question and prepare a quote</li>
              <li>plan the crew, the truck, the packing and the route</li>
              <li>
                give your building or community the vehicle and crew details it
                asks for
              </li>
              <li>contact you before, during and after the move</li>
              <li>keep records of quotes, invoices and payments</li>
              <li>deal with a complaint or a report of damage</li>
              <li>arrange storage, if you book it</li>
              <li>see which pages and adverts are useful, and improve them</li>
              <li>protect the website against misuse</li>
              <li>meet our legal duties in the UAE</li>
            </ul>
            <p>We do not sell your personal information.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              The basis for using it
            </h2>
            <p>
              In most cases we use your information because you asked us for a
              quote or a service, and we cannot provide it without your
              details. In other cases we rely on your consent, for example for
              optional cookies, or on a legal duty, such as keeping financial
              records. If we rely on consent, you can withdraw it at any time.
              That does not affect what was done before you withdrew it.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-[#191919]">
              Cookies and similar tools
            </h2>
            <p>
              Cookies are small files that a website saves on your device. Our
              site uses them, along with similar tools such as tags and pixels,
              for three purposes.
            </p>
            <DataTable>
              <thead>
                <tr className="bg-[#191919] text-white">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Type
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    What it does
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFE1E4]">
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919]">
                    Necessary
                  </td>
                  <td className="px-4 py-3">
                    Keeps the site and the quote form working
                  </td>
                </tr>
                <tr className="bg-[#FAFAFA]">
                  <td className="px-4 py-3 font-semibold text-[#191919]">
                    Analytics
                  </td>
                  <td className="px-4 py-3">
                    Google Analytics shows us how visitors use the site, for
                    example which pages they read
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-[#191919]">
                    Advertising
                  </td>
                  <td className="px-4 py-3">
                    Ad tracking shows us which adverts lead to a call or a form,
                    and may be used to show you relevant adverts later
                  </td>
                </tr>
              </tbody>
            </DataTable>
            <p>
              You can block or delete cookies in your browser settings. The site
              will still open, but some parts may not work as well. Google also
              offers a browser add-on that stops Google Analytics from using
              your data, and you can change your advert choices in your Google
              account.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Who we share information with
            </h2>
            <p>We share only what is needed, and only with:</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                <strong className="text-[#191919]">Our crew,</strong> who need
                the addresses, the contact person and the job list.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Partner transport companies,
                </strong>{" "}
                when a move needs an extra or smaller vehicle.
              </li>
              <li>
                <strong className="text-[#191919]">Our storage partner,</strong>{" "}
                when you book storage.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Building and community management,
                </strong>{" "}
                when they ask for details about the move.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Technology providers,
                </strong>{" "}
                such as website hosting, email, messaging, analytics and
                advertising services.
              </li>
              <li>
                <strong className="text-[#191919]">
                  Professional advisers and insurers,
                </strong>{" "}
                when we handle a claim, an account or a legal matter.
              </li>
              <li>
                <strong className="text-[#191919]">Authorities,</strong> when
                UAE law requires it.
              </li>
            </ul>
            <p>
              These companies may use your information only for the task they
              perform, or as their own privacy terms describe if you deal with
              them directly.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Information stored outside the UAE
            </h2>
            <p>
              Some technology providers, including email, messaging, analytics
              and advertising services, keep data on servers in other countries.
              The data protection rules there may be different from those in the
              UAE. By choosing established providers and sending only what is
              needed, we try to keep that risk low.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              How long we keep it
            </h2>
            <p>We keep information only as long as there is a reason to.</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                Quote requests that do not become a booking are deleted when
                they are no longer useful.
              </li>
              <li>
                Booking, invoice and payment records are kept for the period
                that UAE law requires.
              </li>
              <li>
                Photos and videos of your home are removed once the move is
                complete and any open question about damage is settled.
              </li>
              <li>
                Analytics data is kept for the period set in the analytics tool.
              </li>
            </ul>
            <p>
              You can ask us to delete your details earlier. We will do that
              unless we have to keep them by law or need them for an open claim.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              How we protect it
            </h2>
            <p>
              We limit access to the people who need the information for their
              work, and we use reasonable technical and organisational steps to
              prevent loss, misuse and unauthorised access. No website, email or
              messaging service is completely secure, so we cannot promise
              absolute security. If you believe your information has been
              misused, contact us at once.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Your choices and rights
            </h2>
            <p>Under UAE data protection law, you may have the right to:</p>
            <ul className="space-y-2 pl-5 list-disc marker:text-[#FFAD2B]">
              <li>
                ask what information we hold about you, and receive a copy
              </li>
              <li>correct details that are wrong or out of date</li>
              <li>ask us to delete your information</li>
              <li>ask us to limit or stop a certain use of it</li>
              <li>withdraw your consent</li>
              <li>object to direct marketing</li>
            </ul>
            <p>
              To make a request, email newdoormoversandpackers@gmail.com or call
              054 707 0472. Tell us your name and the phone number you used, so
              that we can find your record. We may ask for proof of identity
              before we share or delete anything. If you are not satisfied with
              our answer, you can raise the matter with the responsible UAE
              authority.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Marketing messages
            </h2>
            <p>
              We contact you about your quote and your move. We send offers or
              news only if you agree, and you can say stop at any time by
              replying to the message or calling us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Links to other websites
            </h2>
            <p>
              Our site may link to other websites, such as news pages, map
              services and social networks. We do not control them, and this
              policy does not apply to them. Read their privacy policy before
              you give them personal details.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Information in the photos you send
            </h2>
            <p>
              Photos of rooms often show more than furniture. Before you send
              them, check for documents, family pictures, screens and house
              keys. If other people appear in a picture, make sure they are
              happy for you to share it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">Children</h2>
            <p>
              Our services are for adults. We do not knowingly collect personal
              information from anyone under 18. If you think a child has sent us
              their details, tell us and we will delete them.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Accuracy of the website
            </h2>
            <p>
              We try to keep the information on our site correct. Moving
              permits, building hours and road rules can change without notice,
              and prices on the site are starting prices. Always confirm the
              details of your own move with us and with your building before you
              rely on them. The{" "}
              <Link href="/terms-and-conditions">terms and conditions</Link>{" "}
              describe how a booking works.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Changes to this policy
            </h2>
            <p>
              We may update this policy when our services, tools or legal duties
              change. The new version will appear on this page with a new date
              at the top. If a change is important and affects you directly, we
              will try to tell you before it takes effect.
            </p>
          </section>

          <section className="bg-[#F2F2F2] border-l-4 border-[#FFAD2B] p-6 space-y-3">
            <h2 className="text-2xl font-bold text-[#191919]">
              Questions about privacy
            </h2>
            <p>
              Write to newdoormoversandpackers@gmail.com, call 054 707 0472 or
              use our <Link href="/contact-us">contact page</Link>. We will
              answer as soon as we can.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
