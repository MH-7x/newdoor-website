import { submitQuote } from "@/lib/quote-action";

interface QuoteFormProps {
  idPrefix?: string;
  submitLabel?: string;
  className?: string;
}

export function QuoteForm({
  idPrefix = "quote",
  submitLabel = "Get a free quote",
  className = "bg-white border border-[#DFE1E4] border-t-4 border-t-[#191919] p-6 sm:p-8 shadow-[0_8px_24px_rgba(25,25,25,0.08)]",
}: QuoteFormProps) {
  return (
    <form action={submitQuote} className={className}>
      {/* Hidden honeypot against spam bots */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
      >
        <label htmlFor={`${idPrefix}-website`}>Company Website</label>
        <input
          id={`${idPrefix}-website`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Name <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base focus:bg-white focus:border-[#191919] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Phone No <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            required
            maxLength={25}
            autoComplete="tel"
            placeholder="054 707 0472"
            className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base placeholder:text-[#74787C] focus:bg-white focus:border-[#191919] transition-colors"
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-from`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Moving From <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <select
            id={`${idPrefix}-from`}
            name="movingFrom"
            required
            defaultValue="Dubai"
            className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base focus:bg-white focus:border-[#191919] transition-colors"
          >
            <option value="Dubai">Dubai</option>
            <option value="Abu Dhabi">Abu Dhabi</option>
            <option value="Sharjah">Sharjah</option>
            <option value="Ajman">Ajman</option>
            <option value="Umm Al Quwain">Umm Al Quwain</option>
            <option value="Ras Al Khaimah">Ras Al Khaimah</option>
            <option value="Fujairah">Fujairah</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-to`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Moving To <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <select
            id={`${idPrefix}-to`}
            name="movingTo"
            required
            defaultValue="Dubai"
            className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base focus:bg-white focus:border-[#191919] transition-colors"
          >
            <option value="Dubai">Dubai</option>
            <option value="Abu Dhabi">Abu Dhabi</option>
            <option value="Sharjah">Sharjah</option>
            <option value="Ajman">Ajman</option>
            <option value="Umm Al Quwain">Umm Al Quwain</option>
            <option value="Ras Al Khaimah">Ras Al Khaimah</option>
            <option value="Fujairah">Fujairah</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-type`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Moving Type <span className="text-[#B91C1C]" aria-hidden="true">*</span>
            <span className="sr-only"> (required)</span>
          </label>
          <select
            id={`${idPrefix}-type`}
            name="movingType"
            required
            defaultValue=""
            className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base focus:bg-white focus:border-[#191919] transition-colors"
          >
            <option value="" disabled>
              Select moving type
            </option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="House or townhouse">House or townhouse</option>
            <option value="Office">Office</option>
            <option value="Furniture only">Furniture only</option>
            <option value="Piano">Piano</option>
            <option value="Safe or lockers">Safe or lockers</option>
            <option value="Storage">Storage</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-date`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Date
          </label>
          <input
            id={`${idPrefix}-date`}
            name="date"
            type="date"
            className="w-full min-h-[48px] px-3.5 py-2.5 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base focus:bg-white focus:border-[#191919] transition-colors"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-sm font-semibold text-[#191919] mb-1.5"
          >
            Message
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="Your areas or buildings, floor numbers and large items"
            className="w-full px-3.5 py-3 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] text-base placeholder:text-[#5F6367] focus:bg-white focus:border-[#191919] transition-colors"
          />
        </div>
      </div>

      <div className="mt-6 pr-16 sm:pr-0">
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-8 min-h-[52px] cursor-pointer"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
