import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_MISSION } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutPurpose() {
  return (
    <section id="our-mission" className="scroll-mt-8 bg-cream py-14 md:py-20">
      <Container>
        <div className="max-w-[66ch]">
          <SectionHeading
            eyebrow="Our Mission"
            heading={APPROVED_MISSION.headline}
            description={APPROVED_MISSION.subheadline}
          />
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <EditorialImage
              image={PREVIEW_IMAGES.kitchenCounter}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 460px, 100vw"
            />

            <div className="rounded-[4px] border border-deep-brown/12 bg-white p-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                The Problem We’re Solving
              </p>
              <div className="mt-3 space-y-3 text-[15px] leading-[1.65] text-warm-brown">
                {APPROVED_MISSION.problemParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-[4px] border border-gold/40 border-l-4 border-l-gold bg-white p-6 sm:p-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                Our Core Mission
              </p>
              <p className="mt-2 font-editorial text-xl font-semibold leading-relaxed text-deep-brown sm:text-2xl">
                {APPROVED_MISSION.coreMission}
              </p>
            </div>

            <div>
              <h3 className="font-editorial text-2xl font-semibold text-deep-brown">
                The Three Pillars of Reefill
              </h3>
              <dl className="mt-5 space-y-4">
                {APPROVED_MISSION.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-[4px] border border-deep-brown/12 bg-white p-5 sm:p-6"
                  >
                    <dt className="flex items-baseline gap-3 font-editorial text-xl font-semibold text-deep-brown">
                      <span className="font-sans text-[13px] font-semibold tracking-[0.06em] text-gold">
                        {pillar.number}
                      </span>
                      <span>{pillar.title}</span>
                    </dt>
                    <dd className="mt-2 text-[15px] leading-[1.65] text-warm-brown">
                      {pillar.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
