import type { ReactNode } from "react";
import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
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
      <section className="bg-white pt-8 pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 -mb-12">
          <div className="relative bg-[#191919] text-white border-l-[6px] border-[#FFAD2B] p-8 sm:p-10 lg:p-12 overflow-hidden shadow-[0_12px_32px_rgba(25,25,25,0.18)]">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-44 bg-[#FFAD2B]/15 nd-roof-panel"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl space-y-3">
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
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center border-2 border-[#FFAD2B] text-[#FFAD2B] hover:bg-[#FFAD2B] hover:text-[#191919] transition-colors font-semibold text-base px-6 min-h-[50px]"
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="h-12 bg-[#191919]" aria-hidden="true" />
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
