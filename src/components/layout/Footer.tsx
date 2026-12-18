import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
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

  return (
    <footer className="mt-auto border-t-2 border-gold/60 bg-deep-brown-ink text-cream">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <ReefillLogo tone="light" />
            <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.6] text-cream/85">
              Connecting local kitchens, customers, and delivery partners
              through everyday food delivery and collection.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-1">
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

          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-gold">
              Contact &amp; Office
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-[1.6] text-cream/85">
              {VERIFIED_CONTACT.officeAddress && (
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <address className="not-italic">
                    {VERIFIED_CONTACT.officeAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              )}

              {VERIFIED_CONTACT.contactNumbers.length > 0 && (
                <div className="flex items-start gap-2.5">
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {VERIFIED_CONTACT.contactNumbers.map((num) => (
                      <li key={num}>
                        <a
                          href={`tel:${num}`}
                          className="inline-flex min-h-[36px] items-center font-medium text-cream underline decoration-gold/50 underline-offset-4 transition-colors duration-150 hover:text-gold"
                        >
                          {num}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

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
