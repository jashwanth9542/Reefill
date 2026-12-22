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
    <section className="bg-deep-brown py-16 text-cream md:py-20">
      <Container>
        <SectionHeading
          eyebrow="How it connects"
          heading="The Reefill ecosystem."
          tone="light"
          description="Depending on how you choose to enjoy your meal, Reefill supports two clear journeys through the same local network."
        />

        <div className="mt-12 space-y-12 md:mt-10 md:space-y-8">
          {/* Delivery Journey */}
          <div className="border-t border-cream/20 pt-8 md:border md:bg-deep-brown-ink/40 md:p-8">
            <h3 className="font-editorial text-2xl font-semibold text-gold">
              Delivery journey
            </h3>
            <ol className="mt-6 grid grid-cols-1 gap-6 border-l-2 border-gold/40 pl-5 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0">
              {DELIVERY_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between md:border-l md:border-cream/20 md:pl-5 first:md:border-0 first:md:pl-0"
                >
                  <div>
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                      Step 0{idx + 1}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      <p className="font-editorial text-xl font-semibold text-cream md:text-lg">
                        {item.step}
                      </p>
                      {idx < DELIVERY_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-gold/80 md:inline-block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-1.5 text-base leading-[1.6] text-cream/85 md:text-[15px]">
                      {item.role}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Collection Journey */}
          <div className="border-t border-cream/20 pt-8 md:border md:bg-deep-brown-ink/40 md:p-8">
            <h3 className="font-editorial text-2xl font-semibold text-gold">
              Collection journey
            </h3>
            <ol className="mt-6 grid grid-cols-1 gap-6 border-l-2 border-gold/40 pl-5 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0">
              {COLLECTION_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="relative flex flex-col justify-between md:border-l md:border-cream/20 md:pl-5 first:md:border-0 first:md:pl-0"
                >
                  <div>
                    <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-gold">
                      Step 0{idx + 1}
                    </span>
                    <div className="mt-1 flex items-center gap-2">
                      <p className="font-editorial text-xl font-semibold text-cream md:text-lg">
                        {item.step}
                      </p>
                      {idx < COLLECTION_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-gold/80 md:inline-block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-1.5 text-base leading-[1.6] text-cream/85 md:text-[15px]">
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
