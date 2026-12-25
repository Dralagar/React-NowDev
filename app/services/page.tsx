import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container/page";
import SectionHeading from "../components/SectionHeading/SectionHeading";
import Button from "../components/Button/Button";
import Icon from "../components/Icon/Icon";
import Reveal from "../components/Reveal/Reveal";
import { services, audiences, cta } from "../lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, SEO & GEO, branding, digital strategy, training, and custom digital products — for organisations across East Africa.",
};

export default function ServicesPage() {
  return (
    <main>
      {/* INTRO */}
      <section className="section-border py-24 md:py-32">
        <Container>
          <div className="max-w-[780px]">
            <div className="eyebrow">What we do</div>
            <h1 className="font-heading text-[clamp(42px,6.2vw,76px)] font-medium leading-[1.05] tracking-[-0.045em] text-ink">
              An integrated digital{" "}
              <span className="text-green">toolkit.</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-[17px] leading-[1.7] text-muted">
              From a lean single-page site to a full multi-organisation
              rollout, our services work together — or stand alone.
            </p>
          </div>
        </Container>
      </section>

      {/* SERVICES GRID */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.06}>
                <Link
                  href={service.href}
                  className="card-glass group flex h-full min-h-[290px] flex-col p-8"
                >
                  <div className="mb-14 flex items-center justify-between gap-4">
                    <span className="card-index">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {service.slug.replace(/-/g, " ")}
                    </span>
                    <Icon
                      name={service.icon}
                      className="h-5 w-5 shrink-0 text-eyebrow transition-colors duration-300 group-hover:text-green"
                    />
                  </div>

                  <h2 className="font-heading text-[26px] font-medium leading-[1.15] tracking-[-0.035em] text-ink">
                    {service.title}
                  </h2>

                  <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-muted">
                    {service.summary}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-bold text-ink transition-colors group-hover:text-green-dark">
                    Learn more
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

      {/* WHO WE SERVE */}
      <section className="section-border section-y">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Who we serve"
            title="Built for organisations doing real work."
            description="Whether you're a growing business, a refugee-led organisation, or a development partner running a multi-organisation programme."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience, index) => (
              <Reveal key={audience.slug} delay={(index % 4) * 0.06}>
                <article className="card-glass flex h-full flex-col p-7">
                  <div className="mb-8 flex items-center justify-between">
                    <span className="card-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      name={audience.icon}
                      className="h-5 w-5 text-green"
                    />
                  </div>
                  <h3 className="font-heading text-[21px] font-medium tracking-[-0.03em] text-ink">
                    {audience.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-muted">
                    {audience.shortDescription}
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
            <div className="eyebrow">Next step</div>
            <h2 className="font-heading text-[clamp(34px,4.5vw,54px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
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
