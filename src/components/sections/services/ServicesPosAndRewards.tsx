import { Cpu, Gift } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { RestaurantPosIllustration } from "@/components/ui/ReefillIllustrations";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_REWARDS } from "@/lib/content";

const POS_CAPABILITIES = [
  {
    title: "Unified order intake",
    detail:
      "Receive doorstep delivery and Self-Collect pickup requests straight inside one kitchen workflow without manual re-entry.",
  },
  {
    title: "Integrated POS management",
    detail:
      "Equipping independent hotels, restaurants, cafes, and cloud kitchens with practical billing and kitchen management software.",
  },
  {
    title: "Merchant-owned pricing & relationships",
    detail:
      "Built by M/s. Dhanush Techno Systems around exact dine-in menu pricing and low-to-zero commission partnerships.",
  },
] as const;

export function ServicesPosAndRewards() {
  return (
    <>
      {/* 03: Restaurant POS Offering */}
      <section
        id="restaurant-pos"
        className="scroll-mt-8 border-t border-hairline bg-cream-soft py-10 md:py-16"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <SectionHeading
                eyebrow="03 · Restaurant Technology"
                heading="All-in-One Restaurant Ordering & POS."
                description="Beyond customer ordering, Reefill provides integrated Point of Sale (POS) technology so independent local kitchens can manage digital orders and grow independently."
              />
              <div className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:gap-3.5">
                <ActionLink
                  href="/restaurant-partner"
                  variant="brown"
                  className="w-full min-[460px]:w-auto"
                >
                  Restaurant Onboarding
                </ActionLink>
                <ActionLink
                  href="/contact?type=restaurant"
                  variant="outline"
                  className="w-full min-[460px]:w-auto"
                >
                  Enquire by Phone
                </ActionLink>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <figure>
                <RestaurantPosIllustration />
                <figcaption className="mt-2 text-[12.5px] leading-snug text-warm-brown">
                  Conceptual POS workflow schematic — authentic partner POS
                  interface captures pending client supply.
                </figcaption>
              </figure>
              <dl className="divide-y divide-hairline border-y border-hairline">
                {POS_CAPABILITIES.map((cap, idx) => (
                  <div key={cap.title} className="py-4 sm:py-5">
                    <dt className="flex items-baseline gap-3 border-l-2 border-gold pl-3.5 font-editorial text-xl font-semibold text-deep-brown">
                      <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                        0{idx + 1}
                      </span>
                      <span>{cap.title}</span>
                    </dt>
                    <dd className="mt-1.5 pl-4 text-base leading-[1.62] text-warm-brown sm:text-[15.5px]">
                      {cap.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      {/* Informational Customer Rewards band */}
      <section
        id="rewards"
        className="scroll-mt-8 border-t border-gold/25 bg-deep-brown py-10 text-cream md:py-16"
      >
        <Container>
          <div className="flex flex-col justify-between gap-4 border-b border-cream/15 pb-7 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 text-gold-on-dark">
                <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em]">
                  Customer Rewards · App Benefits
                </span>
              </div>
              <h2 className="mt-2.5 font-editorial text-[26px] font-semibold leading-[1.18] text-cream min-[375px]:text-[28px] sm:text-[34px]">
                Rewards that come back to you.
              </h2>
            </div>
            <p className="max-w-[52ch] text-[15px] leading-[1.6] text-cream/85">
              Available inside the Reefill application alongside exact dine-in
              menu pricing. Offer terms, eligibility, and active windows apply
              inside the Reefill app.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-cream/15 border-b border-cream/15 md:grid-cols-3 md:divide-x md:divide-y-0">
            {APPROVED_REWARDS.map((reward, idx) => (
              <article
                key={reward.title}
                className={`py-6 md:py-4 ${
                  idx === 0
                    ? "md:pr-7"
                    : idx === APPROVED_REWARDS.length - 1
                      ? "md:pl-7"
                      : "md:px-7"
                }`}
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold-on-dark">
                  0{idx + 1} &middot; Member Benefit
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold text-cream">
                  {reward.title}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-cream/85">
                  {reward.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
