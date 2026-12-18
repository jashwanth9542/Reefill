import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PENDING_CLIENT_COPY } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function AboutOriginStory() {
  const approved = PENDING_CLIENT_COPY.originStory.approvedContent;

  return (
    <section className="bg-white py-12 md:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Our story" heading="How Reefill began." />
            <div className="mt-5 max-w-[58ch] space-y-4 text-base leading-[1.65] text-warm-brown sm:text-[17px]">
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

          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.cafeDoorway}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 540px, 100vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
