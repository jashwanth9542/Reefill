import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  APPROVED_DIFFERENTIATORS,
  APPROVED_REWARDS,
  PENDING_CLIENT_COPY,
} from "@/lib/content";

export function AboutOriginStory() {
  const approved = PENDING_CLIENT_COPY.originStory.approvedContent;

  return (
    <section className="bg-white py-9 md:py-14">
      <Container>
        {/* Who We Are */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Who We Are"
              heading="Born in Visakhapatnam."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[62ch] space-y-4 border-t-2 border-gold pt-4 text-base leading-[1.68] text-warm-brown lg:border-l-2 lg:border-t-0 lg:pl-6 lg:pt-0 lg:text-[17px]">
              {approved?.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* How We're Different */}
        <div className="mt-9 border-t border-hairline pt-8 md:mt-12 md:pt-10">
          <SectionHeading
            eyebrow="How We’re Different"
            heading="Honest pricing for diners. Fair technology for kitchens."
          />

          <div className="mt-6 grid grid-cols-1 divide-y divide-hairline border-y border-hairline min-[600px]:mt-8 min-[600px]:grid-cols-2 min-[600px]:gap-x-10 min-[600px]:gap-y-7 min-[600px]:divide-y-0 min-[600px]:border-y-0">
            {APPROVED_DIFFERENTIATORS.map((item, idx) => (
              <article
                key={item.title}
                className="py-4 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:py-0 min-[600px]:pt-4"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  0{idx + 1}
                </span>
                <h3 className="mt-1 font-editorial text-xl font-semibold text-deep-brown sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-warm-brown">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Concise Rewards Overview Strip (links to full details on /services#rewards) */}
        <div className="mt-9 rounded-[6px] border border-deep-brown/12 bg-cream-soft p-5 sm:p-6 md:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-3.5">
            <div className="flex items-center gap-2 text-deep-brown">
              <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
              <h3 className="font-editorial text-xl font-semibold">
                In-App Customer Rewards
              </h3>
            </div>
            <Link
              href="/services#rewards"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
            >
              <span>View full reward details</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
            {APPROVED_REWARDS.map((reward) => (
              <li key={reward.title}>
                <p className="font-editorial text-[17px] font-semibold text-deep-brown">
                  {reward.title}
                </p>
                <p className="mt-1 text-[14px] leading-[1.52] text-warm-brown">
                  {reward.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
