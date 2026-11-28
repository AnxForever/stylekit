"use client";

import { useState } from "react";
import { Check, HelpCircle, X } from "lucide-react";

type RsvpChoice = "going" | "maybe" | "declined";

const OPTIONS: Array<{ value: RsvpChoice; label: string; icon: typeof Check }> = [
  { value: "going", label: "Going", icon: Check },
  { value: "maybe", label: "Maybe", icon: HelpCircle },
  { value: "declined", label: "Can't go", icon: X },
];

const MESSAGES: Record<RsvpChoice, string> = {
  going: "You are marked as going.",
  maybe: "You are marked as maybe.",
  declined: "You are marked as not attending.",
};

export function EventRsvp({ eventTitle }: { eventTitle: string }) {
  const [rsvp, setRsvp] = useState<RsvpChoice | null>(null);

  return (
    <section className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-4">
      <h2 className="text-sm font-semibold text-gray-900">Your RSVP</h2>
      <p className="mt-1 text-xs text-gray-500">
        Choose how you plan to attend {eventTitle}. The choice stays on this page.
      </p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="RSVP">
        {OPTIONS.map((option) => {
          const selected = rsvp === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setRsvp(option.value)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border transition-colors ${
                selected
                  ? "border-blue-600 bg-blue-50 text-blue-700 font-medium"
                  : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <option.icon className="w-4 h-4" />
              {option.label}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-gray-600">
        {rsvp ? MESSAGES[rsvp] : "No response yet."}
      </p>
    </section>
  );
}
