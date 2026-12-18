import { ChevronDown } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONFIRMED_SERVICE_FAQS } from "@/lib/content";

export function ServicesFaq() {
  return (
    <section className="border-t border-hairline bg-cream py-14 md:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Questions"
              heading="Frequently asked questions."
              description="Clear information about how Reefill's delivery and collection services work alongside the mobile app."
            />
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-3">
              {CONFIRMED_SERVICE_FAQS.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-[4px] border border-deep-brown/12 bg-white px-5 py-4 transition-colors duration-150 open:border-gold"
                >
                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-left font-editorial text-[20px] font-semibold leading-snug text-deep-brown transition-colors duration-150 hover:text-warm-brown [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="mb-1 block font-sans text-[12px] font-semibold uppercase tracking-[0.08em] text-warm-brown">
                        {item.category}
                      </span>
                      {item.question}
                    </span>
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-warm-brown transition-transform duration-150 group-open:rotate-180 motion-reduce:transform-none"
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
