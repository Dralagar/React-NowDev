import type { Metadata } from "next";
import { Plus, ArrowUpRight } from "lucide-react";
import Container from "../components/Container/page";
import Button from "../components/Button/Button";
import { faqs, cta } from "../lib/content";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about timelines, ownership, training, platforms, and payment.",
};

export default function FaqPage() {
  return (
    <main>
      <section className="section-border py-24 md:py-32">
        <Container className="max-w-[880px]">
          <div className="eyebrow">FAQs</div>
          <h1 className="font-heading text-[clamp(42px,6vw,72px)] font-medium leading-[1.06] tracking-[-0.045em] text-ink">
            Common <span className="text-green">questions.</span>
          </h1>
          <p className="mt-5 max-w-[540px] text-[17px] leading-[1.7] text-muted">
            Answers on timelines, ownership, training, platforms, and how we
            work together.
          </p>
        </Container>
      </section>

      <section className="section-border section-y">
        <Container className="max-w-[880px]">
          <div className="border-t border-border">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group border-b border-border py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <span className="flex items-baseline gap-5">
                    <span className="text-[13px] font-semibold text-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-[22px] font-medium tracking-[-0.025em] text-ink transition-colors group-hover:text-green-dark">
                      {faq.question}
                    </span>
                  </span>
                  <Plus
                    className="h-5 w-5 shrink-0 text-green transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-4 pl-10 text-[16px] leading-[1.75] text-muted">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y">
        <Container className="max-w-[880px]">
          <h2 className="font-heading text-[clamp(30px,4vw,46px)] font-medium leading-[1.1] tracking-[-0.04em] text-ink">
            {cta.title}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-muted">
            {cta.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={cta.primary.href}>
              <span>{cta.primary.label}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href={cta.secondary.href} variant="ghost">
              <span>{cta.secondary.label}</span>
              <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
