"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { FAQS } from "../_data";
import { mono, serif } from "../_fonts";

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="relative z-10 border-b border-[#EDEAE0]/10">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-28">
        <div>
          <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#FF4D00]`}>QUESTIONS</p>
          <h2 className={`${serif.className} text-4xl leading-[1.05] md:text-5xl`}>
            Asked, <em>answered.</em>
          </h2>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#EDEAE0]/50">
            Anything else — engineers answer the shared inbox within a business day.
          </p>
        </div>
        <div className="divide-y divide-[#EDEAE0]/10 border-y border-[#EDEAE0]/10">
          {FAQS.map((faq, index) => (
            <div key={faq.q}>
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                aria-expanded={openFaq === index}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
              >
                <span className="text-base font-medium">{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#EDEAE0]/40 transition-transform ${
                    openFaq === index ? "rotate-180 text-[#FF4D00]" : ""
                  }`}
                />
              </button>
              {openFaq === index && (
                <p className="pb-6 pr-8 text-sm leading-relaxed text-[#EDEAE0]/55">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
