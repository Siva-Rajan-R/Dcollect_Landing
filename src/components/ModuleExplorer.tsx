"use client";

import { useState } from "react";
import {
  CheckIcon,
  FormIcon,
  QrIcon,
  InvoiceIcon,
  DocsIcon,
  FolderVaultIcon,
} from "./icons";

interface PillarSpec {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  specTitle: string;
  specRows: { key: string; value: string }[];
  entities: string[];
  Icon: React.ComponentType<{ className?: string }>;
}

const pillars: PillarSpec[] = [
  {
    id: "capture",
    code: "PILLAR 01",
    tabLabel: "Forms & Relational Records",
    title: "Structured Data Capture with Relational Records",
    subtitle: "Public Intake, Validation & Paginated Record Tables",
    description:
      "Design multi-field forms with strict validation rules, file/image uploads, and relational record links. Share public intake URLs externally while storing every response in structured workspace tables.",
    highlights: [
      "10 native field types: text, paragraph, number, email, date, dropdown, checkbox, file, image, and relationship",
      "Enforce required fields, unique value constraints, min/max bounds, and automatic text casing",
      "Control file upload max size and max file count backed by workspace object storage",
      "Inspect paginated submission tables and form-level response analytics in real time",
    ],
    specTitle: "Schema & Field Engine",
    specRows: [
      { key: "Field Types", value: "single_line · relationship · file · image +6" },
      { key: "Validation", value: "required · unique · min/max · text_case" },
      { key: "Intake Mode", value: "Public shareable route + workspace console" },
      { key: "Storage", value: "Paginated MongoDB records + MinIO assets" },
    ],
    entities: ["Forms", "FormFields", "Records", "StorageAssets"],
    Icon: FormIcon,
  },
  {
    id: "routing",
    code: "PILLAR 02",
    tabLabel: "Dynamic QR, Trackable Links & Cards",
    title: "Dynamic QR & Trackable Links with Digital Identity Cards",
    subtitle: "Mutable Physical-to-Digital Routing & Telemetry",
    description:
      "Issue branded QR codes and executive digital business cards managed from one console. Update target URLs, branding geometry, or contact details remotely without reprinting physical tags.",
    highlights: [
      "Dynamic short-ID routing lets teams change destination URLs anytime after printing",
      "Customize QR dot styles, corner shapes, foreground/background colors, and logo overlays",
      "Build digital business cards with front/back imagery, social links, and custom metadata fields",
      "Track scan activity and profile engagement across dedicated QR and Card analytics dashboards",
    ],
    specTitle: "Routing & Identity Parameters",
    specRows: [
      { key: "QR Branding", value: "dots_color · dots_type · corners_type · bg_color" },
      { key: "Resolution", value: "Dynamic short_id redirect service" },
      { key: "Card Fields", value: "VCard contact · LinkedIn/GitHub/X · custom_fields" },
      { key: "Telemetry", value: "Per-tag scan logs & card visitor analytics" },
    ],
    entities: ["QRCodes", "QRBranding", "BusinessCards", "PublicCard"],
    Icon: QrIcon,
  },
  {
    id: "revenue",
    code: "PILLAR 03",
    tabLabel: "Invoicing & Email Automation",
    title: "Multi-Currency Invoicing & Automated Email Campaigns",
    subtitle: "Financial Billing Directly Coupled to Outreach",
    description:
      "Create branded invoices with line-item tax and discount math, then dispatch them individually or through bulk segmented email campaigns with scheduled and recurring delivery.",
    highlights: [
      "Four built-in invoice templates (Modern, Minimal, Corporate, Creative) with custom accent colors",
      "Automatic subtotal, per-line tax rate, per-line discount, shipping, and grand total calculation",
      "Global payment instructions: Bank/Account details, IFSC/SWIFT routing codes, UPI ID, and payment links",
      "Multi-provider email delivery via SMTP, Resend, or SendGrid with CSV/bulk audience import and recurring schedules",
    ],
    specTitle: "Billing & Campaign Pipeline",
    specRows: [
      { key: "Invoice Status", value: "draft · sent · paid · overdue · cancelled" },
      { key: "Mail Providers", value: "SMTP (TLS/SSL) · Resend API · SendGrid" },
      { key: "Attachments", value: "Auto-attach rendered invoices & workspace assets" },
      { key: "Scheduling", value: "Immediate · scheduled · daily/weekly/monthly/yearly" },
    ],
    entities: ["Invoices", "EmailConfigs", "Recipients", "Campaigns"],
    Icon: InvoiceIcon,
  },
  {
    id: "execution",
    code: "PILLAR 04",
    tabLabel: "Docs & Task Tracking",
    title: "Connected Documentation & Cross-Entity Task Tracking",
    subtitle: "Context-Aware Execution Across Every Operational Record",
    description:
      "Keep team SOPs and sprint tasks tightly coupled to operational data. Every task can bind directly to specific forms, QR codes, business cards, folders, documents, and stored assets.",
    highlights: [
      "Hierarchical folder structure for rich-text documentation with inline comment discussions",
      "Task types (feature, bug, milestone, documentation, design) with priorities, checklists, and hour tracking",
      "Cross-entity task linking connects work items directly to forms, QR codes, cards, documents, and assets",
      "Workspace-scoped WebSocket notifications keep assignees synchronized in real time",
    ],
    specTitle: "Execution & Knowledge Graph",
    specRows: [
      { key: "Task Links", value: "Forms · QRs · Cards · Documents · Folders · Assets" },
      { key: "Time Tracking", value: "estimated_hours · actual_hours · time_spent" },
      { key: "Doc Features", value: "Rich text · folder tree · asset embeds · comments" },
      { key: "Live Sync", value: "Real-time WebSocket activity & toast alerts" },
    ],
    entities: ["Documents", "Folders", "Tasks", "WebSockets"],
    Icon: DocsIcon,
  },
  {
    id: "assets",
    code: "PILLAR 05",
    tabLabel: "Assets Management",
    title: "Centralized Assets Management & Access Governance",
    subtitle: "MinIO Object Storage, Auto-Folders & 3-Tier File Permissions",
    description:
      "Manage every file, logo, media asset, and form upload from one structured repository. Organize assets in nested folders with recursive size tracking, inline multi-format previews, bulk ZIP downloads, and cascading permission policies.",
    highlights: [
      "Three-tier access control per folder and file: Public, Workspace Members, or Owner-Only private",
      "Automatic categorization across All, Forms, Business Cards, Docs, and direct User Uploads",
      "Inline previewer for images, PDFs, audio, video, spreadsheets, and code/CSV/JSON/Markdown files",
      "One-click folder ZIP archive export, recursive folder byte stats, and cascading permission updates",
    ],
    specTitle: "Storage & Access Architecture",
    specRows: [
      { key: "Access Levels", value: "public · members (auth) · owner (private)" },
      { key: "Auto-Folders", value: "Forms · Cards · Docs · User Uploads" },
      { key: "Inline Preview", value: "Images · PDF · Video · Audio · Code/CSV" },
      { key: "Object Engine", value: "MinIO S3 bucket + folder .zip streaming" },
    ],
    entities: ["AssetsManager", "Folders", "Attachments", "MinIOBucket"],
    Icon: FolderVaultIcon,
  },
];

