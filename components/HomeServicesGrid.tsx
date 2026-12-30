import Link from "next/link";
import villaImg from "@/public/images/villa-movers-dubai-wrapped-sofa-driveway.webp";
import apartmentImg from "@/public/images/apartment-movers-dubai-service-lift.webp";
import houseImg from "@/public/images/house-movers-dubai-family-living-room.webp";
import localImg from "@/public/images/local-movers-dubai-street-truck-boxes.webp";
import officeImg from "@/public/images/office-desks-packed-for-move-dubai.webp";
import furnitureImg from "@/public/images/furniture-movers-dubai-wrapped-dining-table.webp";
import pianoImg from "@/public/images/piano-movers-dubai-grand-piano-skid-board.webp";
import safeImg from "@/public/images/safe-movers-dubai-steel-safe-trolley.webp";
import storageImg from "@/public/images/furniture-storage-dubai-wrapped-sofa-unit.webp";
import { ContentImage } from "@/components/ContentImage";
import {
  ArrowRightIcon,
  BrandVillaIcon,
  BrandApartmentIcon,
  BrandKeyIcon,
  BrandTruckIcon,
  BrandOfficeIcon,
  BrandSofaIcon,
  BrandPianoIcon,
  BrandSafeIcon,
  BrandStorageIcon,
} from "@/components/Icons";

export type HomeServicesVariant = "icons" | "images" | "editorial";

interface HomeServicesGridProps {
  variant?: HomeServicesVariant;
}

