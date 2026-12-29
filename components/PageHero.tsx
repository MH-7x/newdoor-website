import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import Image from "next/image";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ContentImage } from "@/components/ContentImage";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from "@/lib/site";

interface PageHeroProps {
  variant: "slanted-light" | "dark-split" | "framed-split" | "photo-blocks";
  breadcrumb: string;
  h1: string;
  children: ReactNode;
  image: StaticImageData;
  imageAlt: string;
  quoteHref?: string;
}

export function PageHero({
  variant,
  breadcrumb,
  h1,
  children,
  image,
  imageAlt,
  quoteHref = "#get-a-quote",
}: PageHeroProps) {
  if (variant === "slanted-light") {
    return (
      <section className="relative bg-[#F2F2F2] border-b border-[#DFE1E4] overflow-hidden">
        {/* Slanted orange roof accent inspired by design 5.png and NewDoor's logo */}
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 right-0 bottom-0 w-[34%] bg-[#FFAD2B] nd-hero-slant"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <Breadcrumb current={breadcrumb} tone="light" />
              <h1 className="text-[30px] sm:text-4xl lg:text-[44px] font-bold leading-[1.12] text-[#191919]">
                {h1}
              </h1>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#5F6367] space-y-3 nd-prose">
                {children}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[50px]"
                >
                  <PhoneIcon className="w-5 h-5" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={quoteHref}
                  className="inline-flex items-center justify-center bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-6 min-h-[50px]"
                >
                  Get a Quote
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border-4 border-white shadow-[0_12px_32px_rgba(25,25,25,0.14)]">
                <ContentImage
                  src={image}
                  alt={imageAlt}
                  ratio="16:9"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  preload
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "dark-split") {
    return (
      <section className="relative bg-[#191919] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute top-0 right-0 w-44 h-full bg-[#FFAD2B]/15 nd-roof-panel"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5">
              <Breadcrumb current={breadcrumb} tone="dark" />
              <h1 className="text-[30px] sm:text-4xl lg:text-[44px] font-bold leading-[1.12] text-white">
                {h1}
              </h1>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#D0D3D6] space-y-3 nd-prose-dark">
                {children}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[50px]"
                >
                  <PhoneIcon className="w-5 h-5" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={quoteHref}
                  className="inline-flex items-center justify-center border-2 border-[#FFAD2B] text-[#FFAD2B] hover:bg-[#FFAD2B] hover:text-[#191919] transition-colors font-semibold text-base px-6 min-h-[50px]"
                >
                  Get a Quote
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border-l-4 border-b-4 border-[#FFAD2B]">
                <ContentImage
                  src={image}
                  alt={imageAlt}
                  ratio="16:9"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  preload
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (variant === "framed-split") {
    return (
      <section className="bg-white border-b border-[#DFE1E4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 border-l-4 border-[#FFAD2B] pl-5 sm:pl-6">
              <Breadcrumb current={breadcrumb} tone="light" />
              <h1 className="text-[30px] sm:text-4xl lg:text-[42px] font-bold leading-[1.12] text-[#191919]">
                {h1}
              </h1>
              <div className="text-base sm:text-[17px] leading-relaxed text-[#5F6367] space-y-3 nd-prose">
                {children}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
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
                <a
                  href={quoteHref}
                  className="inline-flex items-center justify-center bg-[#191919] text-white hover:bg-[#2E2E2E] transition-colors font-semibold text-base px-6 min-h-[50px]"
                >
                  Get a Quote
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-[#191919] p-2 sm:p-3">
                <ContentImage
                  src={image}
                  alt={imageAlt}
                  ratio="16:9"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  preload
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // photo-blocks variant (inspired by design one.png)
  return (
    <section className="relative bg-[#191919] text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#191919]/70"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="max-w-3xl space-y-5">
          <Breadcrumb current={breadcrumb} tone="dark" />
          <h1 className="inline-block bg-white text-[#191919] px-4 py-3 sm:px-5 sm:py-3.5 text-[28px] sm:text-4xl lg:text-[44px] font-bold leading-[1.15] border-l-[6px] border-[#FFAD2B]">
            {h1}
          </h1>
          <div className="text-base sm:text-[17px] leading-relaxed text-[#E5E7E9] space-y-3 max-w-2xl nd-prose-dark">
            {children}
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-2 bg-[#FFAD2B] text-[#191919] hover:bg-[#E8991A] transition-colors font-semibold text-base px-6 min-h-[50px]"
            >
              <PhoneIcon className="w-5 h-5" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={quoteHref}
              className="inline-flex items-center justify-center border-2 border-[#FFAD2B] text-[#FFAD2B] hover:bg-[#FFAD2B] hover:text-[#191919] transition-colors font-semibold text-base px-6 min-h-[50px]"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PageBannerProps {
  breadcrumb: string;
  h1: string;
  children?: ReactNode;
  actions?: ReactNode;
}

export function PageBanner({
  breadcrumb,
  h1,
  children,
  actions,
}: PageBannerProps) {
  return (
    <section className="relative bg-[#191919] text-white border-b-4 border-[#FFAD2B] overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute top-0 right-0 bottom-0 w-48 bg-[#FFAD2B]/15 nd-roof-panel"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumb current={breadcrumb} tone="dark" />
        <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-white max-w-3xl">
          {h1}
        </h1>
        {children && (
          <div className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#D0D3D6] max-w-2xl space-y-3 nd-prose-dark">
            {children}
          </div>
        )}
        {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
