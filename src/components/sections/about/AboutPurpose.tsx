import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PENDING_CLIENT_COPY } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

const EDITORIAL_FOCUS_PILLARS = [
  {
    number: "01",
    title: "Local kitchens first",
    detail:
      "Supporting independent food businesses by connecting them with customers who value freshly prepared local meals.",
  },
  {
    number: "02",
    title: "Everyday flexibility",
    detail:
      "Giving customers the freedom to choose between doorstep delivery and picking up directly from the counter.",
  },
  {
    number: "03",
    title: "Human relationships",
    detail:
      "Treating restaurant teams, delivery partners, and customers as connected participants in the same local food community.",
  },
] as const;

export function AboutPurpose() {
  const approved = PENDING_CLIENT_COPY.missionAndVision.approvedContent;

  return (
    <section className="bg-cream py-14 md:py-20">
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
            <div className="max-w-[62ch]">
              <SectionHeading
                eyebrow="Our purpose"
                heading="Built around local kitchens and everyday life."
              />

              {approved ? (
                <div className="mt-6 space-y-6 text-base leading-[1.65] text-warm-brown sm:text-[17px]">
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                      Mission
                    </h3>
                    <p className="mt-2">{approved.mission}</p>
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                      Vision
                    </h3>
                    <p className="mt-2">{approved.vision}</p>
                  </div>
                  <div>
                    <h3 className="font-editorial text-xl font-semibold text-deep-brown">
                      Values
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {approved.values.map((val) => (
                        <li key={val.title}>
                          <strong className="text-deep-brown">
                            {val.title}:{" "}
                          </strong>
                          {val.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <dl className="mt-6 space-y-4">
                  {EDITORIAL_FOCUS_PILLARS.map((pillar) => (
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
                        {pillar.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
