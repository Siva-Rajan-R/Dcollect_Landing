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
              FAQ
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-slate-900">
              How does it all work?
            </h2>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              See how DCollect handles workspace access, link routing, and billing.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 border-t border-b border-slate-200">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const answerId = `faq-answer-${idx + 1}`;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex((current) => current === idx ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left text-slate-900 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 aria-expanded:text-blue-700 motion-safe:transition-colors"
                  >
                    <span className="text-[15px] font-semibold">
                      {item.q}
                    </span>
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 group-hover:border-blue-200 group-hover:text-blue-700 group-aria-expanded:rotate-180 group-aria-expanded:border-blue-200 group-aria-expanded:bg-blue-50 group-aria-expanded:text-blue-700 motion-safe:transition-[rotate,color,background-color,border-color] motion-safe:duration-[280ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]">
                      <ChevronDownIcon className="size-3.5" />
                    </span>
                  </button>
                  <div
                    id={answerId}
                    inert={!isOpen}
                    className={`grid motion-safe:transition-[grid-template-rows] ${
                      isOpen
                        ? "grid-rows-[1fr] motion-safe:duration-[320ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
                        : "grid-rows-[0fr] motion-safe:duration-[260ms] motion-safe:ease-in-out"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className={`pb-5 pr-8 text-sm leading-relaxed text-slate-600 motion-safe:transition-[opacity,translate] ${
                        isOpen
                          ? "translate-y-0 opacity-100 motion-safe:delay-50 motion-safe:duration-[240ms] motion-safe:ease-out"
                          : "-translate-y-1 opacity-0 motion-safe:duration-[160ms] motion-safe:ease-in"
                      }`}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
