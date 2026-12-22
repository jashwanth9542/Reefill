import { Bike } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { PartnerFeature } from "@/components/ui/PartnerFeature";
import { SectionHeading } from "@/components/ui/SectionHeading";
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
            image={PREVIEW_IMAGES.partnersRestaurants}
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
          <article
            id="delivery-partners"
            className="grid scroll-mt-8 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-14"
          >
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Delivery partnerships"
                heading="For delivery partners"
                as="h2"
              />
              <div className="mt-4 max-w-[60ch] space-y-4 text-base leading-[1.65] text-warm-brown sm:text-[17px]">
                <p>
                  Delivery partners are the human connection between a
                  restaurant&rsquo;s kitchen pass and a customer&rsquo;s
                  doorstep.
                </p>
                <p>
                  Every handoff reflects care and reliability — collecting
                  sealed parcels from participating restaurants and delivering
                  them safely across local streets.
                </p>
              </div>
              <div className="mt-8">
                <ActionLink href="/contact?type=delivery" variant="brown">
                  Enquire about delivery partnerships
                </ActionLink>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <div className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-white p-6 sm:p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/12 bg-cream text-warm-brown">
                  <Bike className="h-5 w-5" aria-hidden="true" />
                </div>
                <dl className="mt-5 space-y-5">
                  <div className="border-l-2 border-gold pl-4">
                    <dt className="text-[15px] font-semibold text-deep-brown">
                      Connected to local kitchens
                    </dt>
                    <dd className="mt-1 text-[15px] leading-[1.6] text-warm-brown">
                      Pick up prepared meals directly from independent
                      restaurants and bring them to nearby neighbourhoods.
                    </dd>
                  </div>
                  <div className="border-l-2 border-gold pl-4">
                    <dt className="text-[15px] font-semibold text-deep-brown">
                      Clear, straightforward enquiries
                    </dt>
                    <dd className="mt-1 text-[15px] leading-[1.6] text-warm-brown">
                      Reach out to our partnership team to learn about current
                      local delivery opportunities and requirements.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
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
