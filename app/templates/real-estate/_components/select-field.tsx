import { ChevronDown } from "lucide-react";

import { mono } from "../_data";

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block cursor-pointer">
      <span className={`${mono.className} mb-1.5 block text-[10px] tracking-[0.22em] text-[#1A1712]/45`}>{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none bg-transparent pr-6 text-[15px] font-medium text-[#1A1712] outline-none"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1A1712]/40" />
      </div>
    </label>
  );
}
