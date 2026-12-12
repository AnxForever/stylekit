"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

import { archivo, mono } from "../_data";

const FIELD_CLASS =
  "w-full border-b border-[#1A1712]/25 bg-transparent py-2.5 text-[15px] text-[#1A1712] outline-none transition-colors placeholder:text-[#1A1712]/30 focus:border-[#B4552D]";

export function ContactForm({ subject = "the studio" }: { subject?: string }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div aria-live="polite" className="border border-[#1A1712]/15 bg-[#FBFAF7] px-6 py-10">
        <span className="grid h-10 w-10 place-items-center bg-[#B4552D] text-[#F7F6F3]">
          <Check className="h-5 w-5" />
        </span>
        <p className={`${archivo.className} mt-6 text-lg font-semibold`}>Enquiry received.</p>
        <p className={`${mono.className} mt-2 max-w-sm text-[11px] leading-relaxed tracking-[0.06em] text-[#1A1712]/50`}>
          THIS IS A DEMO FORM. IN A LIVE BUILD THE NOTE WOULD REACH {subject.toUpperCase()} AND AN AGENT WOULD REPLY
          WITHIN ONE WORKING DAY.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 border-b border-[#1A1712]/30 pb-1 text-[13px] text-[#1A1712]/70 transition-colors hover:border-[#B4552D] hover:text-[#B4552D]"
        >
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-[#1A1712]/15 bg-[#FBFAF7] p-6 md:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className={`${mono.className} mb-1.5 block text-[10px] tracking-[0.22em] text-[#1A1712]/45`}>NAME</span>
          <input required name="name" autoComplete="name" placeholder="Your name" className={FIELD_CLASS} />
        </label>
        <label className="block">
          <span className={`${mono.className} mb-1.5 block text-[10px] tracking-[0.22em] text-[#1A1712]/45`}>EMAIL</span>
          <input required type="email" name="email" autoComplete="email" placeholder="you@example.com" className={FIELD_CLASS} />
        </label>
      </div>
      <label className="mt-5 block">
        <span className={`${mono.className} mb-1.5 block text-[10px] tracking-[0.22em] text-[#1A1712]/45`}>PHONE / OPTIONAL</span>
        <input type="tel" name="phone" autoComplete="tel" placeholder="(415) 555-0100" className={FIELD_CLASS} />
      </label>
      <label className="mt-5 block">
        <span className={`${mono.className} mb-1.5 block text-[10px] tracking-[0.22em] text-[#1A1712]/45`}>NOTE</span>
        <textarea
          required
          name="message"
          rows={4}
          defaultValue={`I would like to arrange a tour of ${subject}.`}
          className={`${FIELD_CLASS} resize-none`}
        />
      </label>
      <button
        type="submit"
        className="group mt-7 inline-flex items-center gap-2 bg-[#B4552D] px-5 py-3 text-sm font-semibold text-[#F7F6F3] transition-colors hover:bg-[#9C4423]"
      >
        Send enquiry
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
      <p className={`${mono.className} mt-4 text-[10px] leading-relaxed tracking-[0.08em] text-[#1A1712]/35`}>
        DEMO ONLY · NO MESSAGE LEAVES THIS PAGE
      </p>
    </form>
  );
}
