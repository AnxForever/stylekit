"use client";

import { useState } from "react";

import { PlanCards } from "./plan-cards";
import { PlanToggle } from "./plan-toggle";
import { mono, serif } from "../_fonts";

export function PricingSection() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative z-10 border-b border-[#EDEAE0]/10">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={`${mono.className} mb-4 text-xs tracking-[0.22em] text-[#FF4D00]`}>PRICING</p>
            <h2 className={`${serif.className} text-4xl leading-[1.05] md:text-5xl`}>
              Pay for volume. <em>Never</em> for eyes.
            </h2>
          </div>
          <PlanToggle yearly={yearly} onChange={setYearly} />
        </div>

        <PlanCards yearly={yearly} />
      </div>
    </section>
  );
}
