import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Container from "../../components/Container/page";
import Button from "../../components/Button/Button";
import { caseStudies, cta } from "../../lib/content";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

function getCaseStudy(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    return { title: "Case study not found" };
  }

  return {
    title: caseStudy.client,
    description: caseStudy.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);

  if (!caseStudy) {
    notFound();
  }

  const otherCaseStudies = caseStudies.filter((item) => item.slug !== slug);

  return (
    <main>
      {/* HEADER */}
      <section className="section-border py-20 md:py-28">
        <Container>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-eyebrow transition-colors hover:text-green-dark"
          >
            <ArrowLeft className="h-4 w-4 text-green" aria-hidden="true" />
            All portfolio
          </Link>

          <div className="eyebrow mt-8">
            {caseStudy.category} · {caseStudy.status} · {caseStudy.year}
          </div>

          <h1 className="max-w-[780px] font-heading text-[clamp(40px,5.8vw,72px)] font-medium leading-[1.06] tracking-[-0.045em] text-ink">
            {caseStudy.client}
          </h1>

          <p className="mt-6 max-w-[620px] text-[17px] leading-[1.7] text-muted">
            {caseStudy.summary}
          </p>
        </Container>
      </section>

      {/* DETAIL */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <div className="eyebrow">Engagement</div>
              <h2 className="font-heading text-[clamp(28px,3.8vw,42px)] font-medium tracking-[-0.04em] text-ink">
                About this project
              </h2>
              <p className="mt-5 max-w-[620px] text-[17px] leading-[1.75] text-muted">
                {caseStudy.summary}
              </p>
            </div>

            <div className="card-glass p-8">
              <div className="eyebrow">Services delivered</div>
              <ul className="flex flex-col border-t border-border">
                {caseStudy.services.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3.5 border-b border-border py-3.5 text-[15px] text-ink"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-green"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* OTHER CASE STUDIES */}
      {otherCaseStudies.length > 0 && (
        <section className="section-border section-y">
          <Container>
            <div className="eyebrow">Keep exploring</div>
            <h2 className="mb-10 font-heading text-[clamp(30px,4vw,44px)] font-medium tracking-[-0.04em] text-ink">
              More engagements
            </h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {otherCaseStudies.map((item, idx) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="card-glass group flex flex-col p-8"
                >
                  <span className="card-index mb-8">
                    {String(idx + 1).padStart(2, "0")} / {item.category}
                  </span>
                  <h3 className="font-heading text-[26px] font-medium tracking-[-0.03em] text-ink">
                    {item.client}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">
                    {item.summary}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-ink group-hover:text-green-dark">
                    Read case study
                    <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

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
