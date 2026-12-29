import Link from "next/link";
import { PhoneIcon, MailIcon, MapPinIcon } from "@/components/Icons";
import {
  COMPANY_ADDRESS,
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#191919] text-[#B5B8BB] border-t-4 border-[#FFAD2B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2E2E2E]">
          {/* Column 1: Company Info */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block"
              aria-label="NewDoor Movers and Packers — Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-white.svg"
                alt="NewDoor Movers and Packers"
                width={200}
                height={43}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-[15px] leading-relaxed text-[#D0D3D6]">
              NewDoor Movers and Packers moves homes and offices in Dubai and to
              the other emirates. Based in Al Quoz since 2012, and open 24 hours.
            </p>
            <div className="space-y-3 pt-1 text-[15px]">
              <p className="font-semibold text-white">
                NewDoor Movers and Packers
              </p>
              <p className="flex items-start gap-2.5">
                <MapPinIcon className="w-5 h-5 text-[#FFAD2B] shrink-0 mt-0.5" />
                <span>{COMPANY_ADDRESS}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneIcon className="w-5 h-5 text-[#FFAD2B] shrink-0" />
                <a
                  href={PHONE_HREF}
                  className="text-white hover:text-[#FFAD2B] transition-colors font-semibold"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MailIcon className="w-5 h-5 text-[#FFAD2B] shrink-0" />
                <a
                  href={EMAIL_HREF}
                  className="text-[#D0D3D6] hover:text-[#FFAD2B] transition-colors break-all"
                >
                  {EMAIL_ADDRESS}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Services (all 10 service pages) */}
          <div className="lg:col-span-3">
            <h2 className="text-base font-bold text-white pb-2.5 mb-4 border-b border-[#2E2E2E] inline-block border-b-[#FFAD2B]">
              Services
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link href="/villa-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Villa Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/apartment-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Apartment Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/house-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  House Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/local-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Local Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/office-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Office Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/furniture-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Furniture Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/cheap-movers-and-packers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Cheap Movers and Packers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/piano-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Piano Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/safe-movers-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Safe Movers in Dubai
                </Link>
              </li>
              <li>
                <Link href="/furniture-storage-in-dubai" className="hover:text-[#FFAD2B] transition-colors">
                  Furniture Storage in Dubai
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Areas (most requested communities + 4 emirates/cities + Al Ghadeer) */}
          <div className="lg:col-span-3">
            <h2 className="text-base font-bold text-white pb-2.5 mb-4 border-b border-[#FFAD2B] inline-block">
              Areas
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[14px]">
              <li>
                <Link href="/movers-and-packers-in-palm-jumeirah" className="hover:text-[#FFAD2B] transition-colors">
                  Palm Jumeirah
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-jvc" className="hover:text-[#FFAD2B] transition-colors">
                  JVC
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-business-bay" className="hover:text-[#FFAD2B] transition-colors">
                  Business Bay
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-jlt" className="hover:text-[#FFAD2B] transition-colors">
                  JLT
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-al-barsha" className="hover:text-[#FFAD2B] transition-colors">
                  Al Barsha
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-arabian-ranches" className="hover:text-[#FFAD2B] transition-colors">
                  Arabian Ranches
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-emirates-hills" className="hover:text-[#FFAD2B] transition-colors">
                  Emirates Hills
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-damac-hills" className="hover:text-[#FFAD2B] transition-colors">
                  Damac Hills
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-al-khawaneej" className="hover:text-[#FFAD2B] transition-colors">
                  Al Khawaneej
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-al-warqa" className="hover:text-[#FFAD2B] transition-colors">
                  Al Warqa
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-mira" className="hover:text-[#FFAD2B] transition-colors">
                  Mira
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-the-greens" className="hover:text-[#FFAD2B] transition-colors">
                  The Greens
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-burj-khalifa" className="hover:text-[#FFAD2B] transition-colors">
                  Burj Khalifa
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-al-ghadeer" className="hover:text-[#FFAD2B] transition-colors">
                  Al Ghadeer
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-sharjah" className="hover:text-[#FFAD2B] transition-colors">
                  Sharjah
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-al-ain" className="hover:text-[#FFAD2B] transition-colors">
                  Al Ain
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-ras-al-khaimah" className="hover:text-[#FFAD2B] transition-colors">
                  Ras Al Khaimah
                </Link>
              </li>
              <li>
                <Link href="/movers-and-packers-in-fujairah" className="hover:text-[#FFAD2B] transition-colors">
                  Fujairah
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="lg:col-span-2">
            <h2 className="text-base font-bold text-white pb-2.5 mb-4 border-b border-[#FFAD2B] inline-block">
              Company
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link href="/services" className="hover:text-[#FFAD2B] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-[#FFAD2B] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#FFAD2B] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-[#FFAD2B] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-[#FFAD2B] transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Also Serving — 20 newer communities (exact links from _root.md) */}
        <div className="py-6 border-b border-[#2E2E2E] text-sm leading-7 text-[#B5B8BB]">
          <span className="font-semibold text-white">Also serving: </span>
          <Link href="/movers-and-packers-in-al-barari" className="hover:text-[#FFAD2B] transition-colors">Al Barari</Link>,{" "}
          <Link href="/movers-and-packers-in-al-furjan" className="hover:text-[#FFAD2B] transition-colors">Al Furjan</Link>,{" "}
          <Link href="/movers-and-packers-in-al-sufouh" className="hover:text-[#FFAD2B] transition-colors">Al Sufouh</Link>,{" "}
          <Link href="/movers-and-packers-in-arjan" className="hover:text-[#FFAD2B] transition-colors">Arjan</Link>,{" "}
          <Link href="/movers-and-packers-in-damac-hills-2" className="hover:text-[#FFAD2B] transition-colors">Damac Hills 2</Link>,{" "}
          <Link href="/movers-and-packers-in-dubai-production-city" className="hover:text-[#FFAD2B] transition-colors">Dubai Production City (IMPZ)</Link>,{" "}
          <Link href="/movers-and-packers-in-dubai-silicon-oasis" className="hover:text-[#FFAD2B] transition-colors">Dubai Silicon Oasis</Link>,{" "}
          <Link href="/movers-and-packers-in-dubai-sports-city" className="hover:text-[#FFAD2B] transition-colors">Dubai Sports City</Link>,{" "}
          <Link href="/movers-and-packers-in-dubailand" className="hover:text-[#FFAD2B] transition-colors">Dubailand</Link>,{" "}
          <Link href="/movers-and-packers-in-jumeirah" className="hover:text-[#FFAD2B] transition-colors">Jumeirah 1, 2 and 3</Link>,{" "}
          <Link href="/movers-and-packers-in-jumeirah-golf-estates" className="hover:text-[#FFAD2B] transition-colors">Jumeirah Golf Estates</Link>,{" "}
          <Link href="/movers-and-packers-in-jumeirah-park" className="hover:text-[#FFAD2B] transition-colors">Jumeirah Park</Link>,{" "}
          <Link href="/movers-and-packers-in-la-mer" className="hover:text-[#FFAD2B] transition-colors">La Mer</Link>,{" "}
          <Link href="/movers-and-packers-in-majan" className="hover:text-[#FFAD2B] transition-colors">Majan</Link>,{" "}
          <Link href="/movers-and-packers-in-motor-city" className="hover:text-[#FFAD2B] transition-colors">Motor City</Link>,{" "}
          <Link href="/movers-and-packers-in-nad-al-hamar" className="hover:text-[#FFAD2B] transition-colors">Nad Al Hamar</Link>,{" "}
          <Link href="/movers-and-packers-in-nad-al-sheba" className="hover:text-[#FFAD2B] transition-colors">Nad Al Sheba</Link>,{" "}
          <Link href="/movers-and-packers-in-remraam" className="hover:text-[#FFAD2B] transition-colors">Remraam</Link>,{" "}
          <Link href="/movers-and-packers-in-tilal-al-ghaf" className="hover:text-[#FFAD2B] transition-colors">Tilal Al Ghaf</Link>,{" "}
          <Link href="/movers-and-packers-in-villanova" className="hover:text-[#FFAD2B] transition-colors">Villanova</Link>.
        </div>

        {/* Bottom Legal Bar — padded right & bottom so floating buttons never overlap */}
        <div className="pt-6 pb-20 sm:pb-16 lg:pb-2 pr-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-[#B5B8BB]">
          <p>NewDoor Movers and Packers. All prices include 5% VAT.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#FFAD2B] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#FFAD2B] transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
