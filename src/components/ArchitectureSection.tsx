import { AccessControlPreview } from "./AccessControlPreview";
import { ShieldIcon, LayersIcon, LinkChainIcon, BoltIcon } from "./icons";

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
                Workspace Security
              </span>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-slate-900">
                Give every team its own space.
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

          <div className="lg:col-span-5">
            <AccessControlPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
