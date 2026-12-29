import type { Metadata } from "next";
import Link from "next/link";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Quote Request Not Sent | NewDoor Movers and Packers" },
  description:
    "Your quote request could not be sent. Call or WhatsApp NewDoor Movers and Packers directly on 054 707 0472.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function QuoteErrorPage() {
  return (
    <section className="py-16 sm:py-24 bg-[#F2F2F2]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#B91C1C] p-8 sm:p-12 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-bold text-[#191919]">
            Your quote request was not sent
          </h1>
          <p className="text-base sm:text-[17px] leading-relaxed text-[#5F6367]">
            We could not submit your quote request right now, or one of the
            fields (such as the phone number or moving date) was not valid.
            Please call us or send a WhatsApp message so we can help straight
            away, or go back and check the form.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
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
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-6 min-h-[50px]"
            >
              Try the form again
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
