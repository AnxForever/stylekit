"use client";

import { useState } from "react";
import { HelpCircle } from "lucide-react";

import { FEATURE_LABELS, type Plan } from "../_data";
import { FeatureValue } from "./feature-value";

export function ComparisonTable({
  plans,
  selectedPlan,
}: {
  plans: Plan[];
  selectedPlan: string;
}) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left py-4 px-6 text-sm font-semibold text-gray-500 w-1/3">
              Feature
            </th>
            {plans.map((plan) => (
              <th
                key={plan.id}
                className={`text-center py-4 px-6 text-sm font-bold transition-colors ${
                  plan.id === selectedPlan ? "text-emerald-600" : "text-gray-900"
                }`}
              >
                {plan.name}
                {plan.id === selectedPlan && (
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 align-middle" />
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {FEATURE_LABELS.map((feat) => (
            <tr
              key={feat.key}
              onMouseEnter={() => setHoveredRow(feat.key)}
              onMouseLeave={() => setHoveredRow(null)}
              className={`border-b border-gray-100 last:border-0 transition-colors duration-150 ${
                hoveredRow === feat.key ? "bg-emerald-50/60" : "bg-white"
              }`}
            >
              <td className="py-3.5 px-6">
                <span className="flex items-center gap-1.5 text-sm text-gray-700">
                  {feat.label}
                  {feat.tooltip && (
                    <span className="group relative inline-flex">
                      <HelpCircle className="w-3.5 h-3.5 text-gray-300 group-hover:text-gray-400 cursor-help transition-colors" />
                      <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 rounded-lg bg-gray-900 text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity z-10 text-center leading-relaxed shadow-lg">
                        {feat.tooltip}
                        <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900" />
                      </span>
                    </span>
                  )}
                </span>
              </td>
              {plans.map((plan) => {
                const value = plan.features[feat.key];
                return (
                  <td
                    key={plan.id}
                    className={`text-center py-3.5 px-6 transition-colors ${
                      plan.id === selectedPlan ? "font-medium" : ""
                    }`}
                  >
                    <span className="inline-flex justify-center">
                      <FeatureValue value={value} highlighted={false} />
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
