import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PENDING_CLIENT_COPY } from "@/lib/content";

export function AboutOriginStory() {
  const approved = PENDING_CLIENT_COPY.originStory.approvedContent;

  return (
    <section className="bg-white py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our story" heading="How Reefill began." />
          </div>

          <div className="lg:col-span-7">
            <div className="max-w-[60ch] space-y-5 border-l-2 border-gold pl-6 text-base leading-[1.7] text-warm-brown sm:text-[17px]">
              {approved ? (
                approved.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))
              ) : (
                <>
                  <p>
                    Every meal ordered from a neighbourhood restaurant relies on
                    a chain of real people: the kitchen team preparing the
                    dishes, the person packing the bag at the pass, and the
                    customer or rider receiving it.
                  </p>
                  <p>
                    Reefill was created as a mobile application and local food
                    network designed around those everyday connections — giving
                    customers a clear choice between delivery to their door and
                    collection from the restaurant counter.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
