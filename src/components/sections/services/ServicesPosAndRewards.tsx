import { Cpu, Gift } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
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
        className="scroll-mt-8 border-t border-hairline bg-cream-soft py-16 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <SectionHeading
                eyebrow="03 · Restaurant Technology"
                heading="All-in-One Restaurant Ordering & POS."
                description="Beyond customer ordering, Reefill provides integrated Point of Sale (POS) technology so independent local kitchens can manage digital orders and grow independently."
              />
              <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:gap-3.5">
                <ActionLink
                  href="/contact?type=restaurant"
                  variant="brown"
                  className="w-full min-[460px]:w-auto"
                >
                  Enquire about Restaurant POS
                </ActionLink>
                <ActionLink
                  href="/partners#restaurants"
                  variant="outline"
                  className="w-full min-[460px]:w-auto"
                >
                  Partner as a Restaurant
                </ActionLink>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-6 min-[600px]:gap-4 lg:col-span-7">
              {POS_CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.title}
                  className="border-t border-hairline pt-5 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:border-l-2 min-[600px]:border-l-gold min-[600px]:bg-white min-[600px]:p-6 first:border-t-0 first:pt-0 min-[600px]:first:border-t min-[600px]:first:pt-6"
                >
                  <dt className="flex items-baseline gap-3 font-editorial text-xl font-semibold text-deep-brown">
                    <span className="font-sans text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                      0{idx + 1}
                    </span>
                    <span>{cap.title}</span>
                  </dt>
                  <dd className="mt-2 text-base leading-[1.65] text-warm-brown">
                    {cap.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Informational Customer Rewards band */}
      <section
        id="rewards"
        className="scroll-mt-8 border-t border-hairline bg-white py-16 md:py-20"
      >
        <Container>
          <div className="flex items-center gap-2 text-warm-brown">
            <Gift className="h-4 w-4 text-gold" aria-hidden="true" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.06em]">
              Customer Rewards · App &amp; Web Benefits
            </span>
          </div>
          <h2 className="mt-2.5 font-editorial text-[26px] font-semibold leading-[1.2] text-deep-brown min-[375px]:text-[28px] sm:text-[32px]">
            Rewards that come back to you.
          </h2>
          <p className="mt-3 max-w-[60ch] text-base leading-[1.65] text-warm-brown">
            Available inside the Reefill application and www.reefill.in
            alongside exact dine-in menu pricing. Offer terms, eligibility, and
            active windows apply inside the Reefill app.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-8 min-[600px]:grid-cols-2 min-[600px]:gap-6 md:grid-cols-3">
            {APPROVED_REWARDS.map((reward) => (
              <article
                key={reward.title}
                className="border-t-2 border-t-gold pt-5 min-[600px]:rounded-[4px] min-[600px]:border min-[600px]:border-deep-brown/12 min-[600px]:bg-cream min-[600px]:p-6 min-[600px]:last:col-span-2 md:last:col-span-1"
              >
                <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                  {reward.title}
                </h3>
                <p className="mt-2 text-base leading-[1.65] text-warm-brown">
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
