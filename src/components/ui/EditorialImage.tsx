import Image from "next/image";
import type { ReefillImageAsset } from "@/lib/images";

interface EditorialImageProps {
  image: ReefillImageAsset;
  sizes: string;
  aspectClass?: string;
  objectPosition?: string;
  priority?: boolean;
  caption?: string;
  className?: string;
}

export function EditorialImage({
  image,
  sizes,
  aspectClass = "aspect-[4/3]",
  objectPosition = "object-center",
  priority = false,
  caption,
  className = "",
}: EditorialImageProps) {
  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative w-full overflow-hidden rounded-[4px] bg-deep-brown/10 ring-1 ring-deep-brown/10 ${aspectClass}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transform-none ${objectPosition}`}
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-[13px] leading-snug text-warm-brown">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
