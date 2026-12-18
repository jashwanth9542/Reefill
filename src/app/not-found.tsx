import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <Container>
        <div className="max-w-[58ch]">
          <SectionHeading
            as="h1"
            eyebrow="Page not found"
            heading="We could not find the page you were looking for."
            description="The link may have moved or the address may be mistyped. You can return to the Reefill homepage or explore our services and partnership information."
          />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ActionLink href="/" variant="gold">
              Back to Home
            </ActionLink>
            <ActionLink href="/services" variant="outline">
              Explore Our Services
            </ActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
