import { METRICS } from "../_data";
import { mono } from "../_fonts";

export function MetricsBand() {
  return (
    <section className="relative z-10 border-b border-[#EDEAE0]/10 bg-[#EDEAE0] text-[#0B0B0E]">
      <div className="mx-auto grid max-w-6xl gap-px overflow-hidden px-5 py-16 sm:grid-cols-2 md:px-8 md:py-20 lg:grid-cols-4">
        {METRICS.map((metric) => (
          <div key={metric.value} className="border-l border-[#0B0B0E]/15 py-2 pl-5 pr-4">
            <p className={`${mono.className} text-3xl font-medium tracking-tight md:text-4xl`}>{metric.value}</p>
            <p className="mt-2.5 text-[13px] leading-snug text-[#0B0B0E]/60">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
