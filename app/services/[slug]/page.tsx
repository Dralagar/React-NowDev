import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Container from "../../components/Container/page";
import Button from "../../components/Button/Button";
import Icon from "../../components/Icon/Icon";
import { services, cta } from "../../lib/content";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return { title: "Service not found" };
  }

  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const otherServices = services.filter((item) => item.slug !== slug);

  return (
    <main>
      {/* HEADER */}
      <section className="section-border py-20 md:py-28">
        <Container>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-eyebrow transition-colors hover:text-green-dark"
          >
            <ArrowLeft className="h-4 w-4 text-green" aria-hidden="true" />
            All services
          </Link>

          <div className="mt-8 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-white/80 text-green backdrop-blur-sm">
              <Icon name={service.icon} className="h-6 w-6" />
            </span>
            <span className="card-index">
              {service.slug.replace(/-/g, " ")}
            </span>
          </div>

          <h1 className="mt-6 max-w-[780px] font-heading text-[clamp(40px,5.8vw,72px)] font-medium leading-[1.06] tracking-[-0.045em] text-ink">
            {service.title}
          </h1>

          <p className="mt-6 max-w-[600px] text-[17px] leading-[1.7] text-muted">
            {service.summary}
          </p>

          <div className="mt-9">
            <Button href="/contact">
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      {/* DETAIL */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.35fr_1fr]">
            <div>
              <div className="eyebrow">Overview</div>
              <p className="max-w-[640px] text-[18px] leading-[1.75] text-muted">
                {service.description}
              </p>
            </div>

            <div className="card-glass p-8">
              <div className="eyebrow">What&apos;s included</div>
              <ul className="flex flex-col border-t border-border">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3.5 border-b border-border py-3.5 text-[15px] text-ink"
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
            </div>
          </div>
        </Container>
      </section>

      {/* OTHER SERVICES */}
      <section className="section-border section-y">
        <Container>
          <div className="eyebrow">More capabilities</div>
          <h2 className="mb-10 font-heading text-[clamp(30px,4vw,44px)] font-medium tracking-[-0.04em] text-ink">
            Other services
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item, idx) => (
              <Link
                key={item.slug}
                href={item.href}
                className="card-glass group flex h-full flex-col p-7"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="card-index">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Icon
                    name={item.icon}
                    className="h-5 w-5 text-eyebrow transition-colors group-hover:text-green"
                  />
                </div>
                <h3 className="font-heading text-[22px] font-medium tracking-[-0.03em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-[1.65] text-muted">
                  {item.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-bold text-ink group-hover:text-green-dark">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
                </span>
              </Link>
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
