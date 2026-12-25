import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container/page";
import SectionHeading from "../components/SectionHeading/SectionHeading";
import Button from "../components/Button/Button";
import Reveal from "../components/Reveal/Reveal";
import { site, team, whyUs } from "../lib/content";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

export default function AboutPage() {
  return (
    <main>
      {/* INTRO */}
      <section className="section-border py-24 md:py-32">
        <Container>
          <div className="max-w-[820px]">
            <div className="eyebrow">About {site.name}</div>
            <h1 className="font-heading text-[clamp(42px,6.2vw,76px)] font-medium leading-[1.05] tracking-[-0.045em] text-ink">
              A small, focused team building for{" "}
              <span className="text-green">East Africa.</span>
            </h1>
            <p className="mt-6 max-w-[600px] text-[17px] leading-[1.7] text-muted">
              {site.description} We work directly with young people and
              community-based organisations across Kenya to strengthen
              communications, digital skills, and organisational visibility.
            </p>
          </div>
        </Container>
      </section>

      {/* TEAM */}
      <section className="section-border section-y">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Who we are"
            title="Meet the team."
            description="Two people, one focus: websites your organisation can actually run after we hand it over."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {team.map((member, index) => (
              <Reveal key={member.slug} delay={index * 0.08}>
                <article className="card-glass flex h-full flex-col p-8 md:p-10">
                  <div className="mb-10 flex items-center justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-green/30 bg-green/10 font-heading text-[18px] font-semibold text-green-dark">
                      {member.initials}
                    </div>
                    <span className="card-index">
                      {String(index + 1).padStart(2, "0")} / {member.role}
                    </span>
                  </div>

                  <h3 className="font-heading text-[28px] font-medium tracking-[-0.035em] text-ink">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-[13px] font-bold uppercase tracking-[0.08em] text-green-dark">
                    {member.role}
                  </p>

                  <p className="mt-4 text-[15px] leading-[1.75] text-muted">
                    {member.bio}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* VALUES / APPROACH */}
      <section className="section-border section-y">
        <Container>
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2 lg:gap-24">
            <Reveal className="max-w-[490px]">
              <div className="eyebrow">How we work</div>
              <h2 className="font-heading text-[clamp(38px,5vw,60px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
                What we believe in.
              </h2>
              <p className="mt-5 text-[17px] leading-[1.7] text-muted">
                Every decision we make is guided by longevity, clarity, and
                respect for the teams who will maintain what we build.
              </p>
            </Reveal>

            <div className="border-t border-border">
              {whyUs.map((reason, index) => (
                <div key={reason.slug} className="approach-row group">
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
                    className="h-5 w-5 shrink-0 text-green"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-y">
        <Container>
          <div className="max-w-[700px]">
            <div className="eyebrow">Start a conversation</div>
            <h2 className="font-heading text-[clamp(34px,4.5vw,54px)] font-medium leading-[1.08] tracking-[-0.045em] text-ink">
              Want to work with us?
            </h2>
            <p className="mt-5 text-[17px] leading-[1.7] text-muted">
              Tell us about your organisation and we&apos;ll put together a
              clear scope and quote.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/portfolio" variant="ghost">
                <span>See our work</span>
                <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
