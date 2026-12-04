import { ShieldIcon, LayersIcon, LinkChainIcon, BoltIcon } from "./icons";

const roles = [
  { role: "Owner", scope: "Full workspace ownership, billing & lifecycle control" },
  { role: "Admin", scope: "Member management, workspace settings & all modules" },
  { role: "Manager", scope: "Operational oversight across forms, invoices & tasks" },
  { role: "Editor", scope: "Create and modify workspace records, docs & templates" },
  { role: "Contributor", scope: "Submit data, update assigned tasks & add comments" },
  { role: "Viewer", scope: "Read-only inspection of analytics and records" },
  { role: "Guest", scope: "Scoped external participation via workspace invites" },
];

const architecturePillars = [
  {
    title: "Strict Multi-Tenant Isolation",
    desc: "Separate departments, subsidiaries, or client engagements into isolated workspaces with dedicated records, assets, and member rosters.",
    Icon: LayersIcon,
  },
  {
    title: "Per-Service Permission Overrides",
    desc: "Beyond the 7 workspace roles, configure granular service_permissions maps to restrict or grant access per module.",
    Icon: ShieldIcon,
  },
  {
    title: "DAuth SSO & JWT Federation",
    desc: "Authenticate teams via branded Debuggers DAuth SSO token exchange or standard password-based JWT sessions.",
    Icon: LinkChainIcon,
  },
  {
    title: "Real-Time WebSocket Event Bus",
    desc: "Workspace-scoped WebSocket channels broadcast live notifications, assignments, and operational alerts instantaneously.",
    Icon: BoltIcon,
  },
];

export function ArchitectureSection() {
  return (
    <section id="architecture" className="border-b border-slate-200 bg-slate-50/70 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Security & Infrastructure Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-blue-700 block mb-3">
                03 / Governance & Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
                Built for multi-team boundaries and audit-ready operations.
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
                Every API endpoint, WebSocket stream, and object storage bucket in DCollect is scoped by workspace ID and validated against role and service-level policies.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {architecturePillars.map((item) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-700">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 7-Tier RBAC Matrix Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs">
              <div className="border-b border-slate-200 bg-slate-50/90 px-5 py-4 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-slate-500 block">
                    Access Control Matrix
                  </span>
                  <h3 className="text-sm font-semibold text-slate-900">
                    7 Workspace Roles + Module Overrides
                  </h3>
                </div>
                <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10.5px] font-medium text-blue-700">
                  RBAC
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {roles.map((item, idx) => (
                  <div
                    key={item.role}
                    className="px-5 py-3.5 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-[10.5px] text-slate-400 w-5 shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-slate-900">
                          {item.role}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {item.scope}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 bg-slate-50/70 px-5 py-3 text-[11.5px] text-slate-500 flex items-center justify-between">
                <span>Backed by FastAPI, MongoDB, Redis & MinIO</span>
                <span className="font-mono text-slate-700">TLS 1.3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
