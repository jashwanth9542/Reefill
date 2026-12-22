import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutPurpose() {
  return (
    <section id="our-mission" className="scroll-mt-8 bg-cream py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <EditorialImage
              image={PREVIEW_IMAGES.kitchenCounter}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 460px, 100vw"
            />
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[64ch]">
              <SectionHeading
                eyebrow="Our Mission"
                heading={APPROVED_MISSION.headline}
                description={APPROVED_MISSION.subheadline}
              />

              <dl className="mt-6 space-y-4">
                {APPROVED_MISSION.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-[4px] border border-deep-brown/12 bg-white p-5"
                  >
                    <dt className="flex items-baseline gap-3 font-editorial text-xl font-semibold text-deep-brown">
                      <span className="font-sans text-[13px] font-semibold tracking-[0.06em] text-gold">
                        {pillar.number}
                      </span>
                      <span>{pillar.title}</span>
                    </dt>
                    <dd className="mt-2 text-base leading-[1.6] text-warm-brown">
                      {pillar.description}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
                <ActionLink
                  href="/mission"
                  variant="brown"
                  className="w-full min-[460px]:w-auto"
                >
                  Read Our Full Mission
                </ActionLink>
                <ActionLink
                  href="/partners"
                  variant="outline"
                  className="w-full min-[460px]:w-auto"
                >
                  Partner With Us
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
