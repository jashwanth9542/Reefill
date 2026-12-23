import type { ReactNode } from "react";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ReefillImageAsset } from "@/lib/images";

interface PartnerFeatureProps {
  id?: string;
  eyebrow: string;
  heading: ReactNode;
  image: ReefillImageAsset;
  paragraphs: string[];
  highlights: { title: string; detail: string }[];
  ctaLabel: string;
  ctaHref: string;
  reverse?: boolean;
}

export function PartnerFeature({
  id,
  eyebrow,
  heading,
  image,
  paragraphs,
  highlights,
  ctaLabel,
  ctaHref,
  reverse = false,
}: PartnerFeatureProps) {
  return (
    <article
      id={id}
      className="grid scroll-mt-8 grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14"
    >
      <div className={`lg:col-span-7 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
        <EditorialImage
          image={image}
          sizes="(min-width: 1024px) 640px, 100vw"
          aspectClass="aspect-[16/10]"
          objectPosition="object-[center_20%]"
        />
      </div>
      <div className={`lg:col-span-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}>
        <SectionHeading eyebrow={eyebrow} heading={heading} as="h2" />
        <div className="mt-4 max-w-[60ch] space-y-4 text-base leading-[1.65] text-warm-brown sm:text-[17px]">
          {paragraphs.map((text, idx) => (
            <p key={idx}>{text}</p>
          ))}
        </div>

        <dl className="mt-6 space-y-4 border-t border-hairline pt-6">
          {highlights.map((item) => (
            <div key={item.title} className="border-l-2 border-gold pl-4">
              <dt className="text-[15px] font-semibold text-deep-brown">
                {item.title}
              </dt>
              <dd className="mt-1 text-[15px] leading-[1.6] text-warm-brown">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8">
          <ActionLink
            href={ctaHref}
            variant="brown"
            className="w-full min-[460px]:w-auto"
          >
            {ctaLabel}
          </ActionLink>
        </div>
      </div>
    </article>
  );
}
