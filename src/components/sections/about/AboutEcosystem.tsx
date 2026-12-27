import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const DELIVERY_STEPS = [
  { step: "Customer", role: "Chooses delivery in the Reefill mobile app" },
  { step: "Reefill", role: "Coordinates the order between kitchen and rider" },
  { step: "Restaurant", role: "Prepares and packs the meal fresh for handoff" },
  {
    step: "Delivery Partner",
    role: "Collects from the pass and delivers to the door",
  },
] as const;

const COLLECTION_STEPS = [
  { step: "Customer", role: "Chooses collection in the Reefill mobile app" },
  { step: "Reefill", role: "Shares the request directly with the kitchen" },
  { step: "Restaurant", role: "Prepares the order for counter pickup" },
  {
    step: "Customer Collection",
    role: "Collects the meal directly from the restaurant",
  },
] as const;

export function AboutEcosystem() {
  return (
    <section className="bg-deep-brown py-9 text-cream md:py-14">
      <Container>
        <SectionHeading
          eyebrow="How it connects"
          heading="The Reefill ecosystem."
          tone="light"
          description="Reefill supports two clear journeys across the same Visakhapatnam and Anakapalli network."
        />

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <div className="rounded-[6px] border border-cream/20 bg-deep-brown-ink/40 p-5 sm:p-6">
            <h3 className="font-editorial text-xl font-semibold text-gold-on-dark sm:text-2xl">
              Delivery journey
            </h3>
            <ol className="mt-4 divide-y divide-cream/12">
              {DELIVERY_STEPS.map((item, idx) => (
                <li key={item.step} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-gold-on-dark">
                      0{idx + 1}
                    </span>
                    <span className="font-editorial text-[17px] font-semibold text-cream">
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14.5px] leading-[1.52] text-cream/85">
                    {item.role}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[6px] border border-cream/20 bg-deep-brown-ink/40 p-5 sm:p-6">
            <h3 className="font-editorial text-xl font-semibold text-gold-on-dark sm:text-2xl">
              Collection journey
            </h3>
            <ol className="mt-4 divide-y divide-cream/12">
              {COLLECTION_STEPS.map((item, idx) => (
                <li key={item.step} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-gold-on-dark">
                      0{idx + 1}
                    </span>
                    <span className="font-editorial text-[17px] font-semibold text-cream">
                      {item.step}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[14.5px] leading-[1.52] text-cream/85">
                    {item.role}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
