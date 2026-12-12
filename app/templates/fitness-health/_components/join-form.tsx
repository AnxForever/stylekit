"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";

const PLANS = [
  { key: "monthly", label: "Monthly", note: "Renews every 4 weeks" },
  { key: "dropin", label: "Drop-in", note: "Single session" },
] as const;

type PlanKey = (typeof PLANS)[number]["key"];

export function JoinForm({
  programName,
  price,
  dropIn,
}: {
  programName: string;
  price: number;
  dropIn: number;
}) {
  const [plan, setPlan] = useState<PlanKey>("monthly");
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");

  const amount = plan === "monthly" ? price : dropIn;
  const planLabel = PLANS.find((entry) => entry.key === plan)?.label ?? "Monthly";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
    setName("");
    setEmail("");
    setGoal("");
    setPlan("monthly");
  }

  if (submitted) {
    return (
      <div className="bg-gray-900 border border-emerald-500/30 rounded-xl p-6 md:p-8">
        <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-5">
          <Check className="w-6 h-6 text-emerald-400" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold mb-2">
          You are on the list{name ? `, ${name}` : ""}.
        </h3>
        <p className="text-sm text-gray-400 leading-6 mb-6">
          A coach will confirm your spot in {programName} by email{email ? ` at ${email}` : ""}.
        </p>
        <dl className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800/50 rounded-xl p-4">
            <dt className="text-xs text-gray-500 mb-1">Plan</dt>
            <dd className="font-semibold">{planLabel}</dd>
          </div>
          <div className="bg-gray-800/50 rounded-xl p-4">
            <dt className="text-xs text-gray-500 mb-1">Amount</dt>
            <dd className="font-semibold text-emerald-400">${amount}</dd>
          </div>
        </dl>
        <p className="text-xs text-gray-500 mb-6">
          This demo form keeps your details in the page only. Nothing is sent or stored.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-gray-800 px-5 py-3 text-sm font-semibold transition-colors hover:bg-gray-700"
        >
          Book another spot
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8">
      <h3 className="text-xl font-semibold mb-1">Join {programName}</h3>
      <p className="text-sm text-gray-500 mb-6">
        Tell the coach where you are starting from. No payment is taken here.
      </p>

      <div className="space-y-5">
        <div>
          <span className="block text-sm text-gray-400 mb-2">Plan</span>
          <div className="flex items-center gap-1 bg-gray-800 rounded-lg p-1 w-fit">
            {PLANS.map((entry) => (
              <button
                key={entry.key}
                type="button"
                onClick={() => setPlan(entry.key)}
                aria-pressed={plan === entry.key}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  plan === entry.key ? "bg-gray-700 text-white" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {entry.label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-gray-500">
            {plan === "monthly" ? `$${price} per month` : `$${dropIn} per session`}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="block text-sm text-gray-400 mb-2">Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Alex Rivera"
              className="w-full rounded-lg border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-emerald-500 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="block text-sm text-gray-400 mb-2">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="alex@example.com"
              className="w-full rounded-lg border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-emerald-500 focus:outline-none"
            />
          </label>
        </div>

        <label className="block">
          <span className="block text-sm text-gray-400 mb-2">Current training and goal</span>
          <textarea
            rows={3}
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            placeholder="Running twice a week, want a sub-25 minute 5K."
            className="w-full rounded-lg border border-gray-700 bg-gray-800/50 px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:border-emerald-500 focus:outline-none"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-xs text-gray-500">
          Sessions are capped at six people. Your spot is held for 48 hours.
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
        >
          Request a spot
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
