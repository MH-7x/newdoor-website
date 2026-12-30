import Link from "next/link";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  CloseIcon,
  ChevronDownIcon,
  WhatsAppIcon,
  ClockIcon,
  TruckIcon,
  CompassIcon,
  VillaIcon,
  ClipboardIcon,
} from "@/components/Icons";
import {
  EMAIL_ADDRESS,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_HREF,
} from "@/lib/site";

export function SiteHeader() {
  return (
    <>
      {/* Desktop Brand & Contact Boxes Bar (top bar removed per user request) */}
      <div className="hidden lg:block bg-white border-t-[3px] border-t-[#FFAD2B] border-b border-b-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between gap-8">
          <Link
            href="/"
            className="shrink-0 inline-flex items-center focus-visible:outline-2"
            aria-label="NewDoor Movers and Packers — Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.svg"
              alt="NewDoor Movers and Packers"
              width={216}
              height={46}
              className="h-11 w-auto"
            />
          </Link>

          <div className="flex items-center gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-3 border border-[#DFE1E4] px-3.5 py-2.5 hover:border-[#191919] transition-colors"
            >
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <PhoneIcon className="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-[#5F6367]">Open 24 hours</span>
                <span className="block text-sm font-semibold text-[#191919]">
                  {PHONE_DISPLAY}
                </span>
              </span>
            </a>

            <a
              href={EMAIL_HREF}
              className="flex items-center gap-3 border border-[#DFE1E4] px-3.5 py-2.5 hover:border-[#191919] transition-colors"
            >
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <MailIcon className="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-[#5F6367]">Email us</span>
                <span className="block text-sm font-semibold text-[#191919]">
                  {EMAIL_ADDRESS}
                </span>
              </span>
            </a>

            <Link
              href="/contact-us"
              className="hidden xl:flex items-center gap-3 border border-[#DFE1E4] px-3.5 py-2.5 hover:border-[#191919] transition-colors"
            >
              <span className="w-10 h-10 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                <ClockIcon className="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-[#5F6367]">Working Time</span>
                <span className="block text-sm font-semibold text-[#191919]">
                  Open 24 Hours
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header (Desktop Nav Row + Mobile Compact Bar) */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#DFE1E4] shadow-[0_1px_4px_rgba(25,25,25,0.06)]">
        {/* Mobile Header (< 1024px): Logo left + clean 3-line icon right (no call button, no "Menu" text, no dark box) */}
        <div className="lg:hidden border-t-[3px] border-[#FFAD2B]">
          <div className="px-4 h-16 flex items-center justify-between gap-3">
            <Link
              href="/"
              className="shrink-0 inline-flex items-center min-h-[44px]"
              aria-label="NewDoor Movers and Packers — Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.svg"
                alt="NewDoor Movers and Packers"
                width={160}
                height={34}
                className="h-8.5 w-auto"
              />
            </Link>

            <button
              type="button"
              popoverTarget="mobile-nav"
              className="inline-flex items-center justify-center w-12 h-12 -mr-2 text-[#191919] hover:text-[#E8991A] transition-colors cursor-pointer bg-transparent"
              aria-label="Open menu"
            >
              <MenuIcon className="w-7 h-7" />
            </button>
          </div>
        </div>

        {/* Desktop Sticky Menu Row (>= 1024px) */}
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
            <nav aria-label="Main navigation" className="flex items-center gap-1">
              <Link
                href="/"
                className="px-4 py-3 text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
              >
                Home
              </Link>

              {/* Services Dropdown (CSS :hover and :focus-within) */}
              <div className="relative group">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
                >
                  <span>Services</span>
                  <ChevronDownIcon className="w-4 h-4 text-[#5F6367] group-hover:rotate-180 group-focus-within:rotate-180 transition-transform" />
                </Link>
                <div className="invisible opacity-0 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity duration-150 absolute left-0 top-full w-72 bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] shadow-lg py-2 z-40">
                  <Link
                    href="/villa-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Villa Movers in Dubai
                  </Link>
                  <Link
                    href="/apartment-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Apartment Movers in Dubai
                  </Link>
                  <Link
                    href="/house-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    House Movers in Dubai
                  </Link>
                  <Link
                    href="/local-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Local Movers in Dubai
                  </Link>
                  <Link
                    href="/office-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Office Movers in Dubai
                  </Link>
                  <Link
                    href="/furniture-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Furniture Movers in Dubai
                  </Link>
                  <Link
                    href="/cheap-movers-and-packers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Cheap Movers and Packers in Dubai
                  </Link>
                  <Link
                    href="/piano-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Piano Movers in Dubai
                  </Link>
                  <Link
                    href="/safe-movers-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Safe Movers in Dubai
                  </Link>
                  <Link
                    href="/furniture-storage-in-dubai"
                    className="block px-4 py-2.5 text-sm font-medium text-[#191919] hover:bg-[#F2F2F2]"
                  >
                    Furniture Storage in Dubai
                  </Link>
                </div>
              </div>

              {/* Areas Dropdown (CSS :hover and :focus-within) */}
              <div className="relative group">
                <Link
                  href="/services#areas-we-serve"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
                >
                  <span>Areas</span>
                  <ChevronDownIcon className="w-4 h-4 text-[#5F6367] group-hover:rotate-180 group-focus-within:rotate-180 transition-transform" />
                </Link>
                <div className="invisible opacity-0 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:pointer-events-auto transition-opacity duration-150 absolute left-0 top-full w-[540px] bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] shadow-lg p-5 z-40">
                  <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2">
                      <p className="text-xs font-semibold text-[#5F6367] pb-2 mb-2 border-b border-[#DFE1E4]">
                        Dubai communities
                      </p>
                      <div className="grid grid-cols-2 gap-x-4">
                        <Link
                          href="/movers-and-packers-in-palm-jumeirah"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Palm Jumeirah
                        </Link>
                        <Link
                          href="/movers-and-packers-in-business-bay"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Business Bay
                        </Link>
                        <Link
                          href="/movers-and-packers-in-jvc"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          JVC
                        </Link>
                        <Link
                          href="/movers-and-packers-in-the-greens"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          The Greens
                        </Link>
                        <Link
                          href="/movers-and-packers-in-jlt"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          JLT
                        </Link>
                        <Link
                          href="/movers-and-packers-in-arabian-ranches"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Arabian Ranches
                        </Link>
                        <Link
                          href="/movers-and-packers-in-al-barsha"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Al Barsha
                        </Link>
                        <Link
                          href="/movers-and-packers-in-al-warqa"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Al Warqa
                        </Link>
                        <Link
                          href="/movers-and-packers-in-burj-khalifa"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Burj Khalifa
                        </Link>
                        <Link
                          href="/movers-and-packers-in-emirates-hills"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Emirates Hills
                        </Link>
                        <Link
                          href="/movers-and-packers-in-damac-hills"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Damac Hills
                        </Link>
                        <Link
                          href="/movers-and-packers-in-mira"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Mira
                        </Link>
                        <Link
                          href="/movers-and-packers-in-al-khawaneej"
                          className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                        >
                          Al Khawaneej
                        </Link>
                      </div>
                      <Link
                        href="/services#areas-we-serve"
                        className="mt-3 inline-block text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 hover:bg-[#FFAD2B]/20 px-1 -mx-1"
                      >
                        See all areas
                      </Link>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#5F6367] pb-2 mb-2 border-b border-[#DFE1E4]">
                        Other emirates
                      </p>
                      <Link
                        href="/movers-and-packers-in-sharjah"
                        className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                      >
                        Sharjah
                      </Link>
                      <Link
                        href="/movers-and-packers-in-al-ain"
                        className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                      >
                        Al Ain
                      </Link>
                      <Link
                        href="/movers-and-packers-in-ras-al-khaimah"
                        className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                      >
                        Ras Al Khaimah
                      </Link>
                      <Link
                        href="/movers-and-packers-in-fujairah"
                        className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                      >
                        Fujairah
                      </Link>
                      <Link
                        href="/movers-and-packers-in-al-ghadeer"
                        className="block py-1.5 text-sm text-[#191919] hover:underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                      >
                        Al Ghadeer
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                href="/about-us"
                className="px-4 py-3 text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact-us"
                className="px-4 py-3 text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-[15px] px-5 min-h-[46px]"
              >
                Get a Quote
              </Link>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-[15px] px-5 min-h-[46px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Improved Native HTML Popover Mobile Sidebar (plain <a> links so navigation closes cleanly) */}
      <div id="mobile-nav" popover="auto" aria-label="Mobile navigation">
        <div className="flex flex-col min-h-full bg-white">
          {/* Sidebar Top Brand Bar */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#191919] text-white border-b-[3px] border-[#FFAD2B]">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" aria-label="NewDoor Movers and Packers — Home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-white.svg"
                alt="NewDoor Movers and Packers"
                width={145}
                height={31}
                className="h-7.5 w-auto"
              />
            </a>
            <button
              type="button"
              popoverTarget="mobile-nav"
              popoverTargetAction="hide"
              className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-white hover:text-[#FFAD2B] transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Status Strip */}
          <div className="px-5 py-3 bg-[#F2F2F2] border-b border-[#DFE1E4] flex items-center justify-between text-xs font-medium text-[#191919]">
            <span className="inline-flex items-center gap-1.5">
              <ClockIcon className="w-3.5 h-3.5 text-[#191919]" />
              Open 24 hours
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#5F6367]">
              <MapPinIcon className="w-3.5 h-3.5 text-[#191919]" />
              Al Quoz, Dubai
            </span>
          </div>

          {/* Primary Navigation List */}
          <nav
            aria-label="Mobile menu links"
            className="flex-1 px-4 py-3 space-y-1 overflow-y-auto"
          >
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="flex items-center gap-3 px-3 min-h-[48px] text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
            >
              <VillaIcon className="w-5 h-5 text-[#5F6367] shrink-0" />
              <span>Home</span>
            </a>

            <details className="group">
              <summary className="flex items-center justify-between px-3 min-h-[48px] text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors cursor-pointer">
                <span className="inline-flex items-center gap-3">
                  <TruckIcon className="w-5 h-5 text-[#5F6367] shrink-0" />
                  <span>Services</span>
                </span>
                <ChevronDownIcon className="nd-chevron w-4 h-4 text-[#5F6367] transition-transform" />
              </summary>
              <div className="ml-3 pl-3 pr-2 py-1.5 my-1.5 bg-[#F8F9FA] border border-[#DFE1E4] flex flex-col gap-0.5">
                <a
                  href="/services"
                  className="py-2 text-sm font-semibold text-[#191919]"
                >
                  All moving services
                </a>
                <a href="/villa-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Villa Movers in Dubai
                </a>
                <a href="/apartment-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Apartment Movers in Dubai
                </a>
                <a href="/house-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  House Movers in Dubai
                </a>
                <a href="/local-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Local Movers in Dubai
                </a>
                <a href="/office-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Office Movers in Dubai
                </a>
                <a href="/furniture-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Furniture Movers in Dubai
                </a>
                <a href="/cheap-movers-and-packers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Cheap Movers and Packers in Dubai
                </a>
                <a href="/piano-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Piano Movers in Dubai
                </a>
                <a href="/safe-movers-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Safe Movers in Dubai
                </a>
                <a href="/furniture-storage-in-dubai" className="py-2 text-sm text-[#5F6367] hover:text-[#191919]">
                  Furniture Storage in Dubai
                </a>
              </div>
            </details>

            <details className="group">
              <summary className="flex items-center justify-between px-3 min-h-[48px] text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors cursor-pointer">
                <span className="inline-flex items-center gap-3">
                  <CompassIcon className="w-5 h-5 text-[#5F6367] shrink-0" />
                  <span>Areas</span>
                </span>
                <ChevronDownIcon className="nd-chevron w-4 h-4 text-[#5F6367] transition-transform" />
              </summary>
              <div className="ml-3 pl-3 pr-2 py-1.5 my-1.5 bg-[#F8F9FA] border border-[#DFE1E4] flex flex-col gap-0.5">
                <p className="pt-1 pb-1 text-xs font-semibold text-[#5F6367]">
                  Dubai communities
                </p>
                <a href="/movers-and-packers-in-palm-jumeirah" className="py-1.5 text-sm text-[#191919]">
                  Palm Jumeirah
                </a>
                <a href="/movers-and-packers-in-business-bay" className="py-1.5 text-sm text-[#191919]">
                  Business Bay
                </a>
                <a href="/movers-and-packers-in-jvc" className="py-1.5 text-sm text-[#191919]">
                  JVC
                </a>
                <a href="/movers-and-packers-in-the-greens" className="py-1.5 text-sm text-[#191919]">
                  The Greens
                </a>
                <a href="/movers-and-packers-in-jlt" className="py-1.5 text-sm text-[#191919]">
                  JLT
                </a>
                <a href="/movers-and-packers-in-arabian-ranches" className="py-1.5 text-sm text-[#191919]">
                  Arabian Ranches
                </a>
                <a href="/movers-and-packers-in-al-barsha" className="py-1.5 text-sm text-[#191919]">
                  Al Barsha
                </a>
                <a href="/movers-and-packers-in-al-warqa" className="py-1.5 text-sm text-[#191919]">
                  Al Warqa
                </a>
                <a href="/movers-and-packers-in-burj-khalifa" className="py-1.5 text-sm text-[#191919]">
                  Burj Khalifa
                </a>
                <a href="/movers-and-packers-in-emirates-hills" className="py-1.5 text-sm text-[#191919]">
                  Emirates Hills
                </a>
                <a href="/movers-and-packers-in-damac-hills" className="py-1.5 text-sm text-[#191919]">
                  Damac Hills
                </a>
                <a href="/movers-and-packers-in-mira" className="py-1.5 text-sm text-[#191919]">
                  Mira
                </a>
                <a href="/movers-and-packers-in-al-khawaneej" className="py-1.5 text-sm text-[#191919]">
                  Al Khawaneej
                </a>
                <a
                  href="/services#areas-we-serve"
                  className="py-2 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
                >
                  See all areas
                </a>

                <p className="pt-2.5 pb-1 text-xs font-semibold text-[#5F6367]">
                  Other emirates
                </p>
                <a href="/movers-and-packers-in-sharjah" className="py-1.5 text-sm text-[#191919]">
                  Sharjah
                </a>
                <a href="/movers-and-packers-in-al-ain" className="py-1.5 text-sm text-[#191919]">
                  Al Ain
                </a>
                <a href="/movers-and-packers-in-ras-al-khaimah" className="py-1.5 text-sm text-[#191919]">
                  Ras Al Khaimah
                </a>
                <a href="/movers-and-packers-in-fujairah" className="py-1.5 text-sm text-[#191919]">
                  Fujairah
                </a>
                <a href="/movers-and-packers-in-al-ghadeer" className="py-1.5 text-sm text-[#191919]">
                  Al Ghadeer
                </a>
              </div>
            </details>

            <a
              href="/about-us"
              className="flex items-center gap-3 px-3 min-h-[48px] text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
            >
              <ClipboardIcon className="w-5 h-5 text-[#5F6367] shrink-0" />
              <span>About</span>
            </a>

            <a
              href="/contact-us"
              className="flex items-center gap-3 px-3 min-h-[48px] text-[15px] font-semibold text-[#191919] hover:bg-[#F2F2F2] transition-colors"
            >
              <MailIcon className="w-5 h-5 text-[#5F6367] shrink-0" />
              <span>Contact</span>
            </a>
          </nav>

          {/* Anchored Action Footer inside Sidebar */}
          <div className="p-5 bg-[#F2F2F2] border-t border-[#DFE1E4] space-y-2.5">
            <a
              href="/contact-us"
              className="w-full inline-flex items-center justify-center bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-[15px] min-h-[48px]"
            >
              Get a Quote
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-sm min-h-[48px]"
              >
                <PhoneIcon className="w-4 h-4 text-[#FFAD2B]" />
                <span>Call</span>
              </a>
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-sm min-h-[48px]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
            <div className="pt-1 text-center text-xs text-[#5F6367] space-y-0.5">
              <p>
                <a href={PHONE_HREF} className="font-semibold text-[#191919]">
                  {PHONE_DISPLAY}
                </a>
              </p>
              <p>
                <a href={EMAIL_HREF} className="hover:underline">
                  {EMAIL_ADDRESS}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
