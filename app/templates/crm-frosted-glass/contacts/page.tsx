"use client";

import { useMemo, useState } from "react";

import { OwnerDot, StageChip } from "../_components/crm-primitives";
import { TemplateChrome } from "../_components/template-chrome";
import { CRM_COLORS, CRM_CONTACTS } from "../_data";
import { mono, serif } from "../_fonts";

export default function ContactsPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return CRM_CONTACTS;
    }
    return CRM_CONTACTS.filter((contact) =>
      [contact.name, contact.company, contact.stage, contact.activity].some((field) =>
        field.toLowerCase().includes(needle),
      ),
    );
  }, [query]);

  return (
    <TemplateChrome active="contacts">
      <div className="px-4 py-6 md:px-7 md:py-8">
        <header
          className="flex flex-wrap items-end justify-between gap-4 border-b pb-4"
          style={{ borderColor: CRM_COLORS.line }}
        >
          <div>
            <h1 className={`${serif.className} text-2xl leading-none md:text-3xl`}>Contacts</h1>
            <p className="mt-2 max-w-xl text-[13px] leading-relaxed opacity-60">
              Every person attached to an open deal. Search by name, company, stage, or the last touch on
              the record.
            </p>
          </div>
          <p className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
            {String(results.length).padStart(2, "0")} / {String(CRM_CONTACTS.length).padStart(2, "0")} shown
          </p>
        </header>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <label
            className="flex flex-1 items-center gap-2 border px-3 py-2 sm:max-w-sm"
            style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
          >
            <span aria-hidden="true" className={`${mono.className} text-[11px] opacity-50`}>
              /
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search contacts"
              aria-label="Search contacts"
              className="w-full bg-transparent text-[13px] outline-none placeholder:opacity-50"
              style={{ color: CRM_COLORS.ink }}
            />
          </label>
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className={`${mono.className} border px-2.5 py-2 text-[10px] uppercase tracking-[0.12em] transition-colors`}
              style={{ borderColor: CRM_COLORS.line, color: CRM_COLORS.ink, opacity: 0.65 }}
            >
              Clear
            </button>
          ) : null}
        </div>

        <section
          aria-label="Contact list"
          className="mt-5 border"
          style={{ borderColor: CRM_COLORS.line, backgroundColor: CRM_COLORS.card }}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className={`${mono.className} text-[10px] uppercase tracking-[0.14em] opacity-50`}>
                  <th className="px-5 py-2.5 font-normal">Contact</th>
                  <th className="px-3 py-2.5 font-normal">Company</th>
                  <th className="px-3 py-2.5 font-normal">Stage</th>
                  <th className="px-3 py-2.5 font-normal">Last activity</th>
                  <th className="px-5 py-2.5 text-right font-normal">Value</th>
                </tr>
              </thead>
              <tbody>
                {results.map((contact) => (
                  <tr
                    key={contact.name}
                    className="border-t transition-colors hover:bg-[#F4F2EC]"
                    style={{ borderColor: CRM_COLORS.line }}
                  >
                    <td className="px-5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <OwnerDot initials={contact.initials} />
                        <span className="text-[13px]">{contact.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 text-[13px] opacity-70">{contact.company}</td>
                    <td className="px-3 py-2.5">
                      <StageChip stage={contact.stage} />
                    </td>
                    <td className="px-3 py-2.5 text-[12px] opacity-60">{contact.activity}</td>
                    <td className={`${mono.className} px-5 py-2.5 text-right text-[12px] tabular-nums`}>
                      {contact.value}
                    </td>
                  </tr>
                ))}
                {results.length === 0 ? (
                  <tr className="border-t" style={{ borderColor: CRM_COLORS.line }}>
                    <td colSpan={5} className="px-5 py-10 text-center">
                      <p className="text-[13px] opacity-70">No contacts match &ldquo;{query}&rdquo;.</p>
                      <button
                        type="button"
                        onClick={() => setQuery("")}
                        className={`${mono.className} mt-3 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em]`}
                        style={{ backgroundColor: CRM_COLORS.green, color: CRM_COLORS.paper }}
                      >
                        Reset search
                      </button>
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </section>

        <p className={`${mono.className} mt-6 text-[10px] uppercase tracking-[0.12em] opacity-40`}>
          Sample data / search runs in the browser
        </p>
      </div>
    </TemplateChrome>
  );
}
