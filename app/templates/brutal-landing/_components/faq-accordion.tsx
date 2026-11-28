"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import type { FaqItem } from "../_data";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  function toggleFaq(index: number) {
    setOpenFaq((prev) => (prev === index ? null : index));
  }

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => {
        const isOpen = openFaq === i;
        return (
          <div
            key={item.question}
            className={`border-4 border-black transition-all ${
              isOpen
                ? "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-[#ccff00]"
                : "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] bg-white hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
            }`}
          >
            <button
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
              onClick={() => toggleFaq(i)}
            >
              <span className="font-black text-lg leading-snug">{item.question}</span>
              <ChevronDown
                className={`shrink-0 w-6 h-6 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : "rotate-0"
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-6 border-t-4 border-black">
                <p className="pt-4 text-base leading-relaxed">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
