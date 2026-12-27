import { Bike, Phone, Store } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_CONTACT } from "@/lib/content";

export function PartnersCta() {
  const primaryPhone = VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666";

  return (
    <section className="border-t border-hairline bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="rounded-[6px] border border-gold/30 bg-deep-brown p-6 text-cream shadow-sm sm:p-10 lg:p-12">
          <div className="max-w-[62ch]">
            <SectionHeading
              eyebrow="Start a conversation"
              heading="Let’s build something together."
              tone="light"
              description="Follow our simple three-step partnership path or reach M/s. Dhanush Techno Systems directly by phone."
            />
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-3 border-y border-cream/15 py-4 text-[13.5px] sm:grid-cols-3 sm:gap-5">
            <li>
              <span className="font-semibold text-gold-on-dark">
                01 &middot; Compare Tracks
              </span>{" "}
              <span className="text-cream/85">
                Review kitchen POS &amp; 0% campaign or rider details.
              </span>
            </li>
            <li>
              <span className="font-semibold text-gold-on-dark">
                02 &middot; Prepare Enquiry
              </span>{" "}
              <span className="text-cream/85">
                Preview the interactive Restaurant Onboarding demo.
              </span>
            </li>
            <li>
              <span className="font-semibold text-gold-on-dark">
                03 &middot; Direct Call
              </span>{" "}
              <span className="text-cream/85">
                Connect straight with Visakhapatnam office at {primaryPhone}.
              </span>
            </li>
          </ol>

          <div className="mt-7 grid grid-cols-1 divide-y divide-cream/15 border-b border-cream/15 min-[600px]:grid-cols-2 min-[600px]:gap-10 min-[600px]:divide-y-0 min-[600px]:border-b-0">
            <div className="flex flex-col justify-between py-6 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:py-0 min-[600px]:pt-6">
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown-ink text-gold-on-dark">
                  <Store className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                  For kitchens
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-cream/85">
                  Low-to-zero commission partnerships (0% campaign) and
                  integrated POS management.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ActionLink
                  href="/restaurant-partner"
                  variant="gold"
                  className="w-full sm:w-auto"
                >
                  Restaurant Onboarding
                </ActionLink>
                <a
                  href={`tel:${primaryPhone.replace(/\s+/g, "")}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold tabular-nums text-gold-on-dark underline underline-offset-4 hover:text-cream"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{primaryPhone}</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between py-6 min-[600px]:border-t-2 min-[600px]:border-t-gold min-[600px]:py-0 min-[600px]:pt-6">
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/35 bg-deep-brown-ink text-gold-on-dark">
                  <Bike className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-editorial text-xl font-semibold text-cream">
                  For riders
                </h3>
                <p className="mt-1.5 text-[15px] leading-[1.6] text-cream/85">
                  Enquire about delivering meals across Visakhapatnam and
                  Anakapalli.
                </p>
              </div>
              <div className="mt-5">
                <ActionLink
                  href="/contact?type=delivery"
                  variant="outline-light"
                  className="w-full sm:w-auto"
                >
                  Delivery partnerships
                </ActionLink>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
