import { MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ContactEnquiryChannels } from "@/components/sections/contact/ContactEnquiryChannels";
import { VERIFIED_CONTACT, VERIFIED_SOCIAL_LINKS } from "@/lib/content";

export function ContactDirectory() {
  return (
    <section className="bg-white py-14 md:py-20">
      <Container>
        {/* Verified headquarters and phone numbers */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          <article className="flex h-full flex-col justify-between border-t-[3px] border-t-gold bg-cream-soft p-5 min-[375px]:p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                  Headquarters
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                  Address
                </h2>
                <address className="mt-3.5 space-y-1 text-base not-italic leading-[1.68] text-warm-brown">
                  {VERIFIED_CONTACT.officeAddress.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            </div>
            <div className="mt-6 border-t border-hairline pt-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                Service Region
              </p>
              <p className="mt-1 text-[15px] font-semibold text-deep-brown">
                {VERIFIED_CONTACT.serviceRegion}
              </p>
            </div>
          </article>

          <article
            id="phone-lines"
            className="flex h-full scroll-mt-8 flex-col justify-between rounded-[6px] border border-deep-brown/12 border-t-[3px] border-t-gold bg-cream p-5 min-[375px]:p-6 sm:p-8"
          >
            <div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-warm-brown">
                    Speak with our team
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-deep-brown">
                    Contact Numbers
                  </h2>
                </div>
              </div>
              <ul className="mt-4 divide-y divide-hairline sm:pl-15">
                {VERIFIED_CONTACT.contactNumbers.map((num, idx) => (
                  <li key={num}>
                    <a
                      href={`tel:${num.replace(/\s+/g, "")}`}
                      className="flex min-h-[48px] items-center justify-between gap-3 py-2 text-[16.5px] font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown min-[375px]:text-lg"
                    >
                      <span className="whitespace-nowrap">{num}</span>
                      <span className="shrink-0 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.05em] text-warm-brown no-underline">
                        Line 0{idx + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 space-y-1.5 border-t border-hairline pt-4 text-[14px] leading-[1.55] text-warm-brown">
              <p>
                Direct lines for customer assistance, local kitchens, delivery
                partners, and business enquiries.
              </p>
              <p className="text-[13px] text-deep-brown">
                <strong className="font-semibold">
                  Support email &amp; desk hours:
                </strong>{" "}
                Pending client confirmation — please call our Visakhapatnam
                office lines above.
              </p>
            </div>
          </article>
        </div>

        {/* Client-side highlighted enquiry channels */}
        <ContactEnquiryChannels />

        {VERIFIED_SOCIAL_LINKS.length > 0 && (
          <div className="mt-12 border-t border-hairline pt-10">
            <h3 className="font-editorial text-xl font-semibold text-deep-brown">
              Official channels
            </h3>
            <ul className="mt-3 flex flex-wrap gap-4">
              {VERIFIED_SOCIAL_LINKS.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
