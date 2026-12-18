import type { ReactNode } from "react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ReefillImageAsset } from "@/lib/images";

interface ImageFeatureProps {
  id?: string;
  eyebrow?: string;
  heading: ReactNode;
  image: ReefillImageAsset;
  imageSizes?: string;
  imageAspectClass?: string;
  imagePosition?: string;
  reverse?: boolean;
  children: ReactNode;
  action?: ReactNode;
  caption?: string;
}

export function ImageFeature({
  id,
  eyebrow,
  heading,
  image,
  imageSizes = "(min-width: 1024px) 540px, 100vw",
  imageAspectClass = "aspect-[4/3]",
  imagePosition = "object-center",
  reverse = false,
  children,
  action,
  caption,
}: ImageFeatureProps) {
  return (
    <div
      id={id}
      className="grid scroll-mt-8 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
    >
      <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
        <EditorialImage
          image={image}
          sizes={imageSizes}
          aspectClass={imageAspectClass}
          objectPosition={imagePosition}
          caption={caption}
        />
      </div>
      <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
        <SectionHeading eyebrow={eyebrow} heading={heading} as="h2" />
        <div className="mt-4 max-w-[60ch] space-y-4 text-base leading-[1.6] text-warm-brown sm:text-[17px]">
          {children}
        </div>
        {action && <div className="mt-6">{action}</div>}
      </div>
    </div>
  );
}
