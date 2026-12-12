"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, CreditCard, Landmark, Plus, Wallet } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_META,
  KOKONUT_PAYMENT_METHODS,
  KOKONUT_SCHEDULED_PAYMENTS,
  KOKONUT_SCHEDULED_STATUS,
  type KokonutPaymentMethodKind,
} from "../_data";

function MethodIcon({ kind }: { kind: KokonutPaymentMethodKind }) {
  if (kind === "bank") return <Landmark className="w-4 h-4" aria-hidden="true" />;
  if (kind === "wallet") return <Wallet className="w-4 h-4" aria-hidden="true" />;
  return <CreditCard className="w-4 h-4" aria-hidden="true" />;
}

const nextPayout = KOKONUT_SCHEDULED_PAYMENTS.filter((payment) => payment.status !== "completed")[0];

export default function KokonutPaymentsPage() {
  const [defaultMethodId, setDefaultMethodId] = useState(
    KOKONUT_PAYMENT_METHODS.find((method) => method.isDefault)?.id ?? KOKONUT_PAYMENT_METHODS[0].id,
  );
  const [saved, setSaved] = useState(false);

  function chooseDefault(id: string) {
    setDefaultMethodId(id);
    setSaved(true);
  }

  return (
    <TemplateChrome active="payments">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.payments.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.payments.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Saved methods</p>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
              {KOKONUT_PAYMENT_METHODS.length}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Scheduled payouts</p>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
              {KOKONUT_SCHEDULED_PAYMENTS.filter((payment) => payment.status !== "completed").length}
            </p>
          </div>
          <div className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Next payout</p>
            <p className="mt-2 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
              {nextPayout ? nextPayout.amount : "None"}
            </p>
            <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              {nextPayout ? `${nextPayout.recipient} / ${nextPayout.date}` : "No payout queued"}
            </p>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Payment Methods</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                The default method is used for recurring subscriptions and approved payouts.
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add method
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {KOKONUT_PAYMENT_METHODS.map((method) => {
              const isDefault = method.id === defaultMethodId;
              return (
                <div
                  key={method.id}
                  className={`rounded-lg border p-4 transition-colors ${
                    isDefault
                      ? "border-zinc-900 dark:border-zinc-100"
                      : "border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
                        <MethodIcon kind={method.kind} />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{method.label}</p>
                        <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{method.detail}</p>
                      </div>
                    </div>
                    {isDefault && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        Default
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => chooseDefault(method.id)}
                    aria-pressed={isDefault}
                    className={`mt-4 w-full rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      isDefault
                        ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                        : "bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200"
                    }`}
                  >
                    {isDefault ? "Used by default" : "Set as default"}
                  </button>
                </div>
              );
            })}
          </div>

          {saved && (
            <p role="status" className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              Default payment method updated for this session.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Scheduled Payments</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Queued payouts release automatically once the approval policy is satisfied.
              </p>
            </div>
            <Calendar className="w-4 h-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
          </div>

          <ul className="mt-4 space-y-2">
            {KOKONUT_SCHEDULED_PAYMENTS.map((payment) => {
              const status = KOKONUT_SCHEDULED_STATUS[payment.status];
              return (
                <li
                  key={payment.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{payment.recipient}</p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {payment.method} / {payment.reference} / {payment.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${status.bg} ${status.className}`}
                    >
                      {status.label}
                    </span>
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{payment.amount}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </TemplateChrome>
  );
}
