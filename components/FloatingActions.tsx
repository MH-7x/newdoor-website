import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

export function FloatingActions() {
  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-3"
      aria-label="Quick contact buttons"
    >
      <a
        href={WHATSAPP_HREF}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp NewDoor Movers and Packers on 054 707 0472"
        className="nd-fab-ring relative w-14 h-14 rounded-full bg-[#128C7E] text-white hover:bg-[#0F766B] transition-colors shadow-[0_4px_16px_rgba(25,25,25,0.28)] flex items-center justify-center"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
      <a
        href={PHONE_HREF}
        aria-label="Call NewDoor Movers and Packers on 054 707 0472"
        className="nd-fab-ring relative w-14 h-14 rounded-full bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors shadow-[0_4px_16px_rgba(25,25,25,0.28)] flex items-center justify-center"
      >
        <PhoneIcon className="w-6 h-6" />
      </a>
    </div>
  );
}
