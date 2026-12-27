import Image from "next/image";
import type { ReefillImageAsset } from "@/lib/images";

interface EditorialImageProps {
  image: ReefillImageAsset;
  sizes: string;
  aspectClass?: string;
  objectPosition?: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  caption?: string;
  showIllustrativeLabel?: boolean;
  className?: string;
}

export function EditorialImage({
  image,
  sizes,
  aspectClass = "aspect-[4/3]",
  objectPosition = "object-center",
  priority = false,
  loading = "lazy",
  caption,
  showIllustrativeLabel = false,
  className = "",
}: EditorialImageProps) {
  const displayCaption =
    caption ??
    (showIllustrativeLabel && image.isTemporaryPreview
      ? image.caption
      : undefined);

  return (
    <figure className={className}>
      <div
        className={`relative w-full overflow-hidden rounded-[4px] bg-cream-soft ring-1 ring-deep-brown/10 ${aspectClass}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          quality={85}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? undefined : loading}
          className={`object-cover ${objectPosition}`}
        />
      </div>
      {displayCaption && (
        <figcaption className="mt-2 text-[12.5px] leading-snug text-warm-brown">
          {displayCaption}
        </figcaption>
      )}
    </figure>
  );
}
