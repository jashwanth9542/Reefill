import { Smartphone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { VERIFIED_APP_LINKS, VERIFIED_CONTACT } from "@/lib/content";

/**
 * Conceptual mobile application preview for Reefill (M/s. Dhanush Techno Systems).
 * Explicitly communicates mobile app ordering & Self-Collect without inventing Play Store,
 * App Store, or real UI screenshot assets prior to client verification.
 */
export function HomeAppShowcase() {
  const hasLiveStores = Boolean(
    VERIFIED_APP_LINKS.googlePlayStoreUrl ||
    VERIFIED_APP_LINKS.appleAppStoreUrl,
  );

  return (
    <section
      id="reefill-app"
      className="scroll-mt-8 border-t border-hairline bg-white py-9 md:py-12"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Realistic conceptual CSS smartphone frame */}
          <div className="flex justify-center lg:col-span-5">
            <div
              aria-label="Conceptual preview frame of the Reefill mobile app interface"
              className="w-full max-w-[264px] rounded-[26px] border-[5px] border-deep-brown bg-cream p-3.5 shadow-sm"
            >
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-deep-brown/25" />

              <div className="rounded-[14px] border border-deep-brown/12 bg-white p-3.5">
                <div className="flex items-center justify-between border-b border-hairline pb-2.5">
                  <span className="font-editorial text-lg font-bold text-deep-brown">
                    Reefill App
                  </span>
                  <span className="rounded-[3px] bg-deep-brown px-2 py-0.5 text-[12px] font-semibold text-gold-on-dark">
                    Conceptual
                  </span>
                </div>

                <p className="mt-3 font-editorial text-[15px] font-semibold leading-snug text-deep-brown">
                  Printed Menu Rates
                </p>
                <p className="mt-1 text-[12.5px] leading-snug text-warm-brown">
                  Local delivery &amp; Self-Collect across Visakhapatnam and
                  Anakapalli.
                </p>

                <div className="mt-3.5 space-y-2 border-t border-hairline pt-3">
                  <div className="flex items-center justify-between rounded-[4px] bg-cream-soft px-2.5 py-2 text-[12px]">
                    <span className="font-semibold text-deep-brown">
                      First Order
                    </span>
                    <span className="font-semibold text-warm-brown">
                      50% OFF*
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-[4px] bg-cream-soft px-2.5 py-2 text-[12px]">
                    <span className="font-semibold text-deep-brown">
                      Loyalty
                    </span>
                    <span className="font-semibold text-warm-brown">
                      6th-Order Reward*
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-2.5 text-center text-[12px] font-medium text-warm-brown">
                Conceptual UI mockup — not an actual app screenshot
              </p>
            </div>
          </div>

          {/* App purpose & verified availability */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.07em] text-warm-brown">
              <Smartphone className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Reefill Mobile Application &middot; Android &amp; iOS</span>
            </div>

            <h2 className="mt-2 font-editorial text-[26px] font-semibold leading-[1.16] text-deep-brown sm:text-[32px]">
              Built to be ordered inside the Reefill mobile app.
            </h2>

            <p className="mt-3 max-w-[56ch] text-base leading-[1.64] text-warm-brown">
              This website introduces {VERIFIED_CONTACT.companyName}&rsquo;s
              Reefill platform and partner ecosystem. Customer ordering,
              Self-Collect pickup codes, and in-app member offers live inside
              the mobile application—while our web menu showcase lets visitors
              preview the experience right in the browser.
            </p>

            <div className="mt-5 rounded-[6px] border border-gold/40 bg-cream-soft px-4 py-3.5 text-[14px] leading-[1.55] text-deep-brown">
              {hasLiveStores ? (
                <p>Official store download destinations are active below.</p>
              ) : (
                <div>
                  <p>
                    <strong className="font-semibold">
                      App store links pending client publication:
                    </strong>{" "}
                    Verified Google Play and Apple App Store links will be
                    activated here once supplied by{" "}
                    {VERIFIED_CONTACT.companyName}.{" "}
                    <span className="text-warm-brown">
                      (*In-app offer terms and eligibility apply inside the
                      mobile app.)
                    </span>
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    <span className="inline-flex items-center rounded-[4px] border border-deep-brown/20 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-deep-brown">
                      Google Play (Android) &middot; Link Pending Approval
                    </span>
                    <span className="inline-flex items-center rounded-[4px] border border-deep-brown/20 bg-white px-3 py-1.5 text-[12.5px] font-semibold text-deep-brown">
                      App Store (iOS) &middot; Link Pending Approval
                    </span>
                  </div>
                </div>
              )}
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-hairline pt-4 text-[13.5px] sm:grid-cols-3 sm:gap-4">
              <div>
                <dt className="font-semibold text-deep-brown">Brand Website</dt>
                <dd className="mt-0.5 text-warm-brown">
                  Company overview, POS info &amp; direct phone contact.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-deep-brown">Mobile App</dt>
                <dd className="mt-0.5 text-warm-brown">
                  Live meal orders, pickup codes &amp; wallet rewards.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-deep-brown">
                  Explore (/explore)
                </dt>
                <dd className="mt-0.5 text-warm-brown">
                  Sample menu demonstration in your browser.
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <ActionLink href="/explore" variant="brown">
                Explore Sample Menus
              </ActionLink>
              <ActionLink href="/services#rewards" variant="outline">
                How Services &amp; POS Work
              </ActionLink>
              <ActionLink href="/contact" variant="link">
                Call Team Desk
              </ActionLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
