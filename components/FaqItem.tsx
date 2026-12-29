import type { ReactNode } from "react";
import { ChevronDownIcon } from "@/components/Icons";

interface FaqItemProps {
  question: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function FaqItem({
  question,
  children,
  defaultOpen = false,
}: FaqItemProps) {
  return (
    <details
      open={defaultOpen}
      className="group bg-white border border-[#DFE1E4] open:border-[#191919] transition-colors"
    >
      <summary className="flex items-center justify-between gap-4 px-5 py-4 min-h-[56px] cursor-pointer select-none">
        <h3 className="text-[17px] sm:text-lg font-semibold text-[#191919] leading-snug text-left">
          {question}
        </h3>
        <span className="w-8 h-8 bg-[#FFAD2B] text-[#191919] flex items-center justify-center shrink-0">
          <ChevronDownIcon className="nd-chevron w-4 h-4 transition-transform duration-150" />
        </span>
      </summary>
      <div className="px-5 pb-5 pt-1 text-[16px] leading-relaxed text-[#5F6367] nd-prose border-t border-[#F2F2F2]">
        {children}
      </div>
    </details>
  );
}
