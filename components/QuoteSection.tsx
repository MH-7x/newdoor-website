import type { ReactNode } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import {
  PhoneIcon,
  WhatsAppIcon,
  ClockIcon,
  TruckIcon,
  ShieldIcon,
} from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

interface QuoteSectionProps {
  heading: string;
  children: ReactNode;
  id?: string;
  idPrefix?: string;
  submitLabel?: string;
}

export function QuoteSection({
  heading,
  children,
  id = "get-a-quote",
  idPrefix = "quote",
  submitLabel = "Get a free quote",
}: QuoteSectionProps) {
  return (
    <section
      id={id}
      className="relative bg-[#F2F2F2] pt-14 pb-16 md:pt-20 md:pb-24 overflow-hidden border-t border-[#DFE1E4]"
    >
      {/* Architectural charcoal top band with slanted orange roof strip (inspired by design 2.png & design 5.png) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-72 lg:h-80 bg-[#191919]"
      >
        <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[30%] bg-[#FFAD2B] nd-hero-slant" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: High-contrast dark info card + direct call/WhatsApp strip */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#191919] text-white border-l-4 border-[#FFAD2B] p-6 sm:p-8 lg:p-9 shadow-[0_12px_32px_rgba(25,25,25,0.22)] space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
                {heading}
              </h2>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#D0D3D6] space-y-4 nd-prose-dark">
                {children}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[52px]"
                >
                  <PhoneIcon className="w-5 h-5" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-6 min-h-[52px]"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Concise fact bar using custom icons (verified company facts only) */}
            <div className="bg-white border border-[#DFE1E4] grid grid-cols-3 divide-x divide-[#DFE1E4] text-center">
              <div className="p-4 flex flex-col items-center gap-1.5">
                <ClockIcon className="w-5 h-5 text-[#191919]" />
                <span className="text-xs sm:text-sm font-semibold text-[#191919]">
                  Open 24 hours
                </span>
              </div>
              <div className="p-4 flex flex-col items-center gap-1.5">
                <TruckIcon className="w-5 h-5 text-[#191919]" />
                <span className="text-xs sm:text-sm font-semibold text-[#191919]">
                  Since 2012
                </span>
              </div>
              <div className="p-4 flex flex-col items-center gap-1.5">
                <ShieldIcon className="w-5 h-5 text-[#191919]" />
                <span className="text-xs sm:text-sm font-semibold text-[#191919]">
                  5% VAT included
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Elevated White Quote Form Card */}
          <div className="lg:col-span-7">
            <QuoteForm idPrefix={idPrefix} submitLabel={submitLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
