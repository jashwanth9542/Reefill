import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DELIVERY_STEPS = [
  {
    step: "Customer",
    role: "Chooses delivery in the Reefill mobile app",
  },
  {
    step: "Reefill",
    role: "Coordinates the order between kitchen and rider",
  },
  {
    step: "Restaurant",
    role: "Prepares and packs the meal fresh for handoff",
  },
  {
    step: "Delivery Partner",
    role: "Collects from the pass and delivers to the door",
  },
] as const;

const COLLECTION_STEPS = [
  {
    step: "Customer",
    role: "Chooses collection in the Reefill mobile app",
  },
  {
    step: "Reefill",
    role: "Shares the request directly with the kitchen",
  },
  {
    step: "Restaurant",
    role: "Prepares the order for counter pickup",
  },
  {
    step: "Customer Collection",
    role: "Collects the meal directly from the restaurant",
  },
] as const;

export function AboutEcosystem() {
  return (
    <section className="bg-deep-brown py-12 text-cream md:py-20">
      <Container>
        <SectionHeading
          eyebrow="How it connects"
          heading="The Reefill ecosystem."
          tone="light"
          description="Depending on how you choose to enjoy your meal, Reefill supports two clear journeys through the same local network."
        />

        <div className="mt-10 space-y-8">
          {/* Delivery Journey */}
          <div className="border border-cream/20 bg-deep-brown-ink/40 p-6 md:p-8">
            <h3 className="font-editorial text-xl font-semibold text-gold sm:text-2xl">
              Delivery journey
            </h3>
            <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
              {DELIVERY_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between border-t border-cream/20 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0 first:border-0 first:pl-0 first:pt-0"
                >
                  <div>
                    <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-gold">
                      0{idx + 1}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      <p className="font-editorial text-lg font-semibold text-cream">
                        {item.step}
                      </p>
                      {idx < DELIVERY_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-gold/80 md:inline-block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.55] text-cream/85">
                      {item.role}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Collection Journey */}
          <div className="border border-cream/20 bg-deep-brown-ink/40 p-6 md:p-8">
            <h3 className="font-editorial text-xl font-semibold text-gold sm:text-2xl">
              Collection journey
            </h3>
            <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-6">
              {COLLECTION_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between border-t border-cream/20 pt-4 md:border-l md:border-t-0 md:pl-5 md:pt-0 first:border-0 first:pl-0 first:pt-0"
                >
                  <div>
                    <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-gold">
                      0{idx + 1}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      <p className="font-editorial text-lg font-semibold text-cream">
                        {item.step}
                      </p>
                      {idx < COLLECTION_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-gold/80 md:inline-block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-2 text-[15px] leading-[1.55] text-cream/85">
                      {item.role}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
