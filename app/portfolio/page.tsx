import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container/page";
import Button from "../components/Button/Button";
import Reveal from "../components/Reveal/Reveal";
import { caseStudies, cta } from "../lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "A selection of website and digital strategy engagements for NGOs, refugee-led organisations, and community-based organisations across East Africa.",
};

export default function PortfolioPage() {
  return (
    <main>
      {/* INTRO */}
      <section className="section-border py-24 md:py-32">
        <Container>
          <div className="max-w-[780px]">
            <div className="eyebrow">Our work</div>
            <h1 className="font-heading text-[clamp(42px,6.2vw,76px)] font-medium leading-[1.05] tracking-[-0.045em] text-ink">
              Real organisations, real{" "}
              <span className="text-green">outcomes.</span>
            </h1>
            <p className="mt-6 max-w-[580px] text-[17px] leading-[1.7] text-muted">
              A selection of the work we&apos;ve delivered across Kenya and
              Uganda&apos;s business, refugee-led, and community-organisation
              ecosystem.
            </p>
          </div>
        </Container>
      </section>

      {/* CASE STUDIES */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {caseStudies.map((caseStudy, index) => (
              <Reveal key={caseStudy.slug} delay={(index % 2) * 0.08}>
                <Link
                  href={caseStudy.href}
                  className="card-glass group flex h-full min-h-[340px] flex-col p-8 md:p-10"
                >
                  <div className="mb-12 flex items-center justify-between gap-4">
                    <span className="card-index">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {caseStudy.category}
                    </span>
                    <span className="text-[13px] font-semibold text-index">
                      {caseStudy.status} · {caseStudy.year}
                    </span>
                  </div>

                  <h2 className="font-heading text-[30px] font-medium leading-[1.15] tracking-[-0.035em] text-ink">
                    {caseStudy.client}
                  </h2>

                  <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-muted">
                    {caseStudy.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {caseStudy.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-border bg-white/80 px-3.5 py-1 text-[12px] font-semibold text-eyebrow"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  <span className="mt-7 inline-flex items-center gap-1.5 border-t border-border pt-5 text-[14px] font-bold text-ink transition-colors group-hover:text-green-dark">
                    Read case study
                    <ArrowUpRight
                      className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-y">
        <Container>
          <div className="max-w-[700px]">
            <div className="eyebrow">Work with us</div>
            <h2 className="font-heading text-[clamp(34px,4.5vw,54px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
              Want to see your organisation here next?
            </h2>
            <p className="mt-5 text-[17px] leading-[1.7] text-muted">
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
          </div>
        </Container>
      </section>
    </main>
  );
}