export function ModuleExplorer() {
  const [activeId, setActiveId] = useState<string>("capture");
  const active = pillars.find((p) => p.id === activeId) || pillars[0];
  const ActiveIcon = active.Icon;

  return (
    <section id="modules" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-blue-700 block mb-3">
              02 / Platform Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
              Engineered as interconnected primitives, not isolated widgets.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Select a capability pillar below to inspect how DCollect models data, routes physical touchpoints, and automates operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail Selector */}
          <div className="lg:col-span-4 space-y-2.5">
            {pillars.map((pillar) => {
              const isSelected = pillar.id === active.id;
              const Icon = pillar.Icon;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all flex items-start gap-3.5 ${
                    isSelected
                      ? "border-blue-700 bg-blue-50/40 shadow-xs"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      isSelected
                        ? "border-blue-200 bg-blue-700 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider block ${
                        isSelected ? "text-blue-700" : "text-slate-400"
                      }`}
                    >
                      {pillar.code}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 block mt-0.5">
                      {pillar.tabLabel}
                    </span>
                    <span className="text-xs text-slate-500 block mt-0.5 line-clamp-1">
                      {pillar.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Capability Specification Panel */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-slate-50/50 p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-700">
                  <ActiveIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-blue-700 block">
                    {active.code}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                    {active.title}
                  </h3>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {active.entities.map((entity) => (
                  <span
                    key={entity}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-600"
                  >
                    {entity}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[15px] text-slate-600 leading-relaxed">
              {active.description}
            </p>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Capabilities List */}
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 mb-4">
                  Operational Capabilities
                </h4>
                <ul className="space-y-3">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[13.5px] text-slate-700 leading-snug">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                        <CheckIcon className="w-3 h-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technical Specification Matrix */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-col justify-between">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500 mb-4">
                    {active.specTitle}
                  </h4>
                  <dl className="divide-y divide-slate-100">
                    {active.specRows.map((row) => (
                      <div key={row.key} className="py-2.5 first:pt-0 last:pb-0">
                        <dt className="font-mono text-[10.5px] uppercase tracking-wider text-slate-400">
                          {row.key}
                        </dt>
                        <dd className="mt-0.5 text-[13px] font-medium text-slate-800">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
