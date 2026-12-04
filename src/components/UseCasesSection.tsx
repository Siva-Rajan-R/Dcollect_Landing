import { QrIcon, InvoiceIcon, CardIdIcon, LayersIcon } from "./icons";

const deployments = [
  {
    sector: "Field Operations & Asset Lifecycle",
    headline: "Bind physical hardware to live inspection records and maintenance tasks.",
    description:
      "Attach branded QR tags to machinery, IT equipment, or facility checkpoints. Field staff scan the tag to open a structured inspection form, upload photo proof into auto-organized Assets Management folders, and trigger linked repair tasks.",
    stack: ["Dynamic QR & Trackable Links", "Forms & File Fields", "Assets Management", "Task Tracker"],
    Icon: QrIcon,
  },
  {
    sector: "B2B Billing & Client Communications",
    headline: "Issue multi-currency invoices and automate client follow-up campaigns.",
    description:
      "Generate itemized invoices with localized tax rates, bank/SWIFT/UPI routing, and custom branding. Attach them directly inside segmented email campaigns routed through your configured SMTP, Resend, or SendGrid sender.",
    stack: ["Sales & Invoicing", "Email Automation", "Audience Segments", "Recurring Sends"],
    Icon: InvoiceIcon,
  },
  {
    sector: "Executive Networking & Lead Capture",
    headline: "Equip distributed teams with live digital business cards and intake funnels.",
    description:
      "Deploy shareable business profile cards with custom fields and social links. Route prospects straight from a card visit into public lead-capture forms and track engagement on the Card Analytics dashboard.",
    stack: ["Business Cards", "Public Forms", "Visitor Analytics", "Email Campaigns"],
    Icon: CardIdIcon,
  },
  {
    sector: "Agencies & Multi-Department Enterprises",
    headline: "Run each client or business unit inside its own permission-locked workspace.",
    description:
      "Provision isolated workspaces per client or department, invite collaborators with 7-tier RBAC and per-service permissions, govern shared media with public/members/owner asset folders, and export project bundles as ZIP archives.",
    stack: ["Isolated Workspaces", "7-Tier RBAC", "Assets & ZIP Export", "Foldered Docs"],
    Icon: LayersIcon,
  },
];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="border-b border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-blue-700 block mb-3">
            04 / Industry Deployments
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
            Designed for teams bridging physical operations and digital records.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {deployments.map((item) => {
            const Icon = item.Icon;
            return (
              <div
                key={item.sector}
                className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-700">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                      {item.sector}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 mb-3">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-7">
                    {item.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100 flex flex-wrap gap-2">
                  {item.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