export function HomeServicesGrid({ variant = "icons" }: HomeServicesGridProps) {
  /* VARIANT 1: Branded Icons + Title + Description (2 cards per row on mobile, 3x3 on desktop) */
  if (variant === "icons") {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {/* 1. Villa moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandVillaIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Villa moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                You have several floors, garden furniture or a gated community
                to deal with.
              </p>
            </div>
            <Link
              href="/villa-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See villa moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 2. Apartment moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandApartmentIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Apartment moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                Your move depends on a service lift, a loading bay and building
                approval.
              </p>
            </div>
            <Link
              href="/apartment-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See apartment moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 3. House moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandKeyIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                House moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                You want one team to plan and move a full family household.
              </p>
            </div>
            <Link
              href="/house-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See house moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 4. Local moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandTruckIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Local moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                Both addresses are in Dubai and you want the job done quickly.
              </p>
            </div>
            <Link
              href="/local-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See local moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 5. Office moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandOfficeIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Office moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                You need desks, files and IT equipment moved with little lost
                working time.
              </p>
            </div>
            <Link
              href="/office-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See office moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 6. Furniture moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandSofaIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Furniture moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                You are moving a few large pieces, not a whole home.
              </p>
            </div>
            <Link
              href="/furniture-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See furniture moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 7. Piano moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandPianoIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Piano moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                You own an upright, baby grand or grand piano.
              </p>
            </div>
            <Link
              href="/piano-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See piano moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 8. Safe and locker moving */}
          <div className="bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandSafeIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Safe and locker moving
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                You have a steel safe that normal lifting cannot handle.
              </p>
            </div>
            <Link
              href="/safe-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See safe and locker moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>

          {/* 9. Furniture storage */}
          <div className="col-span-2 lg:col-span-1 bg-white border border-[#DFE1E4] border-t-[3px] border-t-[#FFAD2B] p-4 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <span className="w-11 h-11 sm:w-12 sm:h-12 bg-[#F2F2F2] border border-[#DFE1E4] text-[#191919] flex items-center justify-center">
                <BrandStorageIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[15px] sm:text-lg font-bold text-[#191919] leading-snug">
                Furniture storage
              </p>
              <p className="text-[13px] sm:text-[15px] leading-relaxed text-[#5F6367]">
                Your new home is not ready yet, or you need space for a while.
              </p>
            </div>
            <Link
              href="/furniture-storage-in-dubai"
              className="inline-flex items-center gap-1.5 text-[13px] sm:text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4 pt-1"
            >
              <span>See furniture storage</span>
              <ArrowRightIcon className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Bottom guidance split with homepage office image */}
        <div className="bg-white border border-[#DFE1E4] grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-6 sm:p-8 nd-prose">
            <p>
              If you are not sure which one fits, start with your home size. Our
              house movers, villa movers and local movers pack and move full
              homes, while our office movers plan around your working hours. The
              full household services cover packing, furniture and transport
              together. The furniture, piano and safe services are for people
              who only need help with certain items. The{" "}
              <Link href="/services">services page</Link> shows all ten side by
              side.
            </p>
          </div>
          <div className="lg:col-span-5">
            <ContentImage
              src={officeImg}
              alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
              ratio="4:3"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </div>
    );
  }

  /* VARIANT 2: Relevant Image + Title + Description Grid */
  if (variant === "images") {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Villa moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={villaImg}
              alt="Movers carry a wrapped three-seat sofa from a villa's front door to a truck on the driveway"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Villa moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  You have several floors, garden furniture or a gated community
                  to deal with.
                </p>
              </div>
              <Link
                href="/villa-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See villa moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 2. Apartment moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={apartmentImg}
              alt="Two movers guide a wrapped mattress into the padded service lift of a Dubai apartment tower"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Apartment moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  Your move depends on a service lift, a loading bay and
                  building approval.
                </p>
              </div>
              <Link
                href="/apartment-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See apartment moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 3. House moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={houseImg}
              alt="Movers fill labelled boxes in a family living room in Dubai while a wrapped bookcase waits by the door"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  House moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  You want one team to plan and move a full family household.
                </p>
              </div>
              <Link
                href="/house-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See house moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 4. Local moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={localImg}
              alt="Two movers wheel a trolley of boxes from a small truck to a low-rise building on a Dubai street"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Local moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  Both addresses are in Dubai and you want the job done quickly.
                </p>
              </div>
              <Link
                href="/local-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See local moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 5. Office moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={officeImg}
              alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Office moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  You need desks, files and IT equipment moved with little lost
                  working time.
                </p>
              </div>
              <Link
                href="/office-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See office moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 6. Furniture moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={furnitureImg}
              alt="Two movers carry a padded dining table top on its side through a wide apartment doorway in Dubai"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Furniture moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  You are moving a few large pieces, not a whole home.
                </p>
              </div>
              <Link
                href="/furniture-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See furniture moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 7. Piano moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={pianoImg}
              alt="Movers strap a padded grand piano on its side to a skid board in a bright Dubai living room"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Piano moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  You own an upright, baby grand or grand piano.
                </p>
              </div>
              <Link
                href="/piano-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See piano moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 8. Safe and locker moving */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={safeImg}
              alt="Two movers tilt a grey steel safe onto a heavy-duty trolley over floor boards in a Dubai home"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Safe and locker moving
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  You have a steel safe that normal lifting cannot handle.
                </p>
              </div>
              <Link
                href="/safe-movers-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See safe and locker moving</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>

          {/* 9. Furniture storage */}
          <div className="bg-white border border-[#DFE1E4] flex flex-col">
            <ContentImage
              src={storageImg}
              alt="A mover places a covered sofa on a pallet in a clean, bright indoor storage unit in Dubai"
              ratio="16:9"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                  Furniture storage
                </p>
                <p className="text-[15px] leading-relaxed text-[#5F6367]">
                  Your new home is not ready yet, or you need space for a while.
                </p>
              </div>
              <Link
                href="/furniture-storage-in-dubai"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#191919] hover:text-[#5F6367] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
              >
                <span>See furniture storage</span>
                <ArrowRightIcon className="w-4 h-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DFE1E4] border-l-4 border-l-[#191919] p-6 sm:p-7 nd-prose">
          <p>
            If you are not sure which one fits, start with your home size. Our
            house movers, villa movers and local movers pack and move full
            homes, while our office movers plan around your working hours. The
            full household services cover packing, furniture and transport
            together. The furniture, piano and safe services are for people who
            only need help with certain items. The{" "}
            <Link href="/services">services page</Link> shows all ten side by
            side.
          </p>
        </div>
      </div>
    );
  }

  /* VARIANT 3: Bespoke Architectural Hybrid — 3 Featured Photo Cards + 6 Charcoal-Rail Branded Icon Cards */
  return (
    <div className="space-y-6">
      {/* Row 1: 3 Flagship Home Move Photo Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Villa moving */}
        <div className="bg-white border border-[#DFE1E4] flex flex-col">
          <div className="relative">
            <ContentImage
              src={villaImg}
              alt="Movers carry a wrapped three-seat sofa from a villa's front door to a truck on the driveway"
              ratio="16:9"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <span className="absolute -bottom-5 left-5 w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shadow-md">
              <BrandVillaIcon className="w-7 h-7" />
            </span>
          </div>
          <div className="pt-8 pb-5 px-5 sm:px-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#191919]">
                Villa moving
              </p>
              <p className="text-[15px] leading-relaxed text-[#5F6367]">
                You have several floors, garden furniture or a gated community
                to deal with.
              </p>
            </div>
            <Link
              href="/villa-movers-in-dubai"
              className="inline-flex items-center justify-between pt-3 border-t border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:text-[#5F6367]"
            >
              <span>See villa moving</span>
              <span className="w-8 h-8 bg-[#FFAD2B] text-[#191919] flex items-center justify-center">
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* 2. Apartment moving */}
        <div className="bg-white border border-[#DFE1E4] flex flex-col">
          <div className="relative">
            <ContentImage
              src={apartmentImg}
              alt="Two movers guide a wrapped mattress into the padded service lift of a Dubai apartment tower"
              ratio="16:9"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <span className="absolute -bottom-5 left-5 w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shadow-md">
              <BrandApartmentIcon className="w-7 h-7" />
            </span>
          </div>
          <div className="pt-8 pb-5 px-5 sm:px-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#191919]">
                Apartment moving
              </p>
              <p className="text-[15px] leading-relaxed text-[#5F6367]">
                Your move depends on a service lift, a loading bay and building
                approval.
              </p>
            </div>
            <Link
              href="/apartment-movers-in-dubai"
              className="inline-flex items-center justify-between pt-3 border-t border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:text-[#5F6367]"
            >
              <span>See apartment moving</span>
              <span className="w-8 h-8 bg-[#FFAD2B] text-[#191919] flex items-center justify-center">
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* 3. House moving */}
        <div className="bg-white border border-[#DFE1E4] flex flex-col">
          <div className="relative">
            <ContentImage
              src={houseImg}
              alt="Movers fill labelled boxes in a family living room in Dubai while a wrapped bookcase waits by the door"
              ratio="16:9"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
            <span className="absolute -bottom-5 left-5 w-12 h-12 bg-[#191919] border-b-2 border-b-[#FFAD2B] text-white flex items-center justify-center shadow-md">
              <BrandKeyIcon className="w-7 h-7" />
            </span>
          </div>
          <div className="pt-8 pb-5 px-5 sm:px-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#191919]">
                House moving
              </p>
              <p className="text-[15px] leading-relaxed text-[#5F6367]">
                You want one team to plan and move a full family household.
              </p>
            </div>
            <Link
              href="/house-movers-in-dubai"
              className="inline-flex items-center justify-between pt-3 border-t border-[#DFE1E4] text-sm font-semibold text-[#191919] hover:text-[#5F6367]"
            >
              <span>See house moving</span>
              <span className="w-8 h-8 bg-[#FFAD2B] text-[#191919] flex items-center justify-center">
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Row 2: 6 Charcoal-Rail Branded Icon Horizontal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* 4. Local moving */}
        <div className="bg-white border border-[#DFE1E4] flex">
          <div className="w-16 sm:w-18 bg-[#191919] text-white flex items-center justify-center shrink-0 border-r-2 border-r-[#FFAD2B]">
            <BrandTruckIcon className="w-8 h-8" />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                Local moving
              </p>
              <p className="text-sm leading-relaxed text-[#5F6367]">
                Both addresses are in Dubai and you want the job done quickly.
              </p>
            </div>
            <Link
              href="/local-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
            >
              <span>See local moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 5. Office moving */}
        <div className="bg-white border border-[#DFE1E4] flex">
          <div className="w-16 sm:w-18 bg-[#191919] text-white flex items-center justify-center shrink-0 border-r-2 border-r-[#FFAD2B]">
            <BrandOfficeIcon className="w-8 h-8" />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                Office moving
              </p>
              <p className="text-sm leading-relaxed text-[#5F6367]">
                You need desks, files and IT equipment moved with little lost
                working time.
              </p>
            </div>
            <Link
              href="/office-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
            >
              <span>See office moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 6. Furniture moving */}
        <div className="bg-white border border-[#DFE1E4] flex">
          <div className="w-16 sm:w-18 bg-[#191919] text-white flex items-center justify-center shrink-0 border-r-2 border-r-[#FFAD2B]">
            <BrandSofaIcon className="w-8 h-8" />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                Furniture moving
              </p>
              <p className="text-sm leading-relaxed text-[#5F6367]">
                You are moving a few large pieces, not a whole home.
              </p>
            </div>
            <Link
              href="/furniture-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
            >
              <span>See furniture moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 7. Piano moving */}
        <div className="bg-white border border-[#DFE1E4] flex">
          <div className="w-16 sm:w-18 bg-[#191919] text-white flex items-center justify-center shrink-0 border-r-2 border-r-[#FFAD2B]">
            <BrandPianoIcon className="w-8 h-8" />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                Piano moving
              </p>
              <p className="text-sm leading-relaxed text-[#5F6367]">
                You own an upright, baby grand or grand piano.
              </p>
            </div>
            <Link
              href="/piano-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
            >
              <span>See piano moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 8. Safe and locker moving */}
        <div className="bg-white border border-[#DFE1E4] flex">
          <div className="w-16 sm:w-18 bg-[#191919] text-white flex items-center justify-center shrink-0 border-r-2 border-r-[#FFAD2B]">
            <BrandSafeIcon className="w-8 h-8" />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                Safe and locker moving
              </p>
              <p className="text-sm leading-relaxed text-[#5F6367]">
                You have a steel safe that normal lifting cannot handle.
              </p>
            </div>
            <Link
              href="/safe-movers-in-dubai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
            >
              <span>See safe and locker moving</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 9. Furniture storage */}
        <div className="bg-white border border-[#DFE1E4] flex">
          <div className="w-16 sm:w-18 bg-[#191919] text-white flex items-center justify-center shrink-0 border-r-2 border-r-[#FFAD2B]">
            <BrandStorageIcon className="w-8 h-8" />
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#191919]">
                Furniture storage
              </p>
              <p className="text-sm leading-relaxed text-[#5F6367]">
                Your new home is not ready yet, or you need space for a while.
              </p>
            </div>
            <Link
              href="/furniture-storage-in-dubai"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#191919] underline decoration-[#FFAD2B] decoration-2 underline-offset-4"
            >
              <span>See furniture storage</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom guidance split with homepage office image */}
      <div className="bg-white border border-[#DFE1E4] grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 p-6 sm:p-8 nd-prose">
          <p>
            If you are not sure which one fits, start with your home size. Our
            house movers, villa movers and local movers pack and move full
            homes, while our office movers plan around your working hours. The
            full household services cover packing, furniture and transport
            together. The furniture, piano and safe services are for people who
            only need help with certain items. The{" "}
            <Link href="/services">services page</Link> shows all ten side by
            side.
          </p>
        </div>
        <div className="lg:col-span-5">
          <ContentImage
            src={officeImg}
            alt="Dismantled office desks and labelled crates stacked beside a glass wall in a Dubai office"
            ratio="4:3"
            sizes="(max-width: 1024px) 100vw, 42vw"
          />
        </div>
      </div>
    </div>
  );
}
