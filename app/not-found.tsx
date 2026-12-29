import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="py-16 sm:py-24 bg-[#F2F2F2]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#FFAD2B] p-8 sm:p-12 space-y-6">
          <p className="text-sm font-semibold text-[#5F6367]">404</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#191919]">
            Page not found
          </h1>
          <p className="text-base sm:text-[17px] leading-relaxed text-[#5F6367]">
            The page you asked for is not at this address. You can go back to
            the home page, browse our services and Dubai areas, or call us
            directly for a moving quote.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/"
              className="inline-flex items-center justify-center bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[48px]"
            >
              Go to Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-6 min-h-[48px]"
            >
              Our Services
            </Link>
            <Link
              href="/services#areas-we-serve"
              className="inline-flex items-center justify-center bg-[#F2F2F2] text-[#191919] border border-[#DFE1E4] hover:bg-[#E5E7E9] transition-colors font-semibold text-base px-6 min-h-[48px]"
            >
              Areas We Serve
            </Link>
          </div>
          <div className="pt-4 border-t border-[#DFE1E4] flex flex-wrap gap-3">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-5 min-h-[48px]"
            >
              <PhoneIcon className="w-5 h-5 text-[#FFAD2B]" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-5 min-h-[48px]"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
