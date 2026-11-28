"use client";

import Link from "next/link";
import { Zap } from "lucide-react";

import { CONTACT_HREF, FEATURE_LABELS, formatPrice, type BillingCycle, type Plan } from "../_data";
import { FeatureValue } from "./feature-value";

export function BillingToggle({
  cycle,
  onChange,
}: {
  cycle: BillingCycle;
  onChange: (c: BillingCycle) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      <span
        className={`text-sm font-medium cursor-pointer select-none transition-colors ${
          cycle === "monthly" ? "text-gray-900" : "text-gray-400"
        }`}
        onClick={() => onChange("monthly")}
      >
        Monthly
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={cycle === "yearly"}
        aria-label="Bill yearly"
        onClick={() => onChange(cycle === "monthly" ? "yearly" : "monthly")}
        className={`relative w-12 h-6 rounded-full transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
          cycle === "yearly" ? "bg-emerald-500" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
            cycle === "yearly" ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>

      <span
        className={`text-sm font-medium cursor-pointer select-none transition-colors ${
          cycle === "yearly" ? "text-gray-900" : "text-gray-400"
        }`}
        onClick={() => onChange("yearly")}
      >
        Yearly
      </span>

      {cycle === "yearly" && (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
          <Zap className="w-3 h-3" />
          Save 20%
        </span>
      )}
    </div>
  );
}

export function PlanCard({
  plan,
  cycle,
  isSelected,
  onSelect,
}: {
  plan: Plan;
  cycle: BillingCycle;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const highlighted = isSelected;
  const price = formatPrice(plan, cycle);
  const isFree = plan.monthlyPrice === 0;

  return (
    <div
      onClick={onSelect}
      className={`relative rounded-2xl p-8 cursor-pointer transition-all duration-300 ${
        highlighted
          ? "bg-gray-900 text-white shadow-2xl scale-[1.03] ring-4 ring-gray-900/20"
          : "bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:shadow-md"
      }`}
    >
      {/* Badge */}
      {plan.badge && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 text-xs font-semibold bg-emerald-500 text-white px-3 py-1 rounded-full shadow-sm">
          {plan.badge}
        </span>
      )}

      {/* Plan name + desc */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
        <p className={`text-sm leading-relaxed ${highlighted ? "text-gray-400" : "text-gray-500"}`}>
          {plan.desc}
        </p>
      </div>

      {/* Price */}
      <div className="mb-2">
        <div className="flex items-end gap-1">
          <span className="text-5xl font-extrabold tracking-tight">{price}</span>
          {!isFree && (
            <span className={`text-sm pb-1.5 ${highlighted ? "text-gray-400" : "text-gray-500"}`}>
              /mo
            </span>
          )}
          {isFree && (
            <span className={`text-sm pb-1.5 ${highlighted ? "text-gray-400" : "text-gray-500"}`}>
              forever
            </span>
          )}
        </div>
        {/* Yearly billing note */}
        {cycle === "yearly" && plan.yearlyBilled && (
          <p className={`text-xs mt-1 ${highlighted ? "text-gray-500" : "text-gray-400"}`}>
            Billed ¥{plan.yearlyBilled.toLocaleString()}/year
          </p>
        )}
        {cycle === "monthly" && !isFree && (
          <p className={`text-xs mt-1 ${highlighted ? "text-gray-700" : "text-gray-300"}`}>
            &nbsp;
          </p>
        )}
      </div>

      {/* CTA Button */}
      <Link
        href={CONTACT_HREF}
        onClick={(e) => {
          e.stopPropagation();
        }}
        className={`block text-center w-full mt-6 mb-8 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
          highlighted
            ? "bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-500/30"
            : "bg-gray-900 text-white hover:bg-gray-800 hover:shadow-md"
        }`}
      >
        {plan.cta}
      </Link>

      {/* Feature list */}
      <ul className="space-y-3">
        {FEATURE_LABELS.map((feat) => {
          const value = plan.features[feat.key];
          return (
            <li key={feat.key} className="flex items-center justify-between gap-4 text-sm">
              <span className={highlighted ? "text-gray-400" : "text-gray-600"}>{feat.label}</span>
              <span className="flex-shrink-0 inline-flex justify-center">
                <FeatureValue value={value} highlighted={highlighted} />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
