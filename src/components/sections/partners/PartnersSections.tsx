import { Container } from "@/components/layout/Container";
import { PartnerFeature } from "@/components/ui/PartnerFeature";
import { PENDING_CLIENT_COPY } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function PartnersSections() {
  const approvedProcess =
    PENDING_CLIENT_COPY.partnershipOnboardingProcess.approvedContent;

  return (
    <>
      <section className="bg-white py-12 md:py-20">
        <Container>
          <PartnerFeature
            id="restaurants"
            eyebrow="Restaurant partnerships"
            heading="For restaurant partners"
            image={PREVIEW_IMAGES.kitchenPlating}
            paragraphs={[
              "Independent kitchens are at the heart of Reefill. When you partner with us, customers can discover your kitchen in the Reefill mobile application for both food delivery and counter collection.",
              "We approach every restaurant relationship as a practical collaboration built around your kitchen's service, food quality, and everyday routine.",
            ]}
            highlights={[
              {
                title: "Delivery and collection visibility",
                detail:
                  "Reach local customers who want freshly cooked meals brought to their door or prepared for collection at your counter.",
              },
              {
                title: "Direct partnership conversations",
                detail:
                  "Speak directly with our team to discuss how Reefill works for your kitchen, menu, and service hours.",
              },
            ]}
            ctaLabel="Enquire about restaurant partnerships"
            ctaHref="/contact?type=restaurant"
          />
        </Container>
      </section>

      <section className="bg-cream py-12 md:py-20">
        <Container>
          <PartnerFeature
            id="delivery-partners"
            eyebrow="Delivery partnerships"
            heading="For delivery partners"
            image={PREVIEW_IMAGES.riderStreet}
            reverse
            paragraphs={[
              "Delivery partners are the human connection between a restaurant's kitchen pass and a customer's doorstep.",
              "Every handoff reflects care and reliability — collecting sealed parcels from participating restaurants and delivering them safely across local streets.",
            ]}
            highlights={[
              {
                title: "Connected to local kitchens",
                detail:
                  "Pick up prepared meals directly from independent restaurants and bring them to nearby neighbourhoods.",
              },
              {
                title: "Clear, straightforward enquiries",
                detail:
                  "Reach out to our partnership team to learn about current local delivery opportunities and requirements.",
              },
            ]}
            ctaLabel="Enquire about delivery partnerships"
            ctaHref="/contact?type=delivery"
          />
        </Container>
      </section>

      {approvedProcess && (
        <section className="bg-white py-12 md:py-20">
          <Container>
            <h2 className="font-editorial text-[26px] font-semibold text-deep-brown sm:text-[34px]">
              Partnership onboarding
            </h2>
            <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {approvedProcess.steps.map((step, idx) => (
                <li key={step.title} className="border-t-2 border-gold pt-5">
                  <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                    Step 0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl font-semibold text-deep-brown">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-warm-brown">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}
    </>
  );
}
