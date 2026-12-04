"use client";

import { useState } from "react";
import { ChevronDownIcon } from "./icons";

const faqs = [
  {
    q: "How does DCollect unify forms, QR codes, invoicing, and tasks?",
    a: "Every resource inside DCollect belongs to a shared workspace graph. Tasks can link directly to forms, QR codes, business cards, folders, documents, and assets. Invoices can be attached directly inside email automation campaigns without exporting or re-uploading files.",
  },
  {
    q: "Can we update a QR code destination after it has been printed?",
    a: "Yes. Every QR code resolves through a dynamic short-ID route. You can update the target URL or customize QR dot and corner styling in the console at any time while preserving the printed physical code and historical scan telemetry.",
  },
  {
    q: "Which email providers and invoice currencies are supported?",
    a: "DCollect supports custom SMTP servers (TLS/SSL), Resend, and SendGrid sender configurations. The invoicing engine supports configurable currencies and symbols, per-line tax and discount rates, four layout templates, and Bank, IFSC/SWIFT, or UPI payment blocks.",
  },
  {
    q: "How does workspace isolation and role-based access control work?",
    a: "Each workspace isolates its own forms, records, QR codes, cards, invoices, email campaigns, documents, tasks, and MinIO storage objects. Members are assigned one of seven roles (Owner, Admin, Manager, Editor, Contributor, Viewer, Guest), with optional per-service permission overrides.",
  },
  {
    q: "How does Assets Management handle folders, previews, and access control?",
    a: "Assets Management runs on isolated MinIO S3-compatible storage with nested folders and automatic categorization for Forms, Business Cards, Docs, and User Uploads. You can preview images, PDFs, audio, video, and code/CSV files inline, export entire folders as .zip archives, and enforce Public, Workspace Members, or Owner-Only access levels.",
  },
  {
    q: "Does DCollect support single sign-on and real-time collaboration?",
    a: "Yes. DCollect integrates with Debuggers DAuth for branded SSO authentication alongside standard credentials, and maintains workspace-scoped WebSocket connections for instant notifications and activity updates.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-blue-700 block mb-3">
              06 / FAQ
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-slate-900">
              Technical & operational questions.
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              Clear answers on workspace isolation, routing, billing integrations, and access policies.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left hover:text-blue-700 transition-colors"
                  >
                    <span className="text-[15px] font-semibold text-slate-900">
                      {item.q}
                    </span>
                    <ChevronDownIcon
                      className={`w-4 h-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-blue-700" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
