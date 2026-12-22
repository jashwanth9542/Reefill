import { Compass, Globe, Mail, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/ActionLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { APPROVED_DLP_PROGRAM, VERIFIED_CONTACT } from "@/lib/content";

export function DlpView() {
  const expansionPhone = VERIFIED_CONTACT.contactNumbers[0] ?? "+91 9515080666";

  return (
    <>
      {/* Hero */}
      <section className="bg-cream py-12 md:py-16 lg:py-20">
        <Container>
          <div className="max-w-[66ch]">
            <SectionHeading
              as="h1"
              eyebrow={`Business Expansion · ${VERIFIED_CONTACT.companyName}`}
              heading={APPROVED_DLP_PROGRAM.heading}
              description={APPROVED_DLP_PROGRAM.intro}
            />
            <div className="mt-7 grid grid-cols-1 gap-3 min-[460px]:flex min-[460px]:flex-wrap min-[460px]:items-center min-[460px]:gap-3.5">
              <ActionLink
                href="#apply-dlp"
                variant="gold"
                className="w-full min-[460px]:w-auto"
              >
                Apply to Become a District Level Partner
              </ActionLink>
              <ActionLink
                href="#dlp-role"
                variant="outline"
                className="w-full min-[460px]:w-auto"
              >
                Your Role as a DLP
              </ActionLink>
              <ActionLink href="/partners" variant="link">
                Back to Partner With Us
              </ActionLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Why Become a DLP */}
      <section id="why-dlp" className="scroll-mt-8 bg-white py-14 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Opportunity"
            heading="Built for local markets ready for fair pricing."
            description="Introduce Reefill’s tested Visakhapatnam and Anakapalli operating model to hospitality businesses in your district."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:gap-8">
            {APPROVED_DLP_PROGRAM.highlights.map((item, idx) => (
              <article
                key={item.title}
                className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-gold bg-cream-soft p-6 sm:p-7"
              >
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                  0{idx + 1}
                </span>
                <h2 className="mt-2 font-editorial text-xl font-semibold text-deep-brown sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.65] text-warm-brown">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Your Role as a DLP */}
      <section
        id="dlp-role"
        className="scroll-mt-8 border-t border-hairline bg-cream-soft py-14 md:py-20"
      >
        <Container>
          <SectionHeading
            eyebrow="Leadership & Operations"
            heading="Your Role as a DLP"
            description={APPROVED_DLP_PROGRAM.roleIntro}
          />

          <ol className="mt-10 grid grid-cols-1 gap-6 min-[600px]:grid-cols-2 lg:grid-cols-4">
            {APPROVED_DLP_PROGRAM.roleSteps.map((step) => (
              <li
                key={step.index}
                className="rounded-[4px] border border-deep-brown/12 bg-white p-6"
              >
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-gold">
                  {step.index}
                </span>
                <h3 className="mt-2 font-editorial text-xl font-semibold leading-snug text-deep-brown">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-warm-brown">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* What Reefill Provides + Who We Are Looking For + Expansion Desk */}
      <section
        id="apply-dlp"
        className="scroll-mt-8 border-t border-hairline bg-white py-14 md:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Platform Support"
                heading="What Reefill Provides"
              />
              <dl className="mt-6 space-y-4">
                {APPROVED_DLP_PROGRAM.reefillProvides.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-[4px] border border-deep-brown/12 bg-cream-soft p-5 sm:p-6"
                  >
                    <dt className="font-editorial text-xl font-semibold text-deep-brown">
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-[1.6] text-warm-brown">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="rounded-[4px] border border-deep-brown/12 border-t-2 border-t-deep-brown bg-cream p-6 sm:p-7">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-deep-brown/15 bg-white text-warm-brown">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-editorial text-[24px] font-semibold text-deep-brown">
                  Who Should Apply?
                </h2>
                <ul className="mt-4 space-y-3.5 text-[15px] leading-[1.65] text-warm-brown">
                  {APPROVED_DLP_PROGRAM.whoWeLookFor.map((criteria) => (
                    <li key={criteria} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                        aria-hidden="true"
                      />
                      <span>{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[6px] border border-gold/40 bg-deep-brown p-6 text-cream sm:p-8">
                <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-gold">
                  Apply to Become a District Level Partner
                </p>
                <h2 className="mt-2 font-editorial text-2xl font-semibold text-cream">
                  Reefill Expansion Desk ({VERIFIED_CONTACT.companyName})
                </h2>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-cream/85">
                  {APPROVED_DLP_PROGRAM.expansionDeskCta}
                </p>

                <ul className="mt-5 space-y-1.5 text-[15px]">
                  <li>
                    <a
                      href={`mailto:${VERIFIED_CONTACT.expansionEmail}`}
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>Email: {VERIFIED_CONTACT.expansionEmail}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`tel:${expansionPhone.replace(/\s+/g, "")}`}
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold tabular-nums text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>Phone: {expansionPhone}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={VERIFIED_CONTACT.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-cream underline decoration-gold/70 underline-offset-4 hover:text-gold"
                    >
                      <Globe
                        className="h-4 w-4 shrink-0 text-gold"
                        aria-hidden="true"
                      />
                      <span>Website: {VERIFIED_CONTACT.websiteLabel}</span>
                    </a>
                  </li>
                </ul>

                <div className="mt-6">
                  <ActionLink href="/contact?type=district" variant="gold">
                    Open DLP Enquiry Channel
                  </ActionLink>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
