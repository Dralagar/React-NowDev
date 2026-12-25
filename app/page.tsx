import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import Container from "./components/Container/page";
import SectionHeading from "./components/SectionHeading/SectionHeading";
import Button from "./components/Button/Button";
import Icon from "./components/Icon/Icon";
import Reveal from "./components/Reveal/Reveal";

import {
  site,
  services,
  caseStudies,
  audiences,
  whyUs,
} from "./lib/content";

export default function Home() {
  const featuredCaseStudies = caseStudies.slice(0, 3);

  const accentPhrase = "East Africa";
  const accentIndex = site.tagline.lastIndexOf(accentPhrase);
  const taglineLead =
    accentIndex === -1 ? site.tagline : site.tagline.slice(0, accentIndex);
  const taglineAccent =
    accentIndex === -1 ? "" : site.tagline.slice(accentIndex);

  return (
    <main>
      {/* =========================================================
          SECTION 1: HERO
      ========================================================= */}
      <section className="section-border relative flex items-center py-14 md:py-20">
        <Container>
          <div className="w-full max-w-[1200px]">
            <div className="eyebrow mb-4">
              {site.location} · Serving {site.regions.join(", ")}
            </div>

            <h1 className="font-heading text-[clamp(36px,4.8vw,66px)] font-medium leading-[1.06] tracking-[-0.04em] text-ink">
              {taglineLead}
              {taglineAccent && (
                <span className="text-green">{taglineAccent}</span>
              )}
              <span className="text-green">.</span>
            </h1>

            <p className="mt-5 max-w-[700px] text-[17px] leading-[1.65] text-muted">
              We design and build websites, optimise them for search and
              AI-powered discovery, and train your team to manage it all — so
              your digital presence works as hard as you do.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button href="/contact">
                <span>Start a project</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>

              <Button href="/portfolio" variant="ghost">
                <span>See our work</span>
                <ArrowUpRight
                  className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-border pt-6 text-[14px] text-muted">
              <span>Trusted by 50+ organisations</span>
              <span className="h-4 w-px bg-border" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <Star
                  className="h-4 w-4 fill-green text-green"
                  aria-hidden="true"
                />
                <span className="font-semibold text-ink">4.9/5</span> rating
              </span>
              <span className="h-4 w-px bg-border" aria-hidden="true" />
              <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
                {caseStudies.map((caseStudy) => (
                  <Link
                    key={caseStudy.slug}
                    href={caseStudy.href}
                    className="font-semibold text-eyebrow transition-colors hover:text-green-dark"
                  >
                    {caseStudy.client}
                  </Link>
                ))}
              </span>
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 2: SERVICES
      ========================================================= */}
      <section className="section-border section-y" id="services">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Our capabilities"
            title="Good ideas deserve better digital experiences."
            description="From a lean single-page site to a full multi-organisation rollout, our services work together — or stand alone."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={(index % 3) * 0.06}>
                <Link
                  href={service.href}
                  className="card-glass group flex h-full min-h-[280px] flex-col p-8"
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

                  <h3 className="font-heading text-[26px] font-medium leading-[1.15] tracking-[-0.035em] text-ink">
                    {service.title}
                  </h3>

                  <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-muted">
                    {service.summary}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-bold text-ink transition-colors group-hover:text-green-dark">
                    Explore service
                    <ArrowUpRight
                      className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Button href="/services" variant="ghost">
              <span>View all services</span>
              <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 3: WHO WE SERVE
      ========================================================= */}
      <section className="section-border section-y">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Who we serve"
            title="Built for organisations doing real work."
            description="Whether you're a growing business, a refugee-led organisation, or a development partner, we build for how your team actually operates."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience, index) => (
              <Reveal key={audience.slug} delay={(index % 4) * 0.06}>
                <article className="card-glass flex h-full flex-col p-7">
                  <div className="mb-10 flex items-center justify-between gap-3">
                    <span className="card-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      name={audience.icon}
                      className="h-5 w-5 text-green"
                    />
                  </div>
                  <h3 className="font-heading text-[22px] font-medium leading-[1.2] tracking-[-0.03em] text-ink">
                    {audience.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.7] text-muted">
                    {audience.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 4: SELECTED WORK
      ========================================================= */}
      <section className="section-border section-y">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Selected engagements"
            title="Real organisations, real outcomes."
            description="A sample of the work we've delivered across East Africa's business, refugee-led, and community ecosystem."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featuredCaseStudies.map((caseStudy, index) => (
              <Reveal key={caseStudy.slug} delay={(index % 2) * 0.08}>
                <Link
                  href={`/portfolio/${caseStudy.slug}`}
                  className="card-glass group flex h-full min-h-[280px] flex-col p-8"
                >
                  <div className="mb-12 flex items-center justify-between gap-4">
                    <span className="card-index">
                      {String(index + 1).padStart(2, "0")} /{" "}
                      {caseStudy.category}
                    </span>
                    <span className="text-[13px] font-semibold text-index">
                      {caseStudy.year}
                    </span>
                  </div>

                  <h3 className="font-heading text-[28px] font-medium leading-[1.15] tracking-[-0.035em] text-ink">
                    {caseStudy.client}
                  </h3>

                  <p className="mt-3 flex-1 text-[15px] leading-[1.7] text-muted">
                    {caseStudy.summary}
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-border pt-5">
                    <span className="text-[13px] font-semibold text-eyebrow">
                      {caseStudy.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-ink transition-colors group-hover:text-green-dark">
                      Read case study
                      <ArrowUpRight
                        className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Button href="/portfolio" variant="ghost">
              <span>View full portfolio</span>
              <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 5: APPROACH (matching reference .approach-inner)
      ========================================================= */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-24">
            <Reveal className="max-w-[500px]">
              <div className="eyebrow">Our approach</div>
              <h2 className="font-heading text-[clamp(40px,5vw,65px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
                Every detail has a reason.
              </h2>
              <p className="mt-6 text-[17px] leading-[1.7] text-muted">
                Great digital work is not just about how something looks. We
                measure success by whether your team can run your own digital
                presence long after we hand it over.
              </p>
            </Reveal>

            <div className="border-t border-border">
              {whyUs.map((reason, index) => (
                <Link
                  key={reason.slug}
                  href="/about"
                  className="approach-row group"
                >
                  <div className="flex items-start gap-5 pr-4">
                    <span className="mt-1 text-[13px] font-semibold text-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-heading text-[22px] font-medium tracking-[-0.025em] text-ink">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-[15px] leading-[1.6] text-muted">
                        {reason.body}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-green transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* =========================================================
          SECTION 6: FINAL CTA
      ========================================================= */}
      <section className="section-y">
        <Container>
          <Reveal className="max-w-[760px]">
            <div className="eyebrow">Start a conversation</div>
            <h2 className="font-heading text-[clamp(38px,5vw,64px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
              Let&apos;s build a digital presence that works as hard as your{" "}
              <span className="text-green">mission.</span>
            </h2>
            <p className="mt-6 max-w-[540px] text-[17px] leading-[1.7] text-muted">
              Tell us about your organisation and we&apos;ll put together a
              clear scope and quote.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/contact">
                <span>Get in touch</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button href="/pricing" variant="ghost">
                <span>See pricing</span>
                <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}