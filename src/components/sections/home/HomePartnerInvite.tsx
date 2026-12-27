import { Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { VERIFIED_CONTACT } from "@/lib/content";

/**
 * Restaurant & Delivery Partner Invitation ("Own a Restaurant?")
 */
export function HomePartnerInvite() {
  const primaryPhone = VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666";

  return (
    <section className="border-t border-hairline bg-white py-9 lg:py-12">
      <Container>
        <div className="grid grid-cols-1 gap-7 rounded-[10px] bg-deep-brown p-6 text-cream sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
          <div className="max-w-[56ch] lg:col-span-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark">
              Kitchen Partnerships &middot; {VERIFIED_CONTACT.companyName}
            </p>
            <h2 className="mt-2 font-editorial text-[26px] font-semibold leading-[1.15] text-cream sm:text-[32px] lg:text-[34px]">
              Own a Restaurant?
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.64] text-cream/85 sm:text-base">
              Keep more of what your kitchen earns with low-to-zero commission
              partnerships, exact dine-in menu pricing, and integrated POS tools
              across {VERIFIED_CONTACT.serviceRegion}.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2 lg:col-span-6 lg:gap-3.5">
            <ActionLink
              href="/restaurant-partner"
              variant="gold"
              className="w-full"
            >
              Partner Onboarding
            </ActionLink>
            <ActionLink
              href="/partners"
              variant="outline-light"
              className="w-full"
            >
              Partner With Reefill
            </ActionLink>
            <ActionLink
              href="/partners#delivery-partners"
              variant="outline-light"
              className="w-full"
            >
              Delivery Partners
            </ActionLink>
            <a
              href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-gold/40 bg-deep-brown-ink/60 px-4 py-2.5 text-[14.5px] font-semibold tabular-nums text-gold-on-dark underline decoration-gold/50 underline-offset-4 hover:border-gold hover:text-cream"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{primaryPhone}</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
