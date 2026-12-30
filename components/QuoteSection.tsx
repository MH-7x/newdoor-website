import type { ReactNode } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import {
  PhoneIcon,
  WhatsAppIcon,
  MapPinIcon,
  BrandClockIcon,
  BrandTruckIcon,
  BrandShieldIcon,
} from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

export type QuoteSectionVariant = "orange-panel" | "split-card" | "dark-band";

interface QuoteSectionProps {
  heading: string;
  children: ReactNode;
  id?: string;
  idPrefix?: string;
  submitLabel?: string;
  variant?: QuoteSectionVariant;
}

export function QuoteSection({
  heading,
  children,
  id = "get-a-quote",
  idPrefix = "quote",
  submitLabel = "Get a free quote",
  variant = "split-card",
}: QuoteSectionProps) {
  /* VARIANT 1: Brand Orange Conversion Panel (bold #FFAD2B surface + sharp white form card) */
  if (variant === "orange-panel") {
    return (
      <section
        id={id}
        className="relative bg-[#FFAD2B] py-14 md:py-20 border-t-4 border-[#191919] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-[26%] bg-[#191919]/10 nd-hero-slant"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6 text-[#191919]">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-[#191919]">
                {heading}
              </h2>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#191919]/90 space-y-4 [&_a]:font-bold [&_a]:text-[#191919] [&_a]:underline [&_a]:decoration-[#191919] [&_a]:underline-offset-4">
                {children}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-6 min-h-[52px] whitespace-nowrap"
                >
                  <PhoneIcon className="w-5 h-5 text-[#FFAD2B] shrink-0" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-6 min-h-[52px] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <div className="pt-2 grid grid-cols-3 gap-2.5">
                <div className="bg-white/95 border border-[#191919]/15 p-3.5 flex flex-col items-center text-center gap-1.5">
                  <BrandClockIcon className="w-7 h-7 text-[#191919]" />
                  <span className="text-xs font-bold text-[#191919]">
                    Open 24 hours
                  </span>
                </div>
                <div className="bg-white/95 border border-[#191919]/15 p-3.5 flex flex-col items-center text-center gap-1.5">
                  <BrandTruckIcon className="w-7 h-7 text-[#191919]" />
                  <span className="text-xs font-bold text-[#191919]">
                    Since 2012
                  </span>
                </div>
                <div className="bg-white/95 border border-[#191919]/15 p-3.5 flex flex-col items-center text-center gap-1.5">
                  <BrandShieldIcon className="w-7 h-7 text-[#191919]" />
                  <span className="text-xs font-bold text-[#191919]">
                    5% VAT included
                  </span>
                </div>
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

  /* VARIANT 3: Full-Bleed Dark Charcoal & Slanted Roof Band */
  if (variant === "dark-band") {
    return (
      <section
        id={id}
        className="relative bg-[#191919] text-white py-14 md:py-20 border-t-4 border-[#FFAD2B] border-b border-b-[#2E2E2E] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-[28%] bg-[#FFAD2B]/12 nd-hero-slant"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
                {heading}
              </h2>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#D0D3D6] space-y-4 nd-prose-dark">
                {children}
              </div>

              <div className="pt-1 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[52px] whitespace-nowrap"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-6 min-h-[52px] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              <ul className="pt-3 border-t border-[#2E2E2E] space-y-3.5 text-sm text-[#D0D3D6]">
                <li className="flex items-center gap-3">
                  <BrandClockIcon className="w-7 h-7 text-white shrink-0" />
                  <span>Open 24 hours · Call or message any time</span>
                </li>
                <li className="flex items-center gap-3">
                  <BrandTruckIcon className="w-7 h-7 text-white shrink-0" />
                  <span>Own crew and trucks in Al Quoz since 2012</span>
                </li>
                <li className="flex items-center gap-3">
                  <BrandShieldIcon className="w-7 h-7 text-white shrink-0" />
                  <span>Free quote &amp; site visit · 5% VAT included</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t-4 border-[#FFAD2B]">
                <QuoteForm idPrefix={idPrefix} submitLabel={submitLabel} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* VARIANT 2 (Default): Clean Architectural Split Card (flush charcoal + white desk on #F2F2F2) */
  return (
    <section
      id={id}
      className="bg-[#F2F2F2] py-14 md:py-20 border-t border-[#DFE1E4]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 shadow-[0_14px_36px_rgba(25,25,25,0.10)] border border-[#DFE1E4] bg-white">
          {/* Left Panel: Full-height Charcoal Contact Desk */}
          <div className="lg:col-span-5 bg-[#191919] text-white border-t-4 border-[#FFAD2B] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight text-white">
                {heading}
              </h2>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#D0D3D6] space-y-4 nd-prose-dark">
                {children}
              </div>

              <div className="pt-2 space-y-3">
                <a
                  href={PHONE_HREF}
                  className="flex items-center justify-between gap-4 bg-[#242424] hover:bg-[#2E2E2E] border border-[#333333] p-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
                      <PhoneIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs text-[#B5B8BB]">Call 24 hours</p>
                      <p className="text-lg font-bold text-white tabular-nums">
                        {PHONE_DISPLAY}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#FFAD2B]">
                    Call now
                  </span>
                </a>

                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 bg-[#242424] hover:bg-[#2E2E2E] border border-[#333333] p-4 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-11 h-11 bg-[#0F766B] text-white flex items-center justify-center shrink-0">
                      <WhatsAppIcon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="text-xs text-[#B5B8BB]">Send photos</p>
                      <p className="text-base font-bold text-white">
                        WhatsApp for a quote
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#FFAD2B]">
                    Message
                  </span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#2E2E2E] grid grid-cols-3 gap-3 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <BrandClockIcon className="w-7 h-7 text-white" />
                <span className="text-xs font-medium text-[#D0D3D6]">
                  Open 24h
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <BrandTruckIcon className="w-7 h-7 text-white" />
                <span className="text-xs font-medium text-[#D0D3D6]">
                  Since 2012
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <BrandShieldIcon className="w-7 h-7 text-white" />
                <span className="text-xs font-medium text-[#D0D3D6]">
                  5% VAT incl.
                </span>
              </div>
            </div>

            <p className="flex items-center gap-2 text-xs text-[#B5B8BB]">
              <MapPinIcon className="w-4 h-4 text-[#FFAD2B] shrink-0" />
              <span>Al Quoz, Dubai · Free quotes &amp; site visits</span>
            </p>
          </div>

          {/* Right Panel: Flush White Form Surface */}
          <div className="lg:col-span-7 bg-white">
            <QuoteForm
              idPrefix={idPrefix}
              submitLabel={submitLabel}
              className="border-0 shadow-none p-6 sm:p-8 lg:p-10 h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
