"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { CONTACT_VOLUMES, SITE } from "../_data";
import { mono } from "../_fonts";

const fieldClass =
  "w-full border border-[#EDEAE0]/15 bg-[#0B0B0E] px-3.5 py-3 text-sm text-[#EDEAE0] placeholder:text-[#EDEAE0]/25 transition-colors focus:border-[#FF4D00] focus:outline-none";
const labelClass = `${mono.className} mb-2 block text-[10px] tracking-[0.2em] text-[#EDEAE0]/40`;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [volume, setVolume] = useState<string>(CONTACT_VOLUMES[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[#FF4D00]/40 bg-[#101014] p-7 md:p-9"
      >
        <span className="grid h-9 w-9 place-items-center bg-[#FF4D00]">
          <Check className="h-4 w-4 text-[#0B0B0E]" strokeWidth={3} />
        </span>
        <p className={`${mono.className} mt-6 text-[11px] tracking-[0.2em] text-[#FF4D00]`}>SIGNAL RECEIVED</p>
        <h3 className={`${mono.className} mt-3 text-2xl font-medium tracking-tight`}>
          Thanks{name.trim() ? `, ${name.trim()}` : ""}.
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EDEAE0]/55">
          An engineer reads {SITE.email} within one business day. Nothing left this page — the demo form keeps
          its state in the browser.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-7 inline-flex items-center gap-2 border border-[#EDEAE0]/25 px-5 py-2.5 text-sm font-medium text-[#EDEAE0] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
        >
          Send another note
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#EDEAE0]/15 bg-[#101014] p-6 md:p-8">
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
            placeholder="Ada Okafor"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            WORK EMAIL
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            placeholder="ada@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={labelClass}>MONTHLY VOLUME</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_VOLUMES.map((option) => {
            const selected = volume === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setVolume(option)}
                className={`px-3.5 py-2 text-xs transition-colors ${
                  selected
                    ? "bg-[#FF4D00] text-[#0B0B0E]"
                    : "border border-[#EDEAE0]/20 text-[#EDEAE0]/60 hover:border-[#EDEAE0]/45 hover:text-[#EDEAE0]"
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
          WHAT SHOULD WE LOOK AT?
        </label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={4}
          placeholder="One service, one regression, one on-call rotation."
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="group inline-flex items-center gap-2 bg-[#FF4D00] px-6 py-3 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#EDEAE0]"
        >
          Send request
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className={`${mono.className} text-[10px] tracking-[0.16em] text-[#EDEAE0]/30`}>
          LOCAL DEMO · NO DATA LEAVES THIS PAGE
        </p>
      </div>
    </form>
  );
}
