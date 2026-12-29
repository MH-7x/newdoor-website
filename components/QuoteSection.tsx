import type { ReactNode } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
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
      className="relative bg-[#FFAD2B] py-14 md:py-20 overflow-hidden"
    >
      {/* Subtle geometric roof band derived from NewDoor's slanted logo */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute -left-24 top-0 bottom-0 w-72 bg-[#191919]/[0.06] nd-roof-panel"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 text-[#191919] space-y-5">
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-[#191919]">
              {heading}
            </h2>
            <div className="text-[17px] leading-relaxed text-[#191919]/90 space-y-4 [&_a]:font-semibold [&_a]:underline [&_a]:decoration-[#191919] [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:bg-[#191919] [&_a:hover]:text-white">
              {children}
            </div>
            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-6 min-h-[50px]"
              >
                <PhoneIcon className="w-5 h-5 text-[#FFAD2B]" />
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
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm idPrefix={idPrefix} submitLabel={submitLabel} />
          </div>
        </div>
      </div>
    </section>
  );
}
