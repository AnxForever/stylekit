import Link from "next/link";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CreditCard,
  Plus,
  QrCode,
  SendHorizontal,
  Wallet,
} from "lucide-react";

import { TemplateChrome } from "./_components/template-chrome";
import {
  KOKONUT_ACCOUNTS,
  KOKONUT_EVENTS,
  KOKONUT_ROUTES,
  KOKONUT_STATUS_CONFIG,
  KOKONUT_TRANSACTIONS,
  type KokonutAccount,
} from "./_data";

const QUICK_ACTIONS = [
  { icon: Plus, label: "Add", href: KOKONUT_ROUTES.settings },
  { icon: SendHorizontal, label: "Send", href: KOKONUT_ROUTES.activity },
  { icon: ArrowDownLeft, label: "Top-up", href: KOKONUT_ROUTES.activity },
  { icon: ArrowRight, label: "More", href: KOKONUT_ROUTES.analytics },
];

function accountIconColor(type: KokonutAccount["type"]) {
  if (type === "savings") return "bg-emerald-100 dark:bg-emerald-900/30";
  if (type === "checking") return "bg-blue-100 dark:bg-blue-900/30";
  if (type === "investment") return "bg-purple-100 dark:bg-purple-900/30";
  return "bg-red-100 dark:bg-red-900/30";
}

function AccountIcon({ type }: { type: KokonutAccount["type"] }) {
  if (type === "savings") return <Wallet className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />;
  if (type === "checking") return <QrCode className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />;
  if (type === "investment") return <ArrowUpRight className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />;
  return <CreditCard className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />;
}

export default function KokonutuiDashboardPage() {
  return (
    <TemplateChrome active="dashboard">
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Accounts (List01) */}
          <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Wallet className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
              Accounts
            </h2>
            <div className="flex-1 bg-white dark:bg-zinc-900/70 border border-zinc-100 dark:border-zinc-800 rounded-xl shadow-sm backdrop-blur-xl">
              <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
                <p className="text-xs text-zinc-600 dark:text-zinc-400">Total Balance</p>
                <h3 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">$26,540.25</h3>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">Your Accounts</h4>
                </div>
                <div className="space-y-1">
                  {KOKONUT_ACCOUNTS.map((account) => (
                    <div
                      key={account.id}
                      className="group flex items-center justify-between p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-all duration-200"
                    >
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg ${accountIconColor(account.type)}`}>
                          <AccountIcon type={account.type} />
                        </div>
                        <div>
                          <h5 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{account.title}</h5>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">{account.description}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{account.balance}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
                <div className="grid grid-cols-4 gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <Link
                      key={action.label}
                      href={action.href}
                      className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium bg-zinc-900 dark:bg-zinc-50 text-zinc-50 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200 shadow-sm transition-all duration-200"
                    >
                      <action.icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{action.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Transactions (List02) */}
          <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
              Recent Transactions
            </h2>
            <div className="flex-1 bg-white dark:bg-zinc-900/70 border border-zinc-100 dark:border-zinc-800 rounded-xl shadow-sm backdrop-blur-xl">
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Recent Activity
                    <span className="text-xs font-normal text-zinc-600 dark:text-zinc-400 ml-1">(23 transactions)</span>
                  </h4>
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">This Month</span>
                </div>
                <div className="space-y-1">
                  {KOKONUT_TRANSACTIONS.map((tx) => (
                    <div
                      key={tx.id}
                      className="group flex items-center gap-3 p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-all duration-200"
                    >
                      <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        <tx.icon className="w-4 h-4 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                      </div>
                      <div className="flex-1 flex items-center justify-between min-w-0">
                        <div className="space-y-0.5">
                          <h5 className="text-xs font-medium text-zinc-900 dark:text-zinc-100">{tx.title}</h5>
                          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">{tx.timestamp}</p>
                        </div>
                        <div className="flex items-center gap-1.5 pl-3">
                          <span
                            className={`text-xs font-medium ${
                              tx.type === "incoming"
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-red-600 dark:text-red-400"
                            }`}
                          >
                            {tx.type === "incoming" ? "+" : "-"}
                            {tx.amount}
                          </span>
                          {tx.type === "incoming" ? (
                            <ArrowDownLeft className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                          ) : (
                            <ArrowUpRight className="w-3.5 h-3.5 text-red-600 dark:text-red-400" aria-hidden="true" />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-2 border-t border-zinc-100 dark:border-zinc-800">
                <Link
                  href={KOKONUT_ROUTES.activity}
                  className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-medium bg-gradient-to-r from-zinc-900 to-zinc-800 dark:from-zinc-50 dark:to-zinc-200 text-zinc-50 dark:text-zinc-900 hover:from-zinc-800 hover:to-zinc-700 dark:hover:from-zinc-200 dark:hover:to-zinc-300 shadow-sm transition-all duration-200"
                >
                  <span>View All Transactions</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Events (List03) */}
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col items-start justify-start border border-gray-200 dark:border-[#1F1F23]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
            Upcoming Events
          </h2>
          <div className="w-full overflow-x-auto scrollbar-none">
            <div className="flex gap-3 min-w-full p-1">
              {KOKONUT_EVENTS.map((item) => {
                const sc = KOKONUT_STATUS_CONFIG[item.status];
                const StatusIcon = sc.icon;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col w-[280px] shrink-0 bg-white dark:bg-zinc-900/70 rounded-xl border border-zinc-100 dark:border-zinc-800 hover:border-zinc-200 dark:hover:border-zinc-700 transition-all duration-200 shadow-sm backdrop-blur-xl"
                  >
                    <div className="p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                          <item.icon className="w-4 h-4 text-zinc-900 dark:text-zinc-100" aria-hidden="true" />
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 ${sc.bg} ${sc.class}`}>
                          <StatusIcon className="w-3.5 h-3.5" aria-hidden="true" />
                          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </div>
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">{item.title}</h5>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">{item.subtitle}</p>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-zinc-600 dark:text-zinc-400">Progress</span>
                          <span className="text-zinc-900 dark:text-zinc-100">{item.progress}%</span>
                        </div>
                        <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-zinc-900 dark:bg-zinc-100 rounded-full" style={{ width: `${item.progress}%` }} />
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{item.amount}</span>
                        <span className="text-xs text-zinc-600 dark:text-zinc-400">target</span>
                      </div>
                      <div className="flex items-center text-xs text-zinc-600 dark:text-zinc-400">
                        <Calendar className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                        <span>{item.date}</span>
                      </div>
                    </div>
                    <div className="mt-auto border-t border-zinc-100 dark:border-zinc-800">
                      <Link
                        href={KOKONUT_ROUTES.analytics}
                        className="w-full flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors duration-200"
                      >
                        View Details
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </TemplateChrome>
  );
}
