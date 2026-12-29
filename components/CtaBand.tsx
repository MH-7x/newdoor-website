import type { ReactNode } from "react";
import Link from "next/link";
import {
  PhoneIcon,
  WhatsAppIcon,
  TruckIcon,
  ClockIcon,
  ShieldIcon,
} from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

interface CtaBandProps {
  heading?: string;
  children: ReactNode;
  variant?: "inline-dark" | "closing-overlap";
}

export function CtaBand({
  heading,
  children,
  variant = "inline-dark",
}: CtaBandProps) {
  if (variant === "closing-overlap") {
    return (
      <section className="bg-[#F2F2F2] pt-12 pb-0 border-t border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mb-14">
          <div className="relative bg-[#191919] text-white border-t-4 border-[#FFAD2B] p-8 sm:p-10 lg:p-12 overflow-hidden shadow-[0_16px_40px_rgba(25,25,25,0.22)]">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-56 bg-[#FFAD2B]/15 nd-hero-slant"
            />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                {heading && (
                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight">
                    {heading}
                  </h2>
                )}
                <div className="text-base sm:text-[17px] text-[#D0D3D6] leading-relaxed nd-prose-dark">
                  {children}
                </div>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#B5B8BB]">
                  <span className="inline-flex items-center gap-2">
                    <ClockIcon className="w-4 h-4 text-[#FFAD2B]" />
                    Open 24 hours
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <TruckIcon className="w-4 h-4 text-[#FFAD2B]" />
                    Al Quoz, Dubai since 2012
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <ShieldIcon className="w-4 h-4 text-[#FFAD2B]" />
                    5% VAT included
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row sm:flex-wrap lg:justify-end gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-5 min-h-[52px] whitespace-nowrap"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-5 min-h-[52px] whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center border-2 border-[#FFAD2B] text-[#FFAD2B] hover:bg-[#FFAD2B] hover:text-[#191919] transition-colors font-semibold text-base px-5 min-h-[52px] whitespace-nowrap"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="h-14 bg-[#191919]" aria-hidden="true" />
      </section>
    );
  }

  return (
    <section className="bg-[#191919] text-white border-y-2 border-[#FFAD2B]/40 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          {heading && (
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              {heading}
            </h2>
          )}
          <div className="text-base sm:text-[17px] text-[#D0D3D6] leading-relaxed nd-prose-dark">
            {children}
          </div>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[50px]"
          >
            <PhoneIcon className="w-5 h-5" />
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
    </section>
  );
}
