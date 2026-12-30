import Link from "next/link";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#191919] text-[#B5B8BB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Top Row: Brand & Summary Left, Prominent Phone / Email / Address Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10 border-b border-[#2E2E2E]">
          <div className="lg:col-span-6 space-y-5">
            <Link
              href="/"
              className="inline-block"
              aria-label="NewDoor Movers and Packers — Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-white.svg"
                alt="NewDoor Movers and Packers"
                width={210}
                height={45}
                className="h-10 sm:h-11 w-auto"
              />
            </Link>
            <p className="text-[15px] leading-relaxed text-[#D0D3D6] max-w-sm">
              NewDoor Movers and Packers moves homes and offices in Dubai and to
              the other emirates. Based in Al Quoz since 2012, and open 24
              hours.
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-10 space-y-3">
            <p>
              <a
                href={PHONE_HREF}
                className="inline-block font-[family-name:var(--font-heading)] text-3xl sm:text-[38px] font-bold leading-none text-[#FFAD2B] hover:text-white transition-colors tabular-nums tracking-tight"
              >
                {PHONE_DISPLAY}
              </a>
            </p>
            <p>
              <a
                href={EMAIL_HREF}
                className="text-[15px] font-medium text-white hover:text-[#FFAD2B] transition-colors break-all"
              >
                {EMAIL_ADDRESS}
              </a>
            </p>
            <p className="text-[15px] leading-relaxed text-[#B5B8BB] max-w-sm">
              15 17A St, Al Quoz Industrial Second, Al Quoz, Dubai, United Arab
              Emirates
            </p>
          </div>
        </div>

        {/* Middle Row: Services (2 cols), Areas (3 cols), Company (1 col) */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Services */}
          <div className="md:col-span-12 lg:col-span-5">
            <h2 className="text-[17px] font-bold text-white mb-5">Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px]">
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/villa-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Villa Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apartment-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Apartment Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/house-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    House Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/local-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Local Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/office-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Office Movers in Dubai
                  </Link>
                </li>
              </ul>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/furniture-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Furniture Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/cheap-movers-and-packers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Cheap Movers and Packers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/piano-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Piano Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/safe-movers-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Safe Movers in Dubai
                  </Link>
                </li>
                <li>
                  <Link
                    href="/furniture-storage-in-dubai"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Furniture Storage in Dubai
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Areas */}
          <div className="md:col-span-8 lg:col-span-5">
            <h2 className="text-[17px] font-bold text-white mb-5">Areas</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-[15px]">
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/movers-and-packers-in-palm-jumeirah"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Palm Jumeirah
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-business-bay"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Business Bay
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-al-barsha"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Al Barsha
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-emirates-hills"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Emirates Hills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-al-khawaneej"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Al Khawaneej
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-mira"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Mira
                  </Link>
                </li>
              </ul>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/movers-and-packers-in-burj-khalifa"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Burj Khalifa
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-jvc"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    JVC
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-jlt"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    JLT
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-arabian-ranches"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Arabian Ranches
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-damac-hills"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Damac Hills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-al-warqa"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Al Warqa
                  </Link>
                </li>
              </ul>

              <ul className="space-y-3">
                <li>
                  <Link
                    href="/movers-and-packers-in-the-greens"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    The Greens
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-al-ghadeer"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Al Ghadeer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-sharjah"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Sharjah
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-ras-al-khaimah"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Ras Al Khaimah
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-al-ain"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Al Ain
                  </Link>
                </li>
                <li>
                  <Link
                    href="/movers-and-packers-in-fujairah"
                    className="hover:text-[#FFAD2B] transition-colors"
                  >
                    Fujairah
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Company */}
          <div className="md:col-span-4 lg:col-span-2">
            <h2 className="text-[17px] font-bold text-white mb-5">Company</h2>
            <ul className="space-y-3 text-[15px]">
              <li>
                <Link
                  href="/services"
                  className="hover:text-[#FFAD2B] transition-colors"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-[#FFAD2B] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="hover:text-[#FFAD2B] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Also Serving — 20 newer communities */}
        <div className="pb-8 border-b border-[#2E2E2E] text-sm leading-7 text-[#B5B8BB]">
          <span className="font-bold text-white">Also serving </span>
          <Link
            href="/movers-and-packers-in-al-barari"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Al Barari
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-al-furjan"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Al Furjan
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-al-sufouh"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Al Sufouh
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-arjan"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Arjan
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-damac-hills-2"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Damac Hills 2
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-dubai-production-city"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Dubai Production City (IMPZ)
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-dubai-silicon-oasis"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Dubai Silicon Oasis
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-dubai-sports-city"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Dubai Sports City
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-dubailand"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Dubailand
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-jumeirah"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Jumeirah 1, 2 and 3
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-jumeirah-golf-estates"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Jumeirah Golf Estates
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-jumeirah-park"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Jumeirah Park
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-la-mer"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            La Mer
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-majan"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Majan
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-motor-city"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Motor City
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-nad-al-hamar"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Nad Al Hamar
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-nad-al-sheba"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Nad Al Sheba
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-remraam"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Remraam
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-tilal-al-ghaf"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Tilal Al Ghaf
          </Link>
          ,{" "}
          <Link
            href="/movers-and-packers-in-villanova"
            className="hover:text-[#FFAD2B] transition-colors"
          >
            Villanova
          </Link>
          .
        </div>

        {/* Bottom Legal Bar — padded right & bottom so floating buttons never overlap */}
        <div className="pt-6 pb-20 sm:pb-16 lg:pb-2 pr-20 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#B5B8BB]">
          <p>NewDoor Movers and Packers. All prices include 5% VAT.</p>
          <Link
            href="/privacy-policy"
            className="text-[#D0D3D6] hover:text-[#FFAD2B] transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-and-conditions"
            className="text-[#D0D3D6] hover:text-[#FFAD2B] transition-colors"
          >
            Terms and Conditions
          </Link>
        </div>
      </div>
    </footer>
  );
}
