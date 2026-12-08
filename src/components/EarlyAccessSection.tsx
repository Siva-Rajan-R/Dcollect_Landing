"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AntigravityField } from "./AntigravityField";
import {
  ArrowRightIcon,
  FormIcon,
  QrIcon,
  CardIdIcon,
  InvoiceIcon,
  MailIcon,
  FolderVaultIcon,
  DocsIcon,
  ShieldIcon,
} from "./icons";

interface EarlyAccessSectionProps {
  appUrl: string;
}

const unlockedModules = [
  {
    name: "Dynamic Forms & Records",
    detail: "10 field types incl. relational links & public intake",
    Icon: FormIcon,
  },
  {
    name: "Dynamic QR & Trackable Links",
    detail: "Mutable short-ID routing, branding & scan telemetry",
    Icon: QrIcon,
  },
  {
    name: "Digital Business Cards",
    detail: "Shareable VCard profiles, custom fields & analytics",
    Icon: CardIdIcon,
  },
  {
    name: "Sales & Invoicing",
    detail: "4 templates, multi-currency tax & Bank/SWIFT/UPI",
    Icon: InvoiceIcon,
  },
  {
    name: "Email Automation",
    detail: "SMTP, Resend & SendGrid campaigns + scheduling",
    Icon: MailIcon,
  },
  {
    name: "Assets Management",
    detail: "MinIO vault, 3-tier access & folder .zip exports",
    Icon: FolderVaultIcon,
  },
  {
    name: "Docs & Task Tracking",
    detail: "Foldered notes, comments & cross-linked sprints",
    Icon: DocsIcon,
  },
  {
    name: "7-Tier RBAC & DAuth SSO",
    detail: "Per-service permissions & live WebSocket sync",
    Icon: ShieldIcon,
  },
];

export function EarlyAccessSection({ appUrl }: EarlyAccessSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [seatCount, setSeatCount] = useState(100);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;
    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setSeatCount(Math.round(eased * 100));
      if (progress < 1) {
        raf = window.requestAnimationFrame(step);
      }
    };

    raf = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(raf);
  }, [hasEntered]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % unlockedModules.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      ref={sectionRef}
      id="early-access"
      className="relative overflow-hidden border-b border-slate-200 bg-slate-50/60 py-20 lg:py-28"
    >
      <AntigravityField />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] text-slate-900 leading-[1.1]">
            Start free with{" "}
            <span className="text-blue-700">all eight tools.</span>
          </h2>

          <p className="text-base text-slate-600 leading-relaxed">
            The first 100 organizations get every DCollect module free in their own workspace during the launch window.
          </p>
        </div>

        {/* Centered Structured Showcase */}
        <div className="rounded-2xl border border-slate-200 bg-white/95 backdrop-blur-xs shadow-[0_14px_40px_-18px_rgba(15,23,42,0.12)] overflow-hidden">
          {/* Symmetrical 3-Column Metrics Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-b border-slate-200 bg-slate-50/70 text-center">
            <div className="px-6 py-5">
              <div className="text-2xl sm:text-3xl font-semibold text-blue-700 tabular-nums">
                {seatCount}
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Founding Customer Slots
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="text-2xl sm:text-3xl font-semibold text-slate-900">
                $0 <span className="text-sm font-medium text-slate-500">/ month</span>
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Launch Window Access
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="text-2xl sm:text-3xl font-semibold text-slate-900">
                8 / 8
              </div>
              <div className="mt-1 text-xs font-medium text-slate-500 uppercase tracking-wider">
                Workspace Modules Included
              </div>
            </div>
          </div>

          {/* Structured 2-Column Interactive Module Grid */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:grid-rows-4 border-b border-slate-200"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {unlockedModules.map((mod, idx) => {
              const Icon = mod.Icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={mod.name}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-4 px-6 py-4 text-left border-b border-slate-100 md:odd:border-r md:odd:border-slate-100 last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 transition-colors duration-300 ${
                    isActive ? "bg-blue-50/60" : "bg-white hover:bg-slate-50/70"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 ${
                      isActive
                        ? "border-blue-200 bg-blue-700 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-sm font-semibold text-slate-900 truncate block">
                      {mod.name}
                    </span>
                    <p className="text-xs text-slate-500 truncate mt-0.5">
                      {mod.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Centered CTA Footer */}
          <div className="px-6 py-7 bg-white flex flex-col items-center text-center gap-2.5">
            <Link
              href={`${appUrl}/register`}
              className="group relative overflow-hidden inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-blue-700 px-7 text-sm font-medium text-white shadow-xs hover:bg-blue-800 transition-colors"
            >
              <span className="relative z-10">Claim free early access</span>
              <ArrowRightIcon className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              <span className="pointer-events-none absolute inset-y-0 w-12 bg-white/20 animate-sheen" />
            </Link>
            <p className="text-xs text-slate-500">
              <a href={`${appUrl}/terms`} className="underline underline-offset-2 hover:text-slate-900">Terms and conditions</a> apply.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
