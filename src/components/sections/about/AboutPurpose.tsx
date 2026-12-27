import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutPurpose() {
  return (
    <section id="our-mission" className="scroll-mt-8 bg-cream py-9 md:py-14">
      <Container>
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <EditorialImage
              image={PREVIEW_IMAGES.kitchenCounter}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 460px, calc(100vw - 32px)"
              showIllustrativeLabel
            />
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[64ch]">
              <SectionHeading
                eyebrow="Our Mission"
                heading={APPROVED_MISSION.headline}
                description={APPROVED_MISSION.subheadline}
              />

              <dl className="mt-6 divide-y divide-hairline border-y border-hairline">
                {APPROVED_MISSION.pillars.map((pillar) => (
                  <div key={pillar.title} className="py-3.5">
                    <dt className="flex items-baseline gap-3 border-l-2 border-gold pl-3.5 font-editorial text-lg font-semibold text-deep-brown sm:text-xl">
                      <span className="font-sans text-[12.5px] font-semibold tracking-[0.06em] text-warm-brown">
                        {pillar.number}
                      </span>
                      <span>{pillar.title}</span>
                    </dt>
                    <dd className="mt-1 pl-4 text-[14.5px] leading-[1.58] text-warm-brown sm:text-[15px]">
                      {pillar.description}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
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
