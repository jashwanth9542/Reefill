import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ReefillLogo } from "@/components/ui/ReefillLogo";
import {
  VERIFIED_CONTACT,
  VERIFIED_LEGAL_LINKS,
  VERIFIED_SOCIAL_LINKS,
} from "@/lib/content";
import { FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS } from "@/lib/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gold/35 bg-deep-brown-ink text-cream">
      <Container className="py-14 md:py-20">
        {/* Band 1: Brand signature & quick pathways */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-[54ch]">
            <ReefillLogo tone="light" />
            <p className="mt-5 font-editorial text-2xl font-medium leading-[1.35] text-cream sm:text-[28px]">
              Local kitchens, everyday convenience, and{" "}
              <em className="font-normal italic text-gold">
                human connection.
              </em>
            </p>
            {VERIFIED_CONTACT.companyName && (
              <p className="mt-3 text-[13.5px] tracking-[0.02em] text-cream/70">
                Operated by {VERIFIED_CONTACT.companyName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/services"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-cream/30 px-5 py-2.5 text-[14.5px] font-semibold text-cream transition-colors duration-150 hover:border-gold hover:text-gold"
            >
              <span>Our Services</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/partners"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-gold bg-gold px-5 py-2.5 text-[14.5px] font-semibold text-deep-brown-ink transition-colors duration-150 hover:border-gold-hover hover:bg-gold-hover"
            >
              <span>Partner With Us</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Band 2: Balanced 3-3-6 column directory */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:mt-16 lg:gap-10">
          <div className="md:col-span-3">
            <div className="mb-3 h-[2px] w-8 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-gold">
              Company
            </h2>
            <ul className="mt-4 space-y-1.5">
              {FOOTER_COMPANY_LINKS.map((item) => (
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

          <div className="md:col-span-3">
            <div className="mb-3 h-[2px] w-8 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-gold">
              Services
            </h2>
            <ul className="mt-4 space-y-1.5">
              {FOOTER_SERVICE_LINKS.map((item) => (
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

          <div className="md:col-span-6">
            <div className="rounded-[6px] bg-deep-brown/50 p-6 sm:p-7">
              <div
                className="mb-3 h-[2px] w-10 bg-gold/80"
                aria-hidden="true"
              />
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.1em] text-gold">
                Contact &amp; Office
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-[1.45fr_0.9fr] sm:gap-8">
                {VERIFIED_CONTACT.officeAddress && (
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-cream/65">
                        Address
                      </p>
                      <address className="mt-2 space-y-0.5 text-[14.5px] not-italic leading-[1.6] text-cream/90">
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
                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-cream/65">
                        Phone
                      </p>
                      <ul className="mt-2 space-y-1">
                        {VERIFIED_CONTACT.contactNumbers.map((num) => (
                          <li key={num}>
                            <a
                              href={`tel:${num}`}
                              className="inline-flex min-h-[34px] items-center text-[15px] font-semibold tabular-nums text-cream underline decoration-gold/55 underline-offset-4 transition-colors duration-150 hover:text-gold"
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

              {(VERIFIED_CONTACT.generalEmail ||
                VERIFIED_SOCIAL_LINKS.length > 0) && (
                <div className="mt-5 flex flex-wrap items-center gap-6 border-t border-cream/10 pt-4">
                  {VERIFIED_CONTACT.generalEmail && (
                    <a
                      href={`mailto:${VERIFIED_CONTACT.generalEmail}`}
                      className="text-[14.5px] text-cream underline decoration-gold/60 underline-offset-4 hover:text-gold"
                    >
                      {VERIFIED_CONTACT.generalEmail}
                    </a>
                  )}
                  {VERIFIED_SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[14px] text-cream/90 underline underline-offset-4 hover:text-gold"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Band 3: Copyright bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-cream/12 pt-7 text-[13.5px] text-cream/70 sm:flex-row sm:items-center sm:justify-between">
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
              Contact our team
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
