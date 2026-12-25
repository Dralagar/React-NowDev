import type { Metadata } from "next";
import { Mail, Phone, Link2, MapPin, ArrowUpRight } from "lucide-react";
import Container from "../components/Container/page";
import ContactForm from "../components/ContactForm/ContactForm";
import { site } from "../lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your organisation and what you need your website to do — we'll set up a discovery call from there.",
};

export default function ContactPage() {
  return (
    <main>
      <section className="py-24 md:py-32">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
            {/* Left: intro + contact details */}
            <div>
              <div className="eyebrow">Get in touch</div>

              <h1 className="font-heading text-[clamp(40px,5.5vw,66px)] font-medium leading-[1.06] tracking-[-0.045em] text-ink">
                Let&apos;s build something that{" "}
                <span className="text-green">lasts.</span>
              </h1>

              <p className="mt-6 max-w-[460px] text-[17px] leading-[1.7] text-muted">
                Tell us about your organisation and what you need your website
                to do — we&apos;ll set up a discovery call from there.
              </p>

              <div className="mt-10 border-t border-border">
                <a
                  href={`mailto:${site.email}`}
                  className="approach-row group"
                >
                  <span className="flex items-center gap-3.5 text-[16px] font-medium text-ink">
                    <Mail className="h-4 w-4 shrink-0 text-green" aria-hidden="true" />
                    <span>{site.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${site.phone.replace(/\s+/g, "")}`}
                  className="approach-row group"
                >
                  <span className="flex items-center gap-3.5 text-[16px] font-medium text-ink">
                    <Phone className="h-4 w-4 shrink-0 text-green" aria-hidden="true" />
                    <span>{site.phone}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
                </a>

                <a
                  href={site.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="approach-row group"
                >
                  <span className="flex items-center gap-3.5 text-[16px] font-medium text-ink">
                    <Link2 className="h-4 w-4 shrink-0 text-green" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-green" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-3.5 border-b border-border py-6 text-[16px] font-medium text-ink">
                  <MapPin className="h-4 w-4 shrink-0 text-green" aria-hidden="true" />
                  <span>{site.location}</span>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="card-glass self-start p-8 md:p-10">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
