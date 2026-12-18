import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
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
    <footer className="mt-auto border-t-2 border-gold/65 bg-deep-brown-ink text-cream">
      <Container className="py-14 md:py-20">
        {/* Top editorial brand signature band */}
        <div className="flex flex-col justify-between gap-6 border-b border-cream/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[54ch]">
            <ReefillLogo tone="light" />
            <p className="mt-4 font-editorial text-2xl font-medium leading-[1.3] text-cream sm:text-[28px]">
              Local kitchens, everyday convenience, and{" "}
              <em className="font-normal italic text-gold">
                human connection.
              </em>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-cream/25 px-5 py-2.5 text-[14.5px] font-semibold text-cream transition-colors duration-150 hover:border-gold hover:text-gold"
            >
              <span>Our Services</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/partners"
              className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-gold bg-gold px-5 py-2.5 text-[14.5px] font-semibold text-deep-brown-ink transition-colors duration-150 hover:border-gold-hover hover:bg-gold-hover"
            >
              <span>Partner With Us</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Main 12-column footer directory */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.09em] text-gold">
              About Reefill
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.65] text-cream/85">
              Connecting local kitchens, customers, and delivery partners
              through thoughtful food delivery and restaurant counter
              collection.
            </p>
            <p className="mt-4 text-[13px] font-medium text-cream/65">
              Operated by {VERIFIED_CONTACT.companyName}
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.09em] text-gold">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[38px] items-center text-[15px] text-cream/90 underline-offset-4 transition-colors duration-150 hover:text-gold hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-[4px] border border-gold/25 bg-deep-brown/60 p-5 sm:p-6">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.09em] text-gold">
                Contact &amp; Office
              </h2>
              <div className="mt-4 space-y-4 text-[14.5px] leading-[1.6] text-cream/90">
                {VERIFIED_CONTACT.officeAddress && (
                  <div className="flex items-start gap-3">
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
                  <div className="flex items-start gap-3 border-t border-cream/12 pt-4">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <ul className="flex flex-wrap gap-x-4 gap-y-1">
                      {VERIFIED_CONTACT.contactNumbers.map((num) => (
                        <li key={num}>
                          <a
                            href={`tel:${num}`}
                            className="inline-flex min-h-[36px] items-center font-semibold tabular-nums text-cream underline decoration-gold/60 underline-offset-4 transition-colors duration-150 hover:text-gold"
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
        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-cream/15 pt-6 text-[13px] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Reefill. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {VERIFIED_LEGAL_LINKS.map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="underline underline-offset-4 hover:text-gold"
              >
                {legal.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="font-medium text-cream/85 underline decoration-gold/50 underline-offset-4 hover:text-gold"
            >
              Reach our team
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
