import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutNextSteps() {
  return (
    <section className="bg-cream py-12 md:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-8 border-t border-hairline pt-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Next steps"
            heading="Explore how Reefill works for you."
            description="Learn more about our delivery and collection services, or get in touch to discuss restaurant and delivery partnerships."
          />
          <div className="flex flex-wrap gap-4">
            <ActionLink href="/services" variant="gold">
              Our Services
            </ActionLink>
            <ActionLink href="/partners" variant="outline">
              Partner With Us
            </ActionLink>
            <ActionLink href="/contact" variant="link">
              Contact Us
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
