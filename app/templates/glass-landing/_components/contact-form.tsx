"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { CONTACT_TOPICS, GLASS, GLASS_SOFT, SITE } from "../_data";
import { display, mono } from "../_fonts";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-[#E7F2F0] backdrop-blur-md placeholder:text-[#E7F2F0]/25 transition-colors focus:border-[#7DE3E0]/60 focus:outline-none";
const labelClass = `${mono.className} mb-2 block text-[10px] tracking-[0.2em] text-[#E7F2F0]/40`;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" aria-live="polite" className={`rounded-2xl ${GLASS} p-7 md:p-9`}>
        <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#7DE3E0]/40 bg-gradient-to-br from-[#7DE3E0]/30 to-emerald-400/10">
          <Check className="h-5 w-5 text-[#7DE3E0]" strokeWidth={2.5} />
        </span>
        <p className={`${mono.className} mt-6 text-[11px] tracking-[0.2em] text-[#7DE3E0]`}>MESSAGE CACHED</p>
        <h3 className={`${display.className} mt-3 text-3xl leading-tight md:text-4xl`}>
          Thanks{name.trim() ? `, ${name.trim()}` : ""}.{" "}
          <em className="text-[#7DE3E0]">We heard you.</em>
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E7F2F0]/55">
          A real engineer reads {SITE.email} within one business day. Nothing left this page: the demo form
          keeps its answers in the browser, and the topic you picked was {topic.toLowerCase()}.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#E7F2F0] backdrop-blur-md transition-colors hover:bg-white/10"
        >
          Send another note
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`rounded-2xl ${GLASS_SOFT} p-6 md:p-8`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            YOUR NAME
          </label>
          <input
            id="contact-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="name"
            placeholder="Vesper Lang"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            EMAIL
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            placeholder="you@studio.com"
            className={fieldClass}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelClass}>WHAT IS THIS ABOUT</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((option) => {
            const selected = topic === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setTopic(option)}
                className={`rounded-full px-3.5 py-2 text-xs transition-colors ${
                  selected
                    ? "bg-gradient-to-r from-[#7DE3E0] to-emerald-300 text-[#04191A]"
                    : "border border-white/15 bg-white/[0.04] text-[#E7F2F0]/60 hover:bg-white/10 hover:text-[#E7F2F0]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="contact-message" className={labelClass}>
          THE SHORT VERSION
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          placeholder="The track, the room profile, and what you expected to hear."
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7DE3E0] to-emerald-300 px-6 py-3 text-sm font-semibold text-[#04191A] shadow-[0_12px_36px_-12px_rgba(125,227,224,0.6)] transition-transform hover:-translate-y-0.5"
        >
          Send note
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className={`${mono.className} text-[10px] tracking-[0.16em] text-[#E7F2F0]/30`}>
          LOCAL DEMO · NOTHING LEAVES THIS PAGE
        </p>
      </div>
    </form>
  );
}
