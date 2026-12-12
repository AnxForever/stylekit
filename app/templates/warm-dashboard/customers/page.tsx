"use client";

import { CheckCircle2, Search, X } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  AVATAR_COLORS,
  CUSTOMERS,
  CUSTOMER_STATUS_FILTERS,
  customerStatusBadge,
  customerStatusDot,
  type Customer,
  type CustomerStatusFilter,
} from "../_data";

export default function WarmDashboardCustomersPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<CustomerStatusFilter>("全部");
  const [selected, setSelected] = useState<Customer | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [invited, setInvited] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return CUSTOMERS.filter((customer) => {
      const matchesStatus = status === "全部" || customer.status === status;
      const matchesKeyword =
        keyword.length === 0 ||
        customer.name.toLowerCase().includes(keyword) ||
        customer.email.toLowerCase().includes(keyword) ||
        customer.role.toLowerCase().includes(keyword);
      return matchesStatus && matchesKeyword;
    });
  }, [query, status]);

  function handleInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = inviteEmail.trim();
    if (!email) return;
    setInvited(email);
    setInviteEmail("");
  }

  function resetFilters() {
    setQuery("");
    setStatus("全部");
  }

  return (
    <TemplateChrome active="customers">
      <div className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">用户管理</h2>
            <p className="text-xs text-gray-400 mt-0.5">共 {CUSTOMERS.length} 位成员</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索用户..."
                aria-label="搜索用户"
                className="pl-9 pr-9 py-2 bg-[#faf8f5] border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="清除搜索"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setInviteOpen((open) => !open);
                setInvited(null);
              }}
              aria-expanded={inviteOpen}
              className="px-4 py-2 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              邀请成员
            </button>
          </div>
        </div>

        {inviteOpen && (
          <form
            onSubmit={handleInvite}
            className="mb-6 rounded-2xl border border-gray-100 bg-[#faf8f5] p-4"
          >
            <label htmlFor="invite-email" className="block text-sm font-medium text-gray-700 mb-1.5">
              邀请邮箱
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                id="invite-email"
                type="email"
                value={inviteEmail}
                onChange={(event) => setInviteEmail(event.target.value)}
                placeholder="name@example.com"
                className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/20 hover:shadow-xl transition-all duration-200"
              >
                发送邀请
              </button>
            </div>
            {invited && (
              <p role="status" className="mt-3 flex items-center gap-1.5 text-xs text-[#6b8e8e]">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                邀请已发送至 {invited}（演示环境，不会真正发送邮件）
              </p>
            )}
          </form>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-1 bg-[#faf8f5] rounded-xl p-1" role="group" aria-label="按状态筛选">
            {CUSTOMER_STATUS_FILTERS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatus(option)}
                aria-pressed={status === option}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                  status === option
                    ? "bg-[#4a9d9a] text-white shadow-md shadow-[#4a9d9a]/20"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <span className="text-xs text-gray-400">
            显示 {filtered.length} / {CUSTOMERS.length} 位成员
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">用户</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider hidden md:table-cell">角色</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider">状态</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider hidden lg:table-cell">加入时间</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-gray-400 uppercase tracking-wider hidden lg:table-cell">最后活跃</th>
                <th className="py-3 px-4">
                  <span className="sr-only">操作</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.email} className="border-b border-gray-50 hover:bg-[#faf8f5] transition-colors group">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl ${AVATAR_COLORS[CUSTOMERS.indexOf(customer) % AVATAR_COLORS.length]} flex items-center justify-center text-sm font-semibold text-white shrink-0`}
                      >
                        {customer.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-800">{customer.name}</div>
                        <div className="text-xs text-gray-400">{customer.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-500 hidden md:table-cell">{customer.role}</td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg ${customerStatusBadge(customer.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${customerStatusDot(customer.status)}`} />
                      {customer.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-gray-400 hidden lg:table-cell">{customer.joined}</td>
                  <td className="py-4 px-4 text-sm text-gray-400 hidden lg:table-cell">{customer.lastActive}</td>
                  <td className="py-4 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelected(customer)}
                      className="inline-flex items-center gap-1 text-xs text-[#4a9d9a] font-medium transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
                    >
                      详情
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <p className="text-sm text-gray-500">未找到匹配的成员</p>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-3 text-xs font-medium text-[#4a9d9a] hover:underline"
                    >
                      清除筛选条件
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="关闭成员详情"
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-gray-900/30 backdrop-blur-[2px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} 的成员详情`}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl shadow-black/10 p-6"
          >
            <div className="flex items-start justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl ${AVATAR_COLORS[CUSTOMERS.indexOf(selected) % AVATAR_COLORS.length]} flex items-center justify-center text-lg font-semibold text-white`}>
                  {selected.avatar}
                </div>
                <div>
                  <div className="text-base font-semibold text-gray-800">{selected.name}</div>
                  <div className="text-xs text-gray-400">{selected.email}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="关闭"
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" aria-hidden="true" />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-4">
              {[
                { label: "角色", value: selected.role },
                { label: "状态", value: selected.status },
                { label: "加入时间", value: selected.joined },
                { label: "最后活跃", value: selected.lastActive },
              ].map((field) => (
                <div key={field.label} className="rounded-xl bg-[#faf8f5] px-4 py-3">
                  <dt className="text-xs text-gray-400">{field.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-gray-800">{field.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2.5 bg-white border border-gray-200 text-gray-600 text-sm font-medium rounded-xl hover:text-gray-800 transition-colors"
              >
                关闭
              </button>
              <button
                type="button"
                onClick={() => {
                  setInviteOpen(true);
                  setInviteEmail(selected.email);
                  setInvited(null);
                  setSelected(null);
                }}
                className="px-4 py-2.5 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/20 hover:shadow-xl transition-all duration-200"
              >
                邀请同邮箱
              </button>
            </div>
          </div>
        </div>
      )}
    </TemplateChrome>
  );
}
