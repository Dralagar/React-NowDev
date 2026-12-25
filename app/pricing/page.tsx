import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Container from "../components/Container/page";
import SectionHeading from "../components/SectionHeading/SectionHeading";
import Button from "../components/Button/Button";
import Reveal from "../components/Reveal/Reveal";
import { pricing, addOns, cta } from "../lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent packages for website design, development, SEO, and training — plus custom quotes for multi-organisation platforms.",
};

export default function PricingPage() {
  return (
    <main>
      {/* INTRO */}
      <section className="section-border py-24 md:py-32">
        <Container>
          <div className="max-w-[780px]">
            <div className="eyebrow">Pricing</div>
            <h1 className="font-heading text-[clamp(42px,6.2vw,76px)] font-medium leading-[1.05] tracking-[-0.045em] text-ink">
              Clear packages, no{" "}
              <span className="text-green">surprises.</span>
            </h1>
            <p className="mt-6 max-w-[600px] text-[17px] leading-[1.7] text-muted">
              Every project starts with a discovery call so we can scope it
              properly. The packages below are a starting point — we&apos;ll
              always confirm a fixed quote before any work begins.
            </p>
          </div>
        </Container>
      </section>

      {/* PRICING TIERS */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pricing.map((tier, index) => (
              <Reveal key={tier.slug} delay={index * 0.08}>
                <article
                  className={`flex h-full flex-col rounded-[18px] p-8 transition-all duration-400 hover:-translate-y-2 ${
                    tier.highlighted
                      ? "border border-ink bg-ink text-white shadow-[0_24px_60px_rgba(20,33,28,0.14)]"
                      : "card-glass"
                  }`}
                >
                  <div className="mb-10 flex items-center justify-between gap-3">
                    <span
                      className={`text-[13px] font-semibold uppercase tracking-[0.06em] ${
                        tier.highlighted ? "text-white/60" : "text-index"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")} / {tier.cadence}
                    </span>
                    {tier.highlighted && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-green px-3 py-1 text-[11px] font-bold uppercase tracking-[0.07em] text-white">
                        Most popular
                      </span>
                    )}
                  </div>

                  <h2
                    className={`font-heading text-[24px] font-medium tracking-[-0.03em] ${
                      tier.highlighted ? "text-white" : "text-ink"
                    }`}
                  >
                    {tier.name}
                  </h2>

                  <p
                    className={`mt-3 font-heading text-[34px] font-medium tracking-[-0.04em] ${
                      tier.highlighted ? "text-white" : "text-ink"
                    }`}
                  >
                    {tier.price}
                  </p>

                  <p
                    className={`mt-4 text-[15px] leading-[1.65] ${
                      tier.highlighted ? "text-white/75" : "text-muted"
                    }`}
                  >
                    {tier.bestFor}
                  </p>

                  <ul
                    className={`mt-7 flex flex-1 flex-col border-t ${
                      tier.highlighted ? "border-white/15" : "border-border"
                    }`}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-center gap-3 border-b py-3.5 text-[14px] ${
                          tier.highlighted
                            ? "border-white/15 text-white/90"
                            : "border-border text-ink"
                        }`}
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-green"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button
                      href={tier.href}
                      variant={tier.highlighted ? "primary" : "ghost"}
                      className="w-full"
                    >
                      <span>Get a quote</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-center text-[14px] text-muted">
            Prices shown are starting estimates and may vary based on scope —{" "}
            <Link
              href="/contact"
              className="font-semibold text-green-dark hover:underline"
            >
              contact us
            </Link>{" "}
            for an exact quote.
          </p>
        </Container>
      </section>

      {/* ADD-ONS */}
      <section className="section-border section-y">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Add-ons"
            title="Keep your site running smoothly."
            description="Optional services you can add to any package, now or later."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {addOns.map((addOn, index) => (
              <Reveal key={addOn.title} delay={index * 0.06}>
                <article className="card-glass flex h-full flex-col p-8">
                  <span className="card-index mb-8">
                    {String(index + 1).padStart(2, "0")} / Optional
                  </span>
                  <h3 className="font-heading text-[22px] font-medium tracking-[-0.03em] text-ink">
                    {addOn.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">
                    {addOn.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-y">
        <Container>
          <div className="max-w-[700px]">
            <h2 className="font-heading text-[clamp(32px,4.5vw,52px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
              {cta.title}
            </h2>
            <p className="mt-5 text-[17px] leading-[1.7] text-muted">
              {cta.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={cta.primary.href}>
                <span>{cta.primary.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/services" variant="ghost">
                <span>See all services</span>
                <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
