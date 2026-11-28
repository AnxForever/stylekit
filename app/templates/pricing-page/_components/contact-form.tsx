"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";

import { PLAN_OPTIONS, TEAM_SIZES } from "../_data";

type FieldKey = "name" | "email" | "company" | "message";
type Errors = Partial<Record<FieldKey, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20";
const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [teamSize, setTeamSize] = useState<string>(TEAM_SIZES[1]);
  const [plan, setPlan] = useState<string>("Business");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function clearError(key: FieldKey) {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(email.trim())) next.email = "Enter a valid work email address.";
    if (!company.trim()) next.company = "Please enter your company name.";
    if (message.trim().length < 20) next.message = "Please tell us a little more (at least 20 characters).";

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
  }

  function resetForm() {
    setName("");
    setEmail("");
    setCompany("");
    setTeamSize(TEAM_SIZES[1]);
    setPlan("Business");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-500">
          <Check className="h-5 w-5 text-white" strokeWidth={3} />
        </span>
        <h2 className="mt-6 text-2xl font-bold">
          Thanks{name.trim() ? `, ${name.trim()}` : ""}.
        </h2>
        <p className="mt-3 text-sm text-gray-500 leading-relaxed max-w-sm">
          Our sales team will reply to {email.trim() || "your inbox"} within one business day. In the
          meantime, the FAQ covers most billing questions.
        </p>
        <p className="mt-4 text-xs text-gray-400 leading-relaxed max-w-sm">
          This demo form keeps your details in the browser. Connect it to a real endpoint before
          publishing.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:border-gray-400 hover:text-gray-900"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            autoComplete="name"
            placeholder="Ada Okafor"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={`${inputClass} ${errors.name ? "border-red-300" : ""}`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>
            Work email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            autoComplete="email"
            placeholder="ada@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={`${inputClass} ${errors.email ? "border-red-300" : ""}`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="contact-company" className={labelClass}>
          Company
        </label>
        <input
          id="contact-company"
          name="company"
          value={company}
          onChange={(event) => {
            setCompany(event.target.value);
            clearError("company");
          }}
          autoComplete="organization"
          placeholder="Northwind Studio"
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? "contact-company-error" : undefined}
          className={`${inputClass} ${errors.company ? "border-red-300" : ""}`}
        />
        {errors.company && (
          <p id="contact-company-error" className="mt-1.5 text-xs text-red-600">
            {errors.company}
          </p>
        )}
      </div>

      <fieldset className="mt-6">
        <legend className={labelClass}>Team size</legend>
        <div className="flex flex-wrap gap-2">
          {TEAM_SIZES.map((option) => {
            const selected = teamSize === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setTeamSize(option)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-gray-900 text-white"
                    : "border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={labelClass}>Plan of interest</legend>
        <div className="flex flex-wrap gap-2">
          {PLAN_OPTIONS.map((option) => {
            const selected = plan === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setPlan(option)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? "bg-gray-900 text-white"
                    : "border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900"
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
          How can we help?
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            clearError("message");
          }}
          placeholder="Tell us about your team, your timeline, and what you need from a plan."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass} resize-none ${errors.message ? "border-red-300" : ""}`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-7 py-3 rounded-xl text-sm transition-colors shadow-lg shadow-emerald-500/25"
        >
          Send message
        </button>
        <p className="text-xs text-gray-400">
          Validated in your browser. Nothing is sent from this demo.
        </p>
      </div>
    </form>
  );
}
