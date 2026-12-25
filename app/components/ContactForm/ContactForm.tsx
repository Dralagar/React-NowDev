"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "../../lib/content";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `New project enquiry from ${name || "your website"}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganisation: ${organisation}\n\n${message}`
    );

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-[13px] font-bold uppercase tracking-[0.06em] text-eyebrow"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-xl border border-[#dfe6e0] bg-white/90 px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-green focus:ring-2 focus:ring-green/15"
            placeholder="Jane Doe"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-[13px] font-bold uppercase tracking-[0.06em] text-eyebrow"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="w-full rounded-xl border border-[#dfe6e0] bg-white/90 px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-green focus:ring-2 focus:ring-green/15"
            placeholder="jane@organisation.org"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="organisation"
          className="mb-2 block text-[13px] font-bold uppercase tracking-[0.06em] text-eyebrow"
        >
          Organisation
        </label>
        <input
          id="organisation"
          name="organisation"
          type="text"
          value={organisation}
          onChange={(event) => setOrganisation(event.target.value)}
          className="w-full rounded-xl border border-[#dfe6e0] bg-white/90 px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-green focus:ring-2 focus:ring-green/15"
          placeholder="Your organisation's name"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-[13px] font-bold uppercase tracking-[0.06em] text-eyebrow"
        >
          Tell us about your project
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="w-full resize-none rounded-xl border border-[#dfe6e0] bg-white/90 px-4 py-3.5 text-[15px] text-ink outline-none transition-colors focus:border-green focus:ring-2 focus:ring-green/15"
          placeholder="What do you need your website to do?"
        />
      </div>

      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-3 self-start rounded-full bg-green px-7 py-3.5 text-[15px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-dark focus:outline-none focus:ring-2 focus:ring-green focus:ring-offset-2"
      >
        <span>Send message</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>

      {sent && (
        <p className="text-[15px] leading-[1.6] text-muted">
          Your email app should have opened with this pre-filled — just hit
          send. If nothing opened, email us directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-green-dark hover:underline"
          >
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
