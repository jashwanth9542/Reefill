import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PartnersCta() {
  return (
    <section className="bg-deep-brown py-14 text-cream md:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Start a conversation"
            heading="Let’s build something together."
            tone="light"
            description="Select the partnership enquiry option that best fits your kitchen or delivery interest."
          />
          <div className="flex flex-wrap gap-4">
            <ActionLink href="/contact?type=restaurant" variant="gold">
              Restaurant partnerships
            </ActionLink>
            <ActionLink href="/contact?type=delivery" variant="outline-light">
              Delivery partnerships
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
