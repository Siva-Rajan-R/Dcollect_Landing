"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { DCollectLogo } from "./BrandLogo";
import {
  ArrowRightIcon,
  BoltIcon,
  CloseIcon,
  GridMoreIcon,
  LayersIcon,
  LinkChainIcon,
  ShieldIcon,
  TaskIcon,
} from "./icons";

interface NavbarProps {
  appUrl: string;
}

const navLinks = [
  { label: "Platform", href: "#platform", Icon: LayersIcon },
  { label: "Modules", href: "#modules", Icon: LinkChainIcon },
  { label: "Architecture", href: "#architecture", Icon: ShieldIcon },
  { label: "Use Cases", href: "#use-cases", Icon: TaskIcon },
  { label: "Early Access", href: "#early-access", Icon: BoltIcon },
];

export function Navbar({ appUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const mobileMoreRef = useRef<HTMLDivElement>(null);
  const moreButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = navLinks.flatMap(({ href }) => {
      const section = document.getElementById(href.slice(1));
      return section ? [section] : [];
    });
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;
      const header = headerRef.current;
      if (!header) return;

      // Activate the section once it reaches the reading area below the sticky header.
      const activationY = Math.min(
        window.innerHeight - 1,
        header.getBoundingClientRect().bottom + Math.min(160, window.innerHeight * 0.2),
      );
      const active = sections.find((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= activationY && bottom > activationY;
      });
      setActiveSection(active ? `#${active.id}` : null);
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    const main = sections[0]?.parentElement;
    if (main) resizeObserver.observe(main);
    if (headerRef.current) resizeObserver.observe(headerRef.current);
    sections.forEach((section) => resizeObserver.observe(section));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    scheduleUpdate();

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !mobileMoreRef.current?.contains(event.target)) {
        setMobileOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        moreButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsidePress);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePress);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-center px-4 sm:px-6 md:justify-between lg:px-8">
          <a href="#" className="flex items-center group">
            <DCollectLogo />
          </a>

          <nav aria-label="Landing page" className="hidden md:flex items-center gap-5 lg:gap-8 text-[13.5px] font-medium text-slate-600">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={activeSection === item.href ? "location" : undefined}
                className="flex h-16 items-center whitespace-nowrap transition-colors hover:text-slate-900 aria-[current=location]:text-blue-700 aria-[current=location]:underline aria-[current=location]:decoration-2 aria-[current=location]:underline-offset-8"
              >
                {item.label}
              </a>
            ))}
            <Link href="/contact" className="flex h-16 items-center transition-colors hover:text-blue-700">Contact</Link>
          </nav>

          <div className="hidden md:flex shrink-0 items-center gap-3">
            <Link
              href={`${appUrl}/signin`}
              className="px-3.5 py-2 text-[13.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href={`${appUrl}/signin`}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-[13.5px] font-medium text-white shadow-xs hover:bg-blue-800 transition-colors"
            >
              <span>Get started</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <div ref={mobileMoreRef} className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-50 md:hidden">
        <button
          ref={moreButtonRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2.5 text-sm font-medium text-slate-900 shadow-lg backdrop-blur-md transition-colors hover:border-blue-700"
          aria-expanded={mobileOpen}
          aria-controls="mobile-landing-nav"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-blue-700">
            {mobileOpen ? <CloseIcon className="h-3.5 w-3.5" /> : <GridMoreIcon className="h-3.5 w-3.5" />}
          </span>
          <span>More</span>
        </button>

        <div id="mobile-landing-nav" hidden={!mobileOpen} className="absolute right-0 bottom-full mb-3 max-h-[calc(100dvh-9rem)] w-64 max-w-[calc(100vw-2rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl backdrop-blur-md">
          <nav aria-label="Landing page" className="flex flex-col gap-1">
            {navLinks.map(({ href, label, Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                aria-current={activeSection === href ? "location" : undefined}
                className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 aria-[current=location]:text-blue-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-blue-100 bg-blue-50 text-blue-700">
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="underline-offset-4 group-aria-[current=location]:underline">{label}</span>
              </a>
            ))}
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50">Contact</Link>
          </nav>
          <div className="mt-2.5 grid grid-cols-2 gap-2 border-t border-slate-100 pt-2.5">
            <Link
              href={`${appUrl}/signin`}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center justify-center rounded-lg border border-slate-300 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Sign in
            </Link>
            <Link
              href={`${appUrl}/signin`}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-blue-700 text-sm font-medium text-white hover:bg-blue-800"
            >
              <span>Get started</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
