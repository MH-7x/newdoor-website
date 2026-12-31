import { cookies } from "next/headers";
import { dismissQuoteStatus } from "@/lib/quote-action";
import {
  AlertIcon,
  CheckIcon,
  CloseIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { QuoteTracker } from "@/components/QuoteTracker";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

function getErrorCopy(code: string): string {
  switch (code) {
    case "name":
      return "Please enter your name and submit the form again.";
    case "phone":
      return "Please enter a valid UAE or international phone number (for example 054 707 0472) and try again.";
    case "location":
      return "Please choose valid Moving From and Moving To emirates from the list.";
    case "type":
      return "Please select a moving type from the list and try again.";
    case "date":
      return "The moving date cannot be in the past. Choose today or a future date, or leave the date blank.";
    case "message":
      return "Your message is too long. Please shorten it slightly and submit again.";
    default:
      return "We could not send your request right now. Please call or WhatsApp us directly and our team will help straight away.";
  }
}

export async function QuoteStatusModal() {
  const cookieStore = await cookies();
  const status = cookieStore.get("nd_quote_status")?.value;

  if (!status) {
    return null;
  }

  const leadId = status.startsWith("sent:") ? status.slice(5) : null;
  const isSuccess = status === "sent" || leadId !== null;
  const errorCode = status.startsWith("error:") ? status.slice(6) : "send";

  return (
    <div
      id="quote-status-popup"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-status-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {leadId && <QuoteTracker id={leadId} />}

      {/* Clickable dark backdrop (closes popup without client JS) */}
      <form action={dismissQuoteStatus} className="fixed inset-0">
        <button
          type="submit"
          aria-label="Close popup"
          className="w-full h-full bg-[#191919]/70 cursor-default"
        />
      </form>

      {/* Centered Popup Card */}
      <div
        className={`relative z-10 w-full max-w-md bg-white border border-[#DFE1E4] border-t-4 shadow-[0_24px_60px_rgba(25,25,25,0.30)] p-6 sm:p-7 space-y-5 ${
          isSuccess ? "border-t-[#0F766B]" : "border-t-[#B91C1C]"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div
            className={`w-11 h-11 flex items-center justify-center shrink-0 text-white ${
              isSuccess ? "bg-[#0F766B]" : "bg-[#B91C1C]"
            }`}
          >
            {isSuccess ? (
              <CheckIcon className="w-5 h-5" />
            ) : (
              <AlertIcon className="w-5 h-5" />
            )}
          </div>

          <form action={dismissQuoteStatus}>
            <button
              type="submit"
              aria-label="Close popup"
              className="w-11 h-11 inline-flex items-center justify-center text-[#5F6367] hover:text-[#191919] hover:bg-[#F2F2F2] transition-colors cursor-pointer"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </form>
        </div>

        <div className="space-y-2">
          <h2
            id="quote-status-heading"
            className="text-2xl font-bold text-[#191919] leading-tight"
          >
            {isSuccess ? "Quote request sent" : "Quote request not sent"}
          </h2>
          <p className="text-base leading-relaxed text-[#5F6367]">
            {isSuccess
              ? "Thank you. Our team has received your moving details and will contact you on your phone number shortly. Need an urgent move or want to share room photos? Reach us below."
              : getErrorCopy(errorCode)}
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-4 min-h-[48px]"
            >
              <PhoneIcon className="w-4 h-4 shrink-0" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0F766B] text-white hover:bg-[#0B5C53] transition-colors font-semibold text-base px-4 min-h-[48px]"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          <form action={dismissQuoteStatus}>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center bg-[#F2F2F2] text-[#191919] border border-[#DFE1E4] hover:bg-[#E5E7E9] transition-colors font-semibold text-base px-4 min-h-[48px] cursor-pointer"
            >
              {isSuccess ? "Done" : "Back to form"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
