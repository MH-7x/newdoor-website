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
