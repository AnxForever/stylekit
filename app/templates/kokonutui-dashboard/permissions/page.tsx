"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, RotateCcw, Shield, UserCheck } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  KOKONUT_META,
  KOKONUT_PERMISSIONS,
  KOKONUT_PERMISSION_ROLES,
  KOKONUT_ROUTES,
  type KokonutPermissionRole,
} from "../_data";

const INITIAL_MATRIX: Record<string, Record<KokonutPermissionRole, boolean>> = Object.fromEntries(
  KOKONUT_PERMISSIONS.map((permission) => [permission.id, { ...permission.defaults }]),
);

const ROLE_SUMMARY: Record<KokonutPermissionRole, string> = {
  Owner: "Full workspace control, including billing and permission changes.",
  Admin: "Runs day-to-day finance operations and approves transfers.",
  Member: "Handles invoices and reports inside an assigned team.",
  Viewer: "Read-only access to dashboards and exported statements.",
};

export default function KokonutPermissionsPage() {
  const [matrix, setMatrix] = useState(INITIAL_MATRIX);
  const [saved, setSaved] = useState(false);

  function toggle(permissionId: string, role: KokonutPermissionRole) {
    if (role === "Owner") return;
    setMatrix((current) => {
      const nextRole = { ...current[permissionId] };
      nextRole[role] = !nextRole[role];
      return { ...current, [permissionId]: nextRole };
    });
    setSaved(true);
  }

  function resetMatrix() {
    setMatrix(INITIAL_MATRIX);
    setSaved(false);
  }

  return (
    <TemplateChrome active="permissions">
      <div className="space-y-6">
        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{KOKONUT_META.permissions.label}</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{KOKONUT_META.permissions.summary}</p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {KOKONUT_PERMISSION_ROLES.map((role) => (
            <div
              key={role}
              className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{role}</p>
                {role === "Owner" ? (
                  <Lock className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                ) : (
                  <Shield className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                )}
              </div>
              <p className="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">{ROLE_SUMMARY[role]}</p>
              <p className="mt-3 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {KOKONUT_PERMISSIONS.filter((permission) => matrix[permission.id][role]).length} of{" "}
                {KOKONUT_PERMISSIONS.length} permissions
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-xl border border-gray-200 dark:border-[#1F1F23] bg-white dark:bg-zinc-900/70 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Role Matrix</h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Owner access is locked. Toggle any other role to preview a policy change.
              </p>
            </div>
            <button
              type="button"
              onClick={resetMatrix}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset matrix
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th scope="col" className="pb-3 font-medium">Permission</th>
                  {KOKONUT_PERMISSION_ROLES.map((role) => (
                    <th key={role} scope="col" className="pb-3 text-center font-medium">
                      {role}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {KOKONUT_PERMISSIONS.map((permission) => (
                  <tr key={permission.id}>
                    <th scope="row" className="py-3 pr-6 text-left font-medium text-zinc-900 dark:text-zinc-100">
                      <span className="block">{permission.label}</span>
                      <span className="mt-0.5 block text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
                        {permission.description}
                      </span>
                    </th>
                    {KOKONUT_PERMISSION_ROLES.map((role) => {
                      const checked = matrix[permission.id][role];
                      return (
                        <td key={role} className="py-3 text-center">
                          {role === "Owner" ? (
                            <span
                              className="inline-flex h-5 w-9 items-center justify-center rounded-full bg-zinc-200 dark:bg-zinc-700"
                              title="Owner access is always on"
                            >
                              <Lock className="h-3 w-3 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                              <span className="sr-only">Always enabled</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              role="switch"
                              aria-checked={checked}
                              aria-label={`${permission.label} for ${role}`}
                              onClick={() => toggle(permission.id, role)}
                              className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                                checked ? "bg-zinc-900 dark:bg-zinc-100" : "bg-zinc-200 dark:bg-zinc-700"
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 rounded-full bg-white dark:bg-zinc-900 shadow-sm transition-transform ${
                                  checked ? "translate-x-[18px]" : "translate-x-0.5"
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 dark:border-zinc-800 pt-4">
            {saved ? (
              <p role="status" className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Matrix updated for this session.
              </p>
            ) : (
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Changes are local to this preview and reset on reload.
              </p>
            )}
            <Link
              href={KOKONUT_ROUTES.members}
              className="text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
            >
              Review member access
            </Link>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
