"use client";

import { useState, type FormEvent } from "react";

import { CONTACT_SUBJECTS } from "../_data";

type SubmitState = "idle" | "loading" | "success";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: ContactFormState = { name: "", email: "", subject: "", message: "" };

function delay(ms: number): Promise<void> {
  const { promise, resolve } = Promise.withResolvers<void>();
  setTimeout(resolve, ms);
  return promise;
}

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  function handleFormChange(field: keyof ContactFormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validateForm(): boolean {
    const next: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Name must be at least 2 characters.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.subject) {
      next.subject = "Please select a subject.";
    }
    if (!form.message.trim() || form.message.trim().length < 20) {
      next.message = "Message must be at least 20 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateForm()) return;
    setSubmitState("loading");
    await delay(1500);
    setSubmitState("success");
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitState("idle");
  }

  if (submitState === "success") {
    return (
      <div className="border-2 border-black p-8 text-center">
        <div className="w-10 h-10 bg-[#ff3366] mx-auto mb-5 flex items-center justify-center">
          <span className="text-white font-bold text-lg">✓</span>
        </div>
        <p className="text-base font-semibold mb-2">Message sent!</p>
        <p className="text-sm text-gray-500 mb-6">I&apos;ll get back to you within 24 hours.</p>
        <button
          type="button"
          onClick={handleReset}
          className="px-6 py-2.5 border-2 border-black text-sm font-semibold hover:bg-black hover:text-white transition-colors duration-200"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-7">
      {/* Name */}
      <div>
        <label htmlFor="cf-name" className="block text-xs font-semibold uppercase tracking-widest mb-2">
          Name
        </label>
        <input
          id="cf-name"
          type="text"
          value={form.name}
          onChange={(e) => handleFormChange("name", e.target.value)}
          placeholder="Your full name"
          className={`w-full border-0 border-b-2 ${
            errors.name ? "border-red-500" : "border-black"
          } bg-transparent py-3 text-base focus:outline-none focus:border-[#ff3366] transition-colors duration-200 placeholder:text-gray-300`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="cf-email" className="block text-xs font-semibold uppercase tracking-widest mb-2">
          Email
        </label>
        <input
          id="cf-email"
          type="email"
          value={form.email}
          onChange={(e) => handleFormChange("email", e.target.value)}
          placeholder="hello@example.com"
          className={`w-full border-0 border-b-2 ${
            errors.email ? "border-red-500" : "border-black"
          } bg-transparent py-3 text-base focus:outline-none focus:border-[#ff3366] transition-colors duration-200 placeholder:text-gray-300`}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1.5">{errors.email}</p>}
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="cf-subject" className="block text-xs font-semibold uppercase tracking-widest mb-2">
          Subject
        </label>
        <select
          id="cf-subject"
          value={form.subject}
          onChange={(e) => handleFormChange("subject", e.target.value)}
          className={`w-full border-0 border-b-2 ${
            errors.subject ? "border-red-500" : "border-black"
          } bg-transparent py-3 text-base focus:outline-none focus:border-[#ff3366] transition-colors duration-200 text-gray-700 appearance-none cursor-pointer`}
        >
          <option value="">Select a subject…</option>
          {CONTACT_SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
        {errors.subject && <p className="text-red-500 text-xs mt-1.5">{errors.subject}</p>}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="cf-message" className="block text-xs font-semibold uppercase tracking-widest mb-2">
          Message
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={form.message}
          onChange={(e) => handleFormChange("message", e.target.value)}
          placeholder="Tell me about your project, timeline, and budget…"
          className={`w-full border-0 border-b-2 ${
            errors.message ? "border-red-500" : "border-black"
          } bg-transparent py-3 text-base focus:outline-none focus:border-[#ff3366] transition-colors duration-200 placeholder:text-gray-300 resize-none`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1.5">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={submitState === "loading"}
        className="w-full py-4 bg-black text-white border-2 border-black text-sm font-semibold hover:bg-[#ff3366] hover:border-[#ff3366] transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {submitState === "loading" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
