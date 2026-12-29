import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Quote Request Sent | NewDoor Movers and Packers" },
  description: "Your moving quote request has been sent to NewDoor Movers and Packers.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function QuoteSentPage() {
  return (
    <section className="py-16 sm:py-24 bg-[#F2F2F2]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#DFE1E4] border-t-4 border-t-[#0F766B] p-8 sm:p-12 space-y-6">
          <div className="w-12 h-12 bg-[#0F766B] text-white flex items-center justify-center">
            <CheckIcon className="w-6 h-6" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#191919]">
            Your quote request has been sent
          </h1>
          <p className="text-base sm:text-[17px] leading-relaxed text-[#5F6367]">
            Thank you for contacting NewDoor Movers and Packers. Our team has
            received your details and will reply on your phone number shortly.
            If you want to send room photos right away or need a move today,
            call or message us on WhatsApp.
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
              href="/"
              className="inline-flex items-center justify-center bg-[#F2F2F2] text-[#191919] border border-[#DFE1E4] hover:bg-[#E5E7E9] transition-colors font-semibold text-base px-6 min-h-[50px]"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
