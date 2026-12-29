import Image, { type StaticImageData } from "next/image";

interface ContentImageProps {
  src: StaticImageData;
  alt: string;
  ratio: "16:9" | "4:3" | "3:2";
  sizes: string;
  preload?: boolean;
  className?: string;
}

const RATIO_CLASS = {
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "3:2": "aspect-[3/2]",
} as const;

export function ContentImage({
  src,
  alt,
  ratio,
  sizes,
  preload = false,
  className = "",
}: ContentImageProps) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#F2F2F2] ${RATIO_CLASS[ratio]} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        className="object-cover"
      />
    </div>
  );
}
