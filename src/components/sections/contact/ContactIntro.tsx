import { Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_CONTACT } from "@/lib/content";
import { PREVIEW_IMAGES } from "@/lib/images";

export function ContactIntro() {
  const primaryPhone = VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666";

  return (
    <section className="border-b border-hairline bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              as="h1"
              eyebrow="Contact Reefill · M/s. Dhanush Techno Systems"
              heading="Contact Us."
              description="Serving Visakhapatnam & Anakapalli, Andhra Pradesh, India. Reach our headquarters or Expansion Desk for customer assistance, restaurant & POS onboarding, delivery riders, and District Level Partner enquiries."
            />
            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
              <a
                href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[4px] border border-deep-brown bg-deep-brown px-6 py-3 text-[15.5px] font-semibold tracking-[0.01em] text-cream hover:border-warm-brown hover:bg-warm-brown focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold min-[460px]:min-h-[44px] min-[460px]:w-auto min-[460px]:text-[15px]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Call {primaryPhone}</span>
              </a>
              <ActionLink
                href="#enquiries"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                Browse enquiry tracks
              </ActionLink>
            </div>
          </div>

          <div className="rounded-[6px] border border-deep-brown/12 bg-cream p-3 sm:p-4 lg:col-span-6">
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
