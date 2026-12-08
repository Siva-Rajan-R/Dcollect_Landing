import {
  FormIcon,
  QrIcon,
  CardIdIcon,
  InvoiceIcon,
  MailIcon,
  DocsIcon,
  TaskIcon,
  FolderVaultIcon,
} from "./icons";

const modules = [
  {
    title: "Dynamic Forms & Records",
    detail:
      "10 field types including relational links, file uploads, and uniqueness validation with public submission endpoints.",
    replaces: "Replaces standalone form builders",
    Icon: FormIcon,
  },
  {
    title: "Dynamic QR & Trackable Links",
    detail:
      "Short-ID smart redirects with custom dot/corner branding and live scan logs. Update destinations without reprinting.",
    replaces: "Replaces static link & QR tools",
    Icon: QrIcon,
  },
  {
    title: "Digital Business Cards",
    detail:
      "Shareable executive profiles with social links, custom fields, front/back media, and visitor telemetry.",
    replaces: "Replaces VCard microsites",
    Icon: CardIdIcon,
  },
  {
    title: "Sales & Invoicing",
    detail:
      "Four layout templates, multi-currency totals, per-line tax/discounts, and Bank, SWIFT/IFSC, or UPI payment details.",
    replaces: "Replaces standalone billing tools",
    Icon: InvoiceIcon,
  },
  {
    title: "Email Automation",
    detail:
      "Connect SMTP, Resend, or SendGrid. Segment audiences, attach invoices or assets, and schedule recurring runs.",
    replaces: "Replaces fragmented mailers",
    Icon: MailIcon,
  },
  {
    title: "Notes & Documentation",
    detail:
      "Folder-organized rich-text documentation with embedded workspace assets and inline team discussion threads.",
    replaces: "Replaces separate team wikis",
    Icon: DocsIcon,
  },
  {
    title: "Cross-Linked Task Tracker",
    detail:
      "Prioritized sprints, checklists, and time logs linked directly to forms, QR tags, cards, folders, and documents.",
    replaces: "Replaces disconnected task boards",
    Icon: TaskIcon,
  },
  {
    title: "Assets Management",
    detail:
      "MinIO object storage with nested folders, auto-categorization (Forms, Cards, Docs), inline previews, .zip export, and public/members/owner access.",
    replaces: "Replaces scattered cloud drives",
    Icon: FolderVaultIcon,
  },
];

export function ConsolidationStrip() {
  return (
    <section id="platform" className="border-b border-slate-200 bg-slate-50/70 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-blue-700 block mb-3">
            The Platform
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
            Eight tools. One workspace.
          </h2>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Build a form, share it with a QR code, and follow up by email. Keep the invoices, files, and tasks that come next in the same workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 bg-white">
          {modules.map((mod) => {
            const Icon = mod.Icon;
            return (
              <div
                key={mod.title}
                className="border-r border-b border-slate-200 p-6 flex flex-col justify-between hover:bg-slate-50/80 transition-colors"
              >
                <div>
                  <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed">
                    {mod.detail}
                  </p>
                </div>
                <div className="mt-6 pt-3.5 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                  {mod.replaces}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
