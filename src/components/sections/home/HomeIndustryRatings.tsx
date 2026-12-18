import { Star } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INDUSTRY_RATINGS, type IndustryRatingItem } from "@/lib/content";

function PlatformMark({
  platform,
}: {
  platform: IndustryRatingItem["platform"];
}) {
  if (platform === "capterra") {
    return (
      <div className="flex h-8 items-center gap-2">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2 5L12 12L2 19V5Z" fill="#FF9D28" />
          <path d="M12 12L22 5L15 20L12 12Z" fill="#044D80" />
        </svg>
        <span className="font-sans text-[19px] font-bold tracking-tight text-deep-brown">
          Capterra
        </span>
      </div>
    );
  }

  if (platform === "softwaresuggest") {
    return (
      <div className="flex h-8 items-center">
        <span className="font-editorial text-[19px] font-semibold tracking-tight text-deep-brown">
          SoftwareSuggest
        </span>
      </div>
    );
  }

  return (
    <div className="flex h-8 items-center gap-1.5">
      <span className="font-sans text-[20px] font-bold tracking-tight text-deep-brown">
        Google
      </span>
    </div>
  );
}

export function HomeIndustryRatings() {
  return (
    <section className="border-t border-hairline bg-cream py-14 md:py-20">
      <Container>
        <div className="text-center">
          <SectionHeading
            eyebrow="Recognition"
            heading="Industry ratings"
            align="center"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {INDUSTRY_RATINGS.map((item) => (
            <article
              key={item.platform}
              className="flex flex-col items-center rounded-[4px] border border-deep-brown/12 bg-white px-6 py-8 text-center transition-colors duration-150 hover:border-gold"
            >
              <PlatformMark platform={item.platform} />

              {item.subLabel && (
                <p className="mt-1 text-[13px] font-medium text-warm-brown">
                  {item.subLabel}
                </p>
              )}

              <div className="mt-4 flex flex-col items-center gap-1.5 rounded-[4px] border border-deep-brown/10 bg-cream-soft px-5 py-2.5">
                <div
                  className="flex items-center gap-1 text-gold"
                  aria-label={`${item.score} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-[15px] font-bold tabular-nums text-deep-brown">
                  {item.score}
                </span>
              </div>

              <p className="mt-5 max-w-[30ch] text-[15px] leading-[1.6] text-warm-brown">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
