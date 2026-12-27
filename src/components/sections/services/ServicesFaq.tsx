import { ChevronDown, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONFIRMED_SERVICE_FAQS, VERIFIED_CONTACT } from "@/lib/content";

export function ServicesFaq() {
  return (
    <section
      id="faq"
      className="scroll-mt-8 border-t border-hairline bg-white py-10 md:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between gap-7 lg:sticky lg:top-24 lg:col-span-5">
            <SectionHeading
              eyebrow="Questions & app guide"
              heading="Frequently asked questions."
              description="Clear answers on how Reefill's food delivery and food collection services work alongside the existing mobile application."
            />

            <div className="rounded-[6px] border border-deep-brown/12 bg-cream p-6 sm:p-7">
              <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                Need direct assistance?
              </p>
              <h3 className="mt-1.5 font-editorial text-xl font-semibold text-deep-brown">
                Speak with our support team
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-warm-brown">
                Reach out to us for customer assistance, service questions, or
                partnership enquiries.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-4">
                <ActionLink
                  href="/contact"
                  variant="brown"
                  className="w-full min-[460px]:w-auto"
                >
                  Contact Us
                </ActionLink>
                {VERIFIED_CONTACT.contactNumbers[0] && (
                  <a
                    href={`tel:${VERIFIED_CONTACT.contactNumbers[0].replace(/\s+/g, "")}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-[14.5px] font-semibold tabular-nums text-deep-brown underline decoration-gold underline-offset-4 hover:text-warm-brown"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{VERIFIED_CONTACT.contactNumbers[0]}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-3.5">
              {CONFIRMED_SERVICE_FAQS.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-[6px] border border-deep-brown/12 border-l-[3px] border-l-transparent bg-cream-soft px-5 py-4 hover:border-gold/60 open:border-gold open:border-l-gold open:bg-cream sm:px-6"
                >
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left font-editorial text-[18px] font-semibold leading-snug text-deep-brown hover:text-warm-brown min-[375px]:text-[19px] sm:text-[20px] [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="mb-1 block font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                        {item.category}
                      </span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-warm-brown group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-[60ch] border-t border-hairline pt-3 text-base leading-[1.6] text-warm-brown">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
