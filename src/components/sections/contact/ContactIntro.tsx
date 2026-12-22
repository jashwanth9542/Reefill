import { Container } from "@/components/layout/Container";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ContactIntro() {
  return (
    <section className="bg-cream py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Contact Reefill · M/s. Dhanush Techno Systems"
              heading="Contact Us."
              description="Serving Visakhapatnam & Anakapalli, Andhra Pradesh, India. Reach our headquarters or Expansion Desk for customer assistance, restaurant & POS onboarding, delivery riders, and District Level Partner enquiries."
            />
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              image={PREVIEW_IMAGES.cafeDoorway}
              aspectClass="aspect-[4/3]"
              sizes="(min-width: 1024px) 540px, 100vw"
              priority
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
