import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container/page";
import SectionHeading from "../components/SectionHeading/SectionHeading";
import Button from "../components/Button/Button";
import Reveal from "../components/Reveal/Reveal";
import { podcast, podcastEpisodes, cta } from "../lib/content";

export const metadata: Metadata = {
  title: "Podcast",
  description: podcast.description,
};

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function PodcastPage() {
  return (
    <main>
      {/* INTRO */}
      <section className="section-border py-24 md:py-32">
        <Container>
          <div className="max-w-[820px]">
            <div className="eyebrow">Podcast</div>
            <h1 className="font-heading text-[clamp(42px,6.2vw,76px)] font-medium leading-[1.05] tracking-[-0.045em] text-ink">
              {podcast.name}
              <span className="text-green">.</span>
            </h1>
            <p className="mt-4 font-heading text-[22px] font-medium tracking-[-0.025em] text-eyebrow">
              {podcast.tagline}
            </p>
            <p className="mt-5 max-w-[620px] text-[17px] leading-[1.7] text-muted">
              {podcast.description}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {podcast.platforms.map((platform) => (
                <a
                  key={platform.label}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#dfe6e0] bg-white/80 px-5 py-2.5 text-[14px] font-semibold text-ink backdrop-blur-[8px] transition-all duration-300 hover:-translate-y-0.5 hover:border-green/50 hover:text-green-dark"
                >
                  <span>{platform.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-green" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* EPISODES */}
      <section className="section-border section-y">
        <Container>
          <SectionHeading
            align="split"
            eyebrow="Latest episodes"
            title="Listen to the show."
            description="Short, practical conversations on websites, SEO, and digital strategy for organisations across East Africa."
          />

          <div className="border-t border-border">
            {podcastEpisodes.map((episode, index) => (
              <Reveal key={episode.slug} delay={(index % 4) * 0.06}>
                <a
                  href={episode.href}
                  className="approach-row group flex-col items-start sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-6 sm:gap-8">
                    <span className="font-heading text-[28px] font-medium tracking-[-0.04em] text-green">
                      {String(episode.number).padStart(2, "0")}
                    </span>

                    <div className="max-w-[700px]">
                      <h3 className="font-heading text-[24px] font-medium leading-[1.2] tracking-[-0.03em] text-ink">
                        {episode.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] font-semibold uppercase tracking-[0.05em] text-index">
                        {episode.guest} · {episode.duration} ·{" "}
                        {formatDate(episode.date)}
                      </p>
                      <p className="mt-2.5 text-[15px] leading-[1.65] text-muted">
                        {episode.summary}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-bold text-ink group-hover:text-green-dark">
                    Listen
                    <ArrowUpRight className="h-4 w-4 text-green transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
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
