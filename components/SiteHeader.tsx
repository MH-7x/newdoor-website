import Link from "next/link";
import {
  ClockIcon,
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  CloseIcon,
  ChevronDownIcon,
  WhatsAppIcon,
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
      {/* Desktop Top Utility Bar */}
      <div className="hidden lg:block bg-[#191919] text-white text-sm border-b border-[#2C2C2C]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-10 flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 text-[#E5E7E9]">
              <ClockIcon className="w-4 h-4 text-[#FFAD2B]" />
              Open 24 hours
            </span>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 text-white hover:text-[#FFAD2B] transition-colors font-medium"
            >
              <PhoneIcon className="w-4 h-4 text-[#FFAD2B]" />
              {PHONE_DISPLAY}
            </a>
          </div>
          <a
            href={EMAIL_HREF}
            className="inline-flex items-center gap-2 text-[#E5E7E9] hover:text-[#FFAD2B] transition-colors"
          >
            <MailIcon className="w-4 h-4 text-[#FFAD2B]" />
            {EMAIL_ADDRESS}
          </a>
        </div>
      </div>

      {/* Desktop Brand & Contact Boxes Bar (inspired by header.png) */}
      <div className="hidden lg:block bg-white border-b border-[#DFE1E4]">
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
                <span className="block text-xs text-[#5F6367]">Call 24 hours</span>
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
                <MapPinIcon className="w-5 h-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-[#5F6367]">Based in Dubai</span>
                <span className="block text-sm font-semibold text-[#191919]">
                  Al Quoz, Dubai
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Navigation Header (Desktop Nav Row + Mobile Compact Bar) */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#DFE1E4] shadow-[0_1px_4px_rgba(25,25,25,0.06)]">
        {/* Mobile Header (< 1024px) */}
        <div className="lg:hidden border-t-[3px] border-[#FFAD2B]">
          <div className="px-4 h-17 flex items-center justify-between gap-2">
            <Link
              href="/"
              className="shrink-0 inline-flex items-center"
              aria-label="NewDoor Movers and Packers — Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo.svg"
                alt="NewDoor Movers and Packers"
                width={152}
                height={32}
                className="h-8 w-auto"
              />
            </Link>

            <div className="flex items-center gap-2">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-1.5 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-sm px-3.5 min-h-[48px]"
                aria-label="Call NewDoor Movers and Packers on 054 707 0472"
              >
                <PhoneIcon className="w-4 h-4" />
                <span>Call</span>
              </a>
              <button
                type="button"
                popoverTarget="mobile-nav"
                className="inline-flex items-center justify-center gap-1.5 bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-sm px-3.5 min-h-[48px] cursor-pointer"
                aria-label="Open menu"
              >
                <MenuIcon className="w-5 h-5" />
                <span>Menu</span>
              </button>
            </div>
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

      {/* Native HTML Popover Mobile Menu (plain <a> links so navigation closes cleanly) */}
      <div id="mobile-nav" popover="auto" aria-label="Mobile navigation">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#DFE1E4] bg-[#191919] text-white">
          {/* Plain <a> inside native popover so navigation closes the menu */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" aria-label="NewDoor Movers and Packers — Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-white.svg"
              alt="NewDoor Movers and Packers"
              width={140}
              height={30}
              className="h-7 w-auto"
            />
          </a>
          <button
            type="button"
            popoverTarget="mobile-nav"
            popoverTargetAction="hide"
            className="inline-flex items-center justify-center w-12 h-12 text-white hover:text-[#FFAD2B] cursor-pointer"
            aria-label="Close menu"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <nav aria-label="Mobile menu links" className="p-5 divide-y divide-[#DFE1E4]">
          {/* Plain <a> inside native popover so navigation closes the menu */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/"
            className="flex items-center min-h-[48px] text-base font-semibold text-[#191919]"
          >
            Home
          </a>

          <details className="py-1">
            <summary className="flex items-center justify-between min-h-[48px] text-base font-semibold text-[#191919] cursor-pointer">
              <span>Services</span>
              <ChevronDownIcon className="nd-chevron w-5 h-5 text-[#5F6367] transition-transform" />
            </summary>
            <div className="pl-3 pb-3 flex flex-col gap-1">
              <a href="/services" className="py-2 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4">
                All services
              </a>
              <a href="/villa-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Villa Movers in Dubai
              </a>
              <a href="/apartment-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Apartment Movers in Dubai
              </a>
              <a href="/house-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                House Movers in Dubai
              </a>
              <a href="/local-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Local Movers in Dubai
              </a>
              <a href="/office-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Office Movers in Dubai
              </a>
              <a href="/furniture-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Furniture Movers in Dubai
              </a>
              <a href="/cheap-movers-and-packers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Cheap Movers and Packers in Dubai
              </a>
              <a href="/piano-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Piano Movers in Dubai
              </a>
              <a href="/safe-movers-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Safe Movers in Dubai
              </a>
              <a href="/furniture-storage-in-dubai" className="py-2 text-sm text-[#5F6367]">
                Furniture Storage in Dubai
              </a>
            </div>
          </details>

          <details className="py-1">
            <summary className="flex items-center justify-between min-h-[48px] text-base font-semibold text-[#191919] cursor-pointer">
              <span>Areas</span>
              <ChevronDownIcon className="nd-chevron w-5 h-5 text-[#5F6367] transition-transform" />
            </summary>
            <div className="pl-3 pb-3 flex flex-col gap-1">
              <p className="pt-2 pb-1 text-xs font-semibold text-[#5F6367]">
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
              <a href="/services#areas-we-serve" className="py-2 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4">
                See all areas
              </a>

              <p className="pt-3 pb-1 text-xs font-semibold text-[#5F6367]">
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
            className="flex items-center min-h-[48px] text-base font-semibold text-[#191919]"
          >
            About
          </a>
          <a
            href="/contact-us"
            className="flex items-center min-h-[48px] text-base font-semibold text-[#191919]"
          >
            Contact
          </a>
        </nav>

        <div className="px-5 pb-8 pt-2 flex flex-col gap-3">
          <a
            href="/contact-us"
            className="w-full inline-flex items-center justify-center bg-[#FFAD2B] text-[#191919] font-semibold text-base min-h-[50px]"
          >
            Get a Quote
          </a>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white font-semibold text-base min-h-[50px]"
          >
            <WhatsAppIcon className="w-5 h-5" />
            <span>WhatsApp Us</span>
          </a>
          <div className="pt-3 text-sm text-[#5F6367] space-y-1">
            <p className="font-semibold text-[#191919]">Open 24 hours</p>
            <p>
              <a href={PHONE_HREF} className="underline decoration-[#FFAD2B]">
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="break-all">
              <a href={EMAIL_HREF} className="underline decoration-[#FFAD2B]">
                {EMAIL_ADDRESS}
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
