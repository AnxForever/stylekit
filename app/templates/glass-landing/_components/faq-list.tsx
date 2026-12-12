"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

import { FAQS, GLASS_SOFT } from "../_data";

export function FaqList() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, index) => {
        const open = openFaq === index;
        return (
          <div key={faq.q} className={`rounded-2xl ${GLASS_SOFT} px-5`}>
            <button
              type="button"
              onClick={() => setOpenFaq(open ? null : index)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="text-base font-medium">{faq.q}</span>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-[#7DE3E0]">
                {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            {open && <p className="pb-6 pr-6 text-sm leading-relaxed text-[#E7F2F0]/55">{faq.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
