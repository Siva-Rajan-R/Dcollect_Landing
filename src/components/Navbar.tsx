"use client";

import { useState } from "react";
import Link from "next/link";
import { DCollectLogo } from "./BrandLogo";
import { ArrowRightIcon, MenuIcon, CloseIcon } from "./icons";

interface NavbarProps {
  appUrl: string;
}

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Modules", href: "#modules" },
  { label: "Architecture", href: "#architecture" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Early Access", href: "#early-access" },
];

export function Navbar({ appUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="#" className="flex items-center group">
          <DCollectLogo />
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-[13.5px] font-medium text-slate-600">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-slate-900 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href={`${appUrl}/login`}
            className="px-3.5 py-2 text-[13.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href={`${appUrl}/register`}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-[13.5px] font-medium text-white shadow-xs hover:bg-blue-800 transition-colors"
          >
            <span>Get started</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-5 space-y-4">
          <nav className="flex flex-col space-y-2.5">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2.5">
            <Link
              href={`${appUrl}/login`}
              onClick={() => setMobileOpen(false)}
              className="flex h-10 items-center justify-center rounded-lg border border-slate-300 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Sign in
            </Link>
            <Link
              href={`${appUrl}/register`}
              onClick={() => setMobileOpen(false)}
              className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-blue-700 text-sm font-medium text-white hover:bg-blue-800"
            >
              <span>Get started</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
