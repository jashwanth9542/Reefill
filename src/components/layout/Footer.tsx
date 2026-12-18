import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ReefillLogo } from "@/components/ui/ReefillLogo";
import {
  VERIFIED_CONTACT,
  VERIFIED_LEGAL_LINKS,
  VERIFIED_SOCIAL_LINKS,
} from "@/lib/content";
import { FOOTER_NAV_ITEMS } from "@/lib/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const hasVerifiedContact = Boolean(
    VERIFIED_CONTACT.generalEmail ||
    VERIFIED_CONTACT.phoneNumber ||
    VERIFIED_CONTACT.officeAddressOrRegion,
  );

  return (
    <footer className="mt-auto bg-deep-brown text-cream">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <ReefillLogo tone="light" />
            <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.6] text-cream/85">
              Connecting local kitchens, customers, and delivery partners
              through everyday food delivery and collection.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-1">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[36px] items-center text-[15px] text-cream/90 underline-offset-4 transition-colors duration-150 hover:text-gold hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
              Connect
            </h2>
            <div className="mt-4 space-y-3 text-[15px] leading-[1.6] text-cream/85">
              {hasVerifiedContact ? (
                <>
                  {VERIFIED_CONTACT.generalEmail && (
                    <p>
                      <a
                        href={`mailto:${VERIFIED_CONTACT.generalEmail}`}
                        className="underline underline-offset-4 hover:text-gold"
                      >
                        {VERIFIED_CONTACT.generalEmail}
                      </a>
                    </p>
                  )}
                  {VERIFIED_CONTACT.phoneNumber && (
                    <p>{VERIFIED_CONTACT.phoneNumber}</p>
                  )}
                  {VERIFIED_CONTACT.officeAddressOrRegion && (
                    <p>{VERIFIED_CONTACT.officeAddressOrRegion}</p>
                  )}
                </>
              ) : (
                <p>
                  For brand, customer, or partnership enquiries, visit our{" "}
                  <Link
                    href="/contact"
                    className="font-medium text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                  >
                    Contact Us
                  </Link>{" "}
                  page.
                </p>
              )}

              {VERIFIED_SOCIAL_LINKS.length > 0 && (
                <ul className="flex flex-wrap gap-4 pt-2">
                  {VERIFIED_SOCIAL_LINKS.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center text-[14px] text-cream/90 underline underline-offset-4 hover:text-gold"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-[13px] text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Reefill. All rights reserved.</p>
          {VERIFIED_LEGAL_LINKS.length > 0 && (
            <ul className="flex flex-wrap gap-6">
              {VERIFIED_LEGAL_LINKS.map((legal) => (
                <li key={legal.href}>
                  <Link
                    href={legal.href}
                    className="underline underline-offset-4 hover:text-gold"
                  >
                    {legal.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Container>
    </footer>
  );
}
