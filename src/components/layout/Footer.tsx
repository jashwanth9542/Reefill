import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ReefillLogo } from "@/components/ui/ReefillLogo";
import {
  VERIFIED_CONTACT,
  VERIFIED_LEGAL_LINKS,
  VERIFIED_SOCIAL_LINKS,
} from "@/lib/content";
import {
  FOOTER_CUSTOMER_LINKS,
  FOOTER_PARTNER_LINKS,
  FOOTER_SERVICE_LINKS,
} from "@/lib/navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-gold/35 bg-deep-brown-ink text-cream">
      <Container className="py-5 min-[375px]:py-6 lg:py-10">
        {/* Band 1: Brand signature & single-line balanced CTAs */}
        <div className="flex flex-col justify-between gap-4 border-b border-cream/12 pb-4 lg:flex-row lg:items-end lg:pb-7">
          <div className="max-w-[54ch]">
            <ReefillLogo tone="light" />
            <p className="mt-2.5 font-editorial text-xl font-medium leading-[1.3] text-cream sm:text-[26px]">
              Local kitchens, everyday convenience, and{" "}
              <em className="font-normal italic text-gold-on-dark">
                human connection.
              </em>
            </p>
            {VERIFIED_CONTACT.companyName && (
              <p className="mt-2 text-[13.5px] leading-[1.5] tracking-[0.01em] text-cream/85 sm:text-[15px]">
                Operated by {VERIFIED_CONTACT.companyName} &middot;{" "}
                {VERIFIED_CONTACT.serviceRegion}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-2 min-[520px]:flex min-[520px]:flex-wrap min-[520px]:items-center sm:gap-3">
            <Link
              href="/explore"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-cream/30 px-4 py-2.5 text-[14.5px] font-semibold text-cream hover:border-gold hover:text-gold-on-dark sm:px-5 sm:text-[15px]"
            >
              <span>Explore Food</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
            <Link
              href="/partners"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-gold bg-gold px-4 py-2.5 text-[14.5px] font-semibold text-deep-brown-ink hover:border-gold-hover hover:bg-gold-hover sm:px-5 sm:text-[15px]"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Band 2: Compact columns on phones, wide Contact & Office panel on laptop */}
        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5 lg:mt-8 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-1 lg:col-span-2">
            <div className="mb-2 h-[2px] w-7 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark sm:text-[12.5px]">
              Explore
            </h2>
            <ul className="mt-1">
              {FOOTER_CUSTOMER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="-mx-1.5 inline-flex min-h-[44px] min-w-[52px] items-center px-1.5 text-[14.5px] leading-snug text-cream/90 underline-offset-4 hover:text-gold-on-dark hover:underline sm:text-[15px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3">
            <div className="mb-2 h-[2px] w-7 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark sm:text-[12.5px]">
              Services
            </h2>
            <ul className="mt-1">
              {FOOTER_SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="-mx-1.5 inline-flex min-h-[44px] min-w-[52px] items-center px-1.5 text-[14.5px] leading-snug text-cream/90 underline-offset-4 hover:text-gold-on-dark hover:underline sm:text-[15px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 border-t border-cream/12 pt-4 lg:col-span-2 lg:border-t-0 lg:pt-0">
            <div className="mb-2 h-[2px] w-7 bg-gold/75" aria-hidden="true" />
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark sm:text-[12.5px]">
              Partnerships
            </h2>
            <ul className="mt-1 grid grid-cols-1 gap-x-4 min-[360px]:grid-cols-2 lg:grid-cols-1">
              {FOOTER_PARTNER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="-mx-1.5 inline-flex min-h-[44px] min-w-[52px] items-center px-1.5 text-[14.5px] leading-snug text-cream/90 underline-offset-4 hover:text-gold-on-dark hover:underline sm:text-[15px]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 border-t border-cream/12 pt-5 min-[600px]:border-t-0 min-[600px]:pt-0 lg:col-span-5">
            <div className="min-[600px]:rounded-[6px] min-[600px]:bg-deep-brown/50 min-[600px]:p-6">
              <div
                className="mb-2.5 h-[2px] w-9 bg-gold/80"
                aria-hidden="true"
              />
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.07em] text-gold-on-dark sm:text-[12.5px]">
                Contact &amp; Office
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-5 min-[600px]:grid-cols-[1.15fr_1fr] min-[600px]:gap-6">
                {VERIFIED_CONTACT.officeAddress && (
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-cream/75">
                        Address
                      </p>
                      <address className="mt-1.5 space-y-0.5 text-[14.5px] not-italic leading-[1.58] text-cream/90">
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
                  <div className="flex items-start gap-2.5 border-t border-cream/12 pt-4 min-[600px]:border-t-0 min-[600px]:pt-0">
                    <Phone
                      className="mt-1 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold uppercase tracking-[0.07em] text-cream/75">
                        Phone
                      </p>
                      <ul className="mt-1">
                        {VERIFIED_CONTACT.contactNumbers.map((num) => (
                          <li key={num}>
                            <a
                              href={`tel:${num.replace(/\s+/g, "")}`}
                              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-[15px] font-semibold tabular-nums text-cream underline decoration-gold/55 underline-offset-4 hover:text-gold-on-dark"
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

              {VERIFIED_SOCIAL_LINKS.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-cream/12 pt-4">
                  {VERIFIED_SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[15px] text-cream/90 underline underline-offset-4 hover:text-gold-on-dark"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Band 3: Copyright bar & back-to-top anchor */}
        <div className="mt-5 flex flex-col gap-3 border-t border-cream/12 pt-4 text-[14px] text-cream/80 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <p>&copy; {currentYear} Reefill. All rights reserved.</p>
            <p className="text-[13.5px] text-cream/70">
              Informational brand site &amp; frontend food discovery showcase.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {VERIFIED_LEGAL_LINKS.length > 0 ? (
              VERIFIED_LEGAL_LINKS.map((legal) => (
                <Link
                  key={legal.href}
                  href={legal.href}
                  className="inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-gold-on-dark"
                >
                  {legal.label}
                </Link>
              ))
            ) : (
              <span className="text-[12.5px] text-cream/75">
                Legal notices (Privacy &amp; Terms) pending client approval
              </span>
            )}
            <a
              href="#main-content"
              className="inline-flex min-h-[44px] items-center text-[13.5px] font-semibold text-gold-on-dark underline decoration-gold/55 underline-offset-4 hover:text-cream"
            >
              Back to top &uarr;
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
