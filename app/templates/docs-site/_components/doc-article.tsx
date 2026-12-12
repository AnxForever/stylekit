"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Code2, Copy, ExternalLink } from "lucide-react";

import {
  VERSION_BADGE,
  docHref,
  type DocBlock,
  type DocPage,
} from "../_data";
import { useDocVersion } from "./template-chrome";

// ---------------------------------------------------------------------------
// Inline text (backtick-delimited code spans)
// ---------------------------------------------------------------------------

function InlineText({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code key={index} className="px-1.5 py-0.5 bg-gray-100 rounded text-sm font-mono text-gray-800">
            {part}
          </code>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Code block
// ---------------------------------------------------------------------------

interface CodeBlockProps {
  language: string;
  code: string;
  blockId: string;
  copiedId: string | null;
  onCopy: (blockId: string, code: string) => void;
}

function CodeBlock({ language, code, blockId, copiedId, onCopy }: CodeBlockProps) {
  const isCopied = copiedId === blockId;
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden my-5">
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Code2 className="w-3.5 h-3.5" />
          <span>{language}</span>
        </div>
        <button
          type="button"
          onClick={() => onCopy(blockId, code)}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
          aria-label="Copy code"
        >
          {isCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              <span className="text-green-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-sm text-gray-300 overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Block renderer
// ---------------------------------------------------------------------------

const METHOD_COLORS: Record<string, string> = {
  GET: "bg-green-100 text-green-800",
  POST: "bg-blue-100 text-blue-800",
  PATCH: "bg-amber-100 text-amber-800",
  DELETE: "bg-red-100 text-red-800",
};

function DocBlockView({
  block,
  blockId,
  copiedId,
  onCopy,
}: {
  block: DocBlock;
  blockId: string;
  copiedId: string | null;
  onCopy: (blockId: string, code: string) => void;
}) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-gray-600 leading-relaxed mb-4">
          <InlineText text={block.text} />
        </p>
      );
    case "code":
      return (
        <CodeBlock
          language={block.language}
          code={block.code}
          blockId={blockId}
          copiedId={copiedId}
          onCopy={onCopy}
        />
      );
    case "callout":
      return (
        <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 text-sm text-indigo-800 mb-4">
          <strong>{block.title}</strong> {block.text}
        </div>
      );
    case "checklist":
      return (
        <ul className="space-y-2 text-gray-600">
          {block.items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-500 shrink-0" />
              <code className="text-sm font-mono">{item}</code>
            </li>
          ))}
        </ul>
      );
    case "bullets":
      return (
        <ul className="space-y-4 text-gray-600">
          {block.items.map((item) => (
            <li key={item.term} className="flex gap-3">
              <span className="mt-1.5 w-2 h-2 bg-indigo-500 rounded-full shrink-0" />
              <span>
                <strong className="text-gray-900">{item.term}</strong> — {item.text}
              </span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {block.headers.map((header) => (
                  <th key={header} className="text-left px-4 py-3 font-semibold text-gray-700">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {block.rows.map((row) => (
                <tr key={row[0]} className="hover:bg-gray-50 transition-colors">
                  {row.map((cell, index) => (
                    <td
                      key={`${row[0]}-${index}`}
                      className={
                        index === 0
                          ? "px-4 py-3 font-mono text-indigo-700"
                          : "px-4 py-3 text-gray-600"
                      }
                    >
                      <InlineText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "endpoints":
      return (
        <div className="space-y-5">
          {block.items.map((item) => (
            <div
              key={`${item.method}-${item.path}`}
              className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:border-indigo-200 transition-colors"
            >
              <span
                className={`${METHOD_COLORS[item.method] ?? "bg-gray-100 text-gray-700"} text-xs font-bold px-2.5 py-1 rounded-md font-mono shrink-0 mt-0.5`}
              >
                {item.method}
              </span>
              <div>
                <code className="text-sm font-mono text-gray-900">{item.path}</code>
                <p className="text-sm text-gray-500 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      );
    case "cards":
      return (
        <div className="grid sm:grid-cols-2 gap-4">
          {block.items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="p-4 border border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50/40 transition-all group"
            >
              <h3 className="font-semibold mb-1 group-hover:text-indigo-700 flex items-center gap-1.5">
                {item.title}
                <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-sm text-gray-500">{item.description}</p>
            </Link>
          ))}
        </div>
      );
  }
}

// ---------------------------------------------------------------------------
// Article
// ---------------------------------------------------------------------------

export interface DocArticleProps {
  doc: DocPage;
  prev?: DocPage;
  next?: DocPage;
}

export function DocArticle({ doc, prev, next }: DocArticleProps) {
  const { version } = useDocVersion();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState("");

  const handleCopy = useCallback((blockId: string, code: string) => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopiedId(blockId);
    setTimeout(() => setCopiedId(null), 2000);
  }, []);

  return (
    <>
      <main className="flex-1 min-w-0 px-6 md:px-10 lg:px-16 py-10">
        <div className="max-w-3xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-8" aria-label="Breadcrumb">
            <span>Docs</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span>{doc.section}</span>
            <ChevronRight className="w-3.5 h-3.5 shrink-0" />
            <span className="text-gray-700 font-medium">{doc.title}</span>

            {/* Version badge inline */}
            <span
              className={`ml-2 text-xs font-medium px-2 py-0.5 rounded-full border ${VERSION_BADGE[version]}`}
            >
              {version}
            </span>
          </nav>

          {/* Page header */}
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 mb-4">{doc.title}</h1>
          <p className="text-lg text-gray-500 mb-10 leading-relaxed">{doc.description}</p>

          {/* Page content */}
          {doc.sections.map((section) => (
            <section key={section.id} id={section.id} className="mb-12">
              {section.level === 3 ? (
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{section.heading}</h3>
              ) : (
                <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                  {section.heading}
                </h2>
              )}
              {section.blocks.map((block, index) => (
                <DocBlockView
                  key={`${section.id}-${index}`}
                  block={block}
                  blockId={`${doc.slug}-${section.id}-${index}`}
                  copiedId={copiedId}
                  onCopy={handleCopy}
                />
              ))}
            </section>
          ))}

          {/* Pagination */}
          <div className="flex items-center justify-between pt-8 mt-4 border-t border-gray-100">
            {prev ? (
              <Link
                href={docHref(prev.slug)}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-700 transition-colors group"
              >
                <ChevronRight className="w-4 h-4 rotate-180 group-hover:-translate-x-0.5 transition-transform" />
                <span>
                  <span className="block text-xs text-gray-400 mb-0.5">Previous</span>
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                href={docHref(next.slug)}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-indigo-700 transition-colors group text-right"
              >
                <span>
                  <span className="block text-xs text-gray-400 mb-0.5">Next</span>
                  {next.title}
                </span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>

      {/* Table of Contents */}
      <aside className="hidden xl:block w-56 shrink-0">
        <div className="sticky top-14 pt-10 pr-6">
          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">On this page</h4>
          {doc.toc.length > 0 ? (
            <ul className="space-y-1.5 text-sm border-l border-gray-200">
              {doc.toc.map((entry) => {
                const isActive = activeSection === entry.id;
                return (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      onClick={(event) => {
                        event.preventDefault();
                        setActiveSection(entry.id);
                        document.getElementById(entry.id)?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`block pl-4 py-0.5 transition-colors -ml-px ${
                        isActive
                          ? "border-l-2 border-indigo-500 text-indigo-700 font-medium"
                          : "text-gray-400 hover:text-gray-700"
                      }`}
                    >
                      {entry.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-xs text-gray-300 pl-4">No headings</p>
          )}
        </div>
      </aside>
    </>
  );
}
