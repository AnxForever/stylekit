"use client";

import { useState } from "react";
import { CreditCard, X } from "lucide-react";

import {
  BILLING_HISTORY,
  INITIAL_PLAN,
  PAYMENT_METHOD,
  PLAN_OPTIONS,
  PLAN_PRICE,
  type PlanId,
} from "../_data";

export function BillingSection() {
  const [currentPlan, setCurrentPlan] = useState<PlanId>(INITIAL_PLAN);
  const [showChangePlan, setShowChangePlan] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<PlanId>(currentPlan);

  function handlePlanConfirm() {
    setCurrentPlan(pendingPlan);
    setShowChangePlan(false);
  }

  return (
    <>
      <div className="space-y-6">
        {/* Current plan */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold">Current Plan</h2>
              <p className="text-sm text-gray-500 mt-1">You are on the {currentPlan} plan</p>
            </div>
            <span className="px-3 py-1 text-sm font-medium bg-blue-50 text-blue-700 rounded-full">
              {currentPlan}
            </span>
          </div>
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-3xl font-bold">{PLAN_PRICE[currentPlan]}</span>
            <span className="text-gray-500">/month</span>
          </div>
          <button
            onClick={() => {
              setPendingPlan(currentPlan);
              setShowChangePlan(true);
            }}
            className="px-4 py-2.5 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Change Plan
          </button>
        </div>

        {/* Payment method */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
          <h2 className="text-lg font-semibold mb-4">Payment Method</h2>
          <div className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
            <CreditCard className="w-8 h-8 text-gray-400" />
            <div>
              <div className="text-sm font-medium">
                {PAYMENT_METHOD.brand} ending in {PAYMENT_METHOD.last4}
              </div>
              <div className="text-xs text-gray-400">Expires {PAYMENT_METHOD.expires}</div>
            </div>
          </div>
        </div>

        {/* Billing history */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
          <h2 className="text-lg font-semibold mb-4">Billing History</h2>
          <div className="space-y-3">
            {BILLING_HISTORY.map((inv) => (
              <div key={inv.date} className="flex items-center justify-between py-2 text-sm">
                <span className="text-gray-600">{inv.date}</span>
                <span className="font-medium">{inv.amount}</span>
                <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                  {inv.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Change Plan Modal */}
      {showChangePlan && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={(e) => { if (e.target === e.currentTarget) setShowChangePlan(false); }}
        >
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Choose a Plan</h2>
              <button
                onClick={() => setShowChangePlan(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {PLAN_OPTIONS.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setPendingPlan(plan.id)}
                  aria-pressed={pendingPlan === plan.id}
                  className={`text-left p-4 rounded-xl border-2 transition-all ${
                    pendingPlan === plan.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold">{plan.id}</span>
                    {currentPlan === plan.id && (
                      <span className="text-xs text-blue-600 font-medium">Current</span>
                    )}
                  </div>
                  <div className="text-xl font-bold mb-1">
                    {plan.price}
                    <span className="text-sm font-normal text-gray-500">/mo</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">{plan.description}</p>
                  <ul className="space-y-1">
                    {plan.features.map((f) => (
                      <li key={f} className="text-xs text-gray-600 flex items-start gap-1.5">
                        <span className="text-blue-500 mt-0.5">-</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={() => setShowChangePlan(false)}
                className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handlePlanConfirm}
                disabled={pendingPlan === currentPlan}
                className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {pendingPlan === currentPlan ? "Already on this plan" : `Switch to ${pendingPlan}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
