import Link from "next/link";
import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ReefillLogo } from "@/components/ui/ReefillLogo";
import {
  VERIFIED_APP_LINKS,
  VERIFIED_CONTACT,
  VERIFIED_LEGAL_LINKS,
  VERIFIED_SOCIAL_LINKS,
} from "@/lib/content";
import { FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS } from "@/lib/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gold/35 bg-deep-brown-ink text-cream">
      <Container className="py-14 min-[375px]:py-16 lg:py-20">
        {/* Band 1: Brand signature & quick pathways */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[54ch]">
            <ReefillLogo tone="light" />
            <p className="mt-5 font-editorial text-2xl font-medium leading-[1.38] text-cream sm:text-[28px]">
              Local kitchens, everyday convenience, and{" "}
              <em className="font-normal italic text-gold">
                human connection.
              </em>
            </p>
            {VERIFIED_CONTACT.companyName && (
              <p className="mt-3.5 text-[15px] leading-[1.6] tracking-[0.01em] text-cream/85">
                Operated by {VERIFIED_CONTACT.companyName} &middot;{" "}
                {VERIFIED_CONTACT.serviceRegion}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5 min-[440px]:flex min-[440px]:flex-wrap min-[440px]:items-center">
            <Link
              href="/services"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[4px] border border-cream/30 px-5 py-2.5 text-[15.5px] font-semibold text-cream hover:border-gold hover:text-gold"
            >
              <span>Our Services</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[4px] border border-gold bg-gold px-5 py-2.5 text-[15.5px] font-semibold text-deep-brown-ink hover:border-gold-hover hover:bg-gold-hover"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Band 2: Open separated vertical sections on mobile, inset panel & multi-column on tablet/laptop */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-cream/12 pt-10 min-[600px]:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-10 lg:border-t-0 lg:pt-0">
          <div className="lg:col-span-3">
            <div className="mb-3 h-[2px] w-8 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.07em] text-gold">
              Company
            </h2>
            <ul className="mt-3.5 space-y-1">
              {FOOTER_COMPANY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-base leading-normal text-cream/90 underline-offset-4 hover:text-gold hover:underline sm:text-[15.5px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-cream/12 pt-8 min-[600px]:border-t-0 min-[600px]:pt-0 lg:col-span-3">
            <div className="mb-3 h-[2px] w-8 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.07em] text-gold">
              Services
            </h2>
            <ul className="mt-3.5 space-y-1">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] items-center text-base leading-normal text-cream/90 underline-offset-4 hover:text-gold hover:underline sm:text-[15.5px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-cream/12 pt-8 min-[600px]:col-span-2 min-[600px]:border-t-0 min-[600px]:pt-0 lg:col-span-6">
            <div className="min-[600px]:rounded-[6px] min-[600px]:bg-deep-brown/50 min-[600px]:p-7">
              <div
                className="mb-3 h-[2px] w-10 bg-gold/80"
                aria-hidden="true"
              />
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.07em] text-gold">
                Contact &amp; Office
              </h2>

              <div className="mt-6 grid grid-cols-1 gap-8 min-[600px]:mt-5 min-[600px]:grid-cols-[1.45fr_0.9fr]">
                {VERIFIED_CONTACT.officeAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-cream/75">
                        Address
                      </p>
                      <address className="mt-2.5 space-y-1 text-base not-italic leading-[1.68] text-cream/90 sm:text-[15px]">
                        {VERIFIED_CONTACT.officeAddress.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                  </div>
                )}

                {VERIFIED_CONTACT.contactNumbers.length > 0 && (
                  <div className="flex items-start gap-3 border-t border-cream/12 pt-6 min-[600px]:border-t-0 min-[600px]:pt-0">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-cream/75">
                        Phone
                      </p>
                      <ul className="mt-2 space-y-1">
                        {VERIFIED_CONTACT.contactNumbers.map((num) => (
                          <li key={num}>
                            <a
                              href={`tel:${num.replace(/\s+/g, "")}`}
                              className="inline-flex min-h-[44px] items-center text-base font-semibold tabular-nums text-cream underline decoration-gold/55 underline-offset-4 hover:text-gold"
                            >
                              {num}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-cream/12 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                  <a
                    href={`mailto:${VERIFIED_CONTACT.generalEmail}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-base text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold sm:text-[15px]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span className="break-all">
                      {VERIFIED_CONTACT.generalEmail}
                    </span>
                  </a>
                  <a
                    href={VERIFIED_CONTACT.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-base text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold sm:text-[15px]"
                  >
                    <Globe
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{VERIFIED_CONTACT.websiteLabel}</span>
                  </a>
                </div>
                <p className="text-[14.5px] leading-[1.6] text-cream/80 sm:text-[13.5px]">
                  Available on: {VERIFIED_APP_LINKS.platformsLabel}
                </p>
                {VERIFIED_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[15px] text-cream/90 underline underline-offset-4 hover:text-gold"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Band 3: Copyright bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-cream/12 pt-7 text-[14.5px] text-cream/80 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Reefill. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {VERIFIED_LEGAL_LINKS.map((legal) => (
              <Link
                key={legal.href}
                href={legal.href}
                className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold"
              >
                {legal.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center font-medium text-cream/95 underline decoration-gold/50 underline-offset-4 hover:text-gold"
            >
              Contact our team
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
