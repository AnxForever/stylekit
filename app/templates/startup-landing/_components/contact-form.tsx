"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { CONTACT_TOPICS, EMAIL_PATTERN, SITE } from "../_data";
import { mono } from "../_fonts";

type FieldName = "name" | "email" | "topic" | "message";

type FieldErrors = Partial<Record<FieldName, string>>;

const fieldClass =
  "w-full border border-[#111110]/15 bg-[#FAFAF7] px-3.5 py-3 text-sm text-[#111110] placeholder:text-[#111110]/25 transition-colors focus:border-[#1D4ED8] focus:outline-none";
const labelClass = `${mono.className} mb-2 block text-[10px] tracking-[0.2em] text-[#111110]/45`;
const errorClass = "mt-2 text-[12px] leading-snug text-[#B91C1C]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  function validate(): FieldErrors {
    const nextErrors: FieldErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Tell us who we are replying to (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Use a work email in the form name@company.com.";
    }
    if (!topic) {
      nextErrors.topic = "Pick the topic closest to your request.";
    }
    if (message.trim().length < 12) {
      nextErrors.message = "A sentence or two helps us route this to the right engineer.";
    }

    return nextErrors;
  }

  function resetForm() {
    setName("");
    setEmail("");
    setCompany("");
    setTopic(null);
    setMessage("");
    setErrors({});
    setStatus("idle");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("sent");
    }, 600);
  }

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="border border-[#1D4ED8]/35 bg-white p-7 md:p-9">
        <span className="grid h-9 w-9 place-items-center bg-[#1D4ED8]">
          <Check className="h-4 w-4 text-white" strokeWidth={3} />
        </span>
        <p className={`${mono.className} mt-6 text-[11px] tracking-[0.2em] text-[#1D4ED8]`}>MESSAGE RECEIVED</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.01em]">
          Thanks{name.trim() ? `, ${name.trim()}` : ""}.
        </h3>
        <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[#111110]/55">
          An engineer reads {SITE.email} within one business day. Nothing left this page: the demo form keeps
          its state in the browser.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 border border-[#111110]/20 px-5 py-2.5 text-sm font-semibold text-[#111110] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
        >
          Send another note
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={status === "submitting"}
      className="border border-[#111110]/15 bg-white p-6 md:p-8"
    >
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
            autoComplete="name"
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Ada Okafor"
            className={fieldClass}
          />
          {errors.name && (
            <p id="contact-name-error" className={errorClass}>
              {errors.name}
            </p>
          )}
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
            autoComplete="email"
            aria-required="true"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="ada@company.com"
            className={fieldClass}
          />
          {errors.email && (
            <p id="contact-email-error" className={errorClass}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-company" className={labelClass}>
          COMPANY <span className="text-[#111110]/25">(OPTIONAL)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          autoComplete="organization"
          placeholder="Halcyon"
          className={fieldClass}
        />
      </div>

      <fieldset
        className="mt-6"
        aria-describedby={errors.topic ? "contact-topic-error" : undefined}
      >
        <legend className={labelClass}>WHAT IS THIS ABOUT</legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_TOPICS.map((option) => {
            const selected = topic === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setTopic(option);
                  setErrors((current) => ({ ...current, topic: undefined }));
                }}
                className={`px-3.5 py-2 text-xs transition-colors ${
                  selected
                    ? "bg-[#1D4ED8] text-white"
                    : "border border-[#111110]/20 text-[#111110]/60 hover:border-[#111110]/45 hover:text-[#111110]"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        {errors.topic && (
          <p id="contact-topic-error" className={errorClass}>
            {errors.topic}
          </p>
        )}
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
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="One repository, one slow job, one deadline."
          className={`${fieldClass} resize-none`}
        />
        {errors.message && (
          <p id="contact-message-error" className={errorClass}>
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center gap-2 bg-[#111110] px-6 py-3 text-sm font-semibold text-[#FAFAF7] transition-colors hover:bg-[#1D4ED8] disabled:cursor-wait disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send request"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
        <p className={`${mono.className} text-[10px] tracking-[0.16em] text-[#111110]/35`}>
          LOCAL DEMO · NO DATA LEAVES THIS PAGE
        </p>
      </div>
    </form>
  );
}
