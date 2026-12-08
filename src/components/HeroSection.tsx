import Link from "next/link";
import { AntigravityField } from "./AntigravityField";
import { ArrowRightIcon } from "./icons";

interface HeroSectionProps {
  appUrl: string;
}

export function HeroSection({ appUrl }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white min-h-[calc(100svh-4rem)] flex items-center">
      <AntigravityField />
      <div className="relative z-10 w-full mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
        <div className="space-y-7">
          <h1 className="text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-[-0.03em] text-slate-900 leading-[1.06] mx-auto max-w-3xl">
            Capture it. Share it. <span className="text-blue-700">Get it done.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Collect responses, turn scans into trackable clicks, and send invoices from one workspace. Keep your digital cards, follow-up emails, files, docs, and tasks together with role-based access.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 pt-2">
            <Link
              href={`${appUrl}/register`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-medium text-white shadow-xs hover:bg-blue-800 transition-colors"
            >
              <span>Create free workspace</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <a
              href="#modules"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-medium text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors"
            >
              Explore the toolkit
            </a>
          </div>

          <div className="pt-8 mt-4 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { label: "Core Modules", value: "8 Integrated" },
              { label: "Access Control", value: "7-Tier RBAC" },
              { label: "Auth Standard", value: "DAuth SSO" },
              { label: "Sync Engine", value: "WebSocket Live" },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
                  {item.label}
                </div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
