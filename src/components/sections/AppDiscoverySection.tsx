import { Smartphone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VERIFIED_APP_LINKS } from "@/lib/content";

interface AppDiscoverySectionProps {
  surface?: "cream" | "white";
}

export function AppDiscoverySection({
  surface = "white",
}: AppDiscoverySectionProps) {
  const bgClass = surface === "cream" ? "bg-cream" : "bg-white";
  const hasVerifiedStoreLinks = Boolean(
    VERIFIED_APP_LINKS.appleAppStoreUrl ||
    VERIFIED_APP_LINKS.googlePlayStoreUrl,
  );

  return (
    <section className={`${bgClass} border-t border-hairline py-12 md:py-20`}>
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Mobile application"
              heading="Experience Reefill."
              description="Customers discover participating local kitchens and arrange food delivery or collection directly inside the Reefill mobile application. This website provides brand and partnership information rather than online ordering."
            />
          </div>

          <div className="lg:col-span-5">
            <div className="border-l-2 border-gold pl-6">
              <div className="inline-flex h-10 w-10 items-center justify-center text-warm-brown">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-editorial text-xl font-semibold text-deep-brown">
                Available through the Reefill app
              </h3>

              {hasVerifiedStoreLinks ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  {VERIFIED_APP_LINKS.appleAppStoreUrl && (
                    <ActionLink
                      href={VERIFIED_APP_LINKS.appleAppStoreUrl}
                      variant="brown"
                      external
                    >
                      Download on App Store
                    </ActionLink>
                  )}
                  {VERIFIED_APP_LINKS.googlePlayStoreUrl && (
                    <ActionLink
                      href={VERIFIED_APP_LINKS.googlePlayStoreUrl}
                      variant="outline"
                      external
                    >
                      Get it on Google Play
                    </ActionLink>
                  )}
                </div>
              ) : (
                <>
                  <p className="mt-2 text-[15px] leading-[1.6] text-warm-brown">
                    Official store listing links are published once confirmed.
                    If you need assistance with the Reefill app, our team is
                    ready to help.
                  </p>
                  <div className="mt-4">
                    <ActionLink href="/contact" variant="link">
                      Contact customer assistance
                    </ActionLink>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
