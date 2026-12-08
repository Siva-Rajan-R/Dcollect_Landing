import Link from "next/link";
import { AntigravityField } from "./AntigravityField";
import { DCollectLogo } from "./BrandLogo";
import { ArrowRightIcon } from "./icons";

interface FooterProps {
  appUrl: string;
}

export function Footer({ appUrl }: FooterProps) {
  return (
    <>
      {/* Editorial Light-Mode CTA Band */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-50/60 py-20 lg:py-24">
        <AntigravityField />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.025em] text-slate-900">
            Get your first workflow moving.
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Open a workspace in under a minute. Start with a form, a trackable QR code, a digital card, or an invoice.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={`${appUrl}/register`}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
            >
              <span>Create free workspace</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href={`${appUrl}/login`}
              className="inline-flex h-11 w-full sm:w-auto items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
            >
              Sign in to console
            </Link>
          </div>
        </div>
      </section>

      {/* Structured Light-Mode Footer */}
      <footer className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 border-b border-slate-200 pb-12 sm:grid-cols-4 lg:grid-cols-6">
            <div className="col-span-full lg:col-span-2">
              <div className="mb-3.5">
                <DCollectLogo size="sm" />
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
                Unified workspace operations platform for structured forms, dynamic QR & trackable links, digital business cards, invoicing, email automation, assets management, documentation, and tasks.
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Platform
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href="#platform" className="hover:text-slate-900">Overview</a></li>
                <li><a href="#modules" className="hover:text-slate-900">Forms & Records</a></li>
                <li><a href="#modules" className="hover:text-slate-900">Dynamic QR & Trackable Links</a></li>
                <li><a href="#modules" className="hover:text-slate-900">Invoicing & Email</a></li>
                <li><a href="#modules" className="hover:text-slate-900">Assets Management</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Solutions
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href="#use-cases" className="hover:text-slate-900">Field & Asset Ops</a></li>
                <li><a href="#use-cases" className="hover:text-slate-900">B2B Billing Flows</a></li>
                <li><a href="#use-cases" className="hover:text-slate-900">Executive Networking</a></li>
                <li><a href="#architecture" className="hover:text-slate-900">RBAC & Isolation</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Workspace
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><Link href={`${appUrl}/login`} className="hover:text-slate-900">Sign In</Link></li>
                <li><Link href={`${appUrl}/register`} className="hover:text-slate-900">Create Account</Link></li>
                <li><a href="#early-access" className="hover:text-slate-900">Early Access</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-900 mb-3.5">
                Company
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li><a href={`${appUrl}/privacy`} className="hover:text-slate-900">Privacy Policy</a></li>
                <li><a href={`${appUrl}/account-deletion`} className="hover:text-slate-900">Account Deletion</a></li>
                <li><a href={`${appUrl}/terms`} className="hover:text-slate-900">Terms of Service</a></li>
                <li><a href="#faq" className="hover:text-slate-900">Technical FAQ</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} DCollect ·{" "}
              <a
                href="https://debuggerstechnologies.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-700 hover:text-slate-900 hover:underline focus-visible:underline"
              >
                Debuggers Technologies
              </a>
              . All rights reserved.
            </p>
            <nav aria-label="Legal and security" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a href={`${appUrl}/terms`} className="hover:text-slate-900">Terms</a>
              <a href={`${appUrl}/privacy`} className="hover:text-slate-900">Privacy</a>
              <a href={`${appUrl}/account-deletion`} className="hover:text-slate-900">Account Deletion</a>
              <a href="#architecture" className="hover:text-slate-900">Security</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
