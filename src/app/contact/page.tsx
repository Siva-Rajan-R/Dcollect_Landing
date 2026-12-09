import type { Metadata } from "next";
import Link from "next/link";
import { DCollectLogo } from "@/components/BrandLogo";
import { ContactForm } from "@/components/ContactForm";
import { ArrowRightIcon, MailIcon } from "@/components/icons";
import { appUrl } from "../app-url";

export const metadata: Metadata = {
  title: "Contact DCollect | Demos, Plans & Support",
  description: "Book a DCollect walkthrough, ask about workspace plans, or get in touch with the support team.",
};

const rawApiUrl = (process.env.NEXT_PUBLIC_API_URL || "https://api.dcollect.debuggerstechnologies.com/api/v1").replace(/\/+$/, "");
const apiUrl = rawApiUrl.endsWith("/api/v1") ? rawApiUrl : `${rawApiUrl}/api/v1`;

export default function ContactPage() {
  return (
    <div className="flex flex-1 flex-col bg-[#f5f8fc] text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-7 lg:px-10">
          <Link href="/" aria-label="DCollect home"><DCollectLogo /></Link>
          <div className="flex items-center gap-3 sm:gap-5">
            <a href={appUrl + "/signin"} className="text-sm font-medium text-slate-700 hover:text-blue-800">Sign in</a>
            <a href={appUrl + "/signin"} className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-blue-700 px-3 text-sm font-medium text-white hover:bg-blue-800 sm:px-4">
              Get started <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-7xl items-start gap-8 px-4 pb-12 pt-9 sm:px-7 sm:py-14 lg:grid-cols-[minmax(0,0.83fr)_minmax(0,1.17fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-9 lg:px-10 lg:py-16 xl:gap-x-24">
        <div className="lg:col-start-1 lg:row-start-1 lg:pt-6">
          <p className="mb-4 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-blue-800">
            <span aria-hidden="true" className="h-px w-6 bg-blue-700" /> Contact &amp; demos
          </p>
          <h1 className="text-[clamp(2.5rem,5.4vw,4.65rem)] font-semibold leading-[0.99] tracking-[-0.035em]">
            Let’s talk about <span className="block text-blue-700">your workspace.</span>
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
            Book a walkthrough for your team, ask about workspace plans, or get help setting up forms, documents, and automations.
          </p>
        </div>

        <ContactForm apiUrl={apiUrl} privacyUrl={appUrl + "/privacy"} />

        <aside aria-labelledby="direct-contact" className="min-w-0 lg:col-start-1 lg:row-start-2">
          <h2 id="direct-contact" className="text-lg font-semibold">Prefer to reach us directly?</h2>
          <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
            <a href="mailto:debuggerstechs@gmail.com" className="group flex items-center gap-3.5 py-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-800"><MailIcon className="size-[18px]" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold">Email our team</span>
                <span className="block wrap-anywhere text-sm text-slate-600 group-hover:text-blue-800">debuggerstechs@gmail.com</span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0 text-blue-800" />
            </a>
            <div className="py-4">
              <h3 className="text-sm font-semibold">Call or message us</h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-700">
                <a href="tel:+918248692839" className="hover:text-blue-800 hover:underline">+91 8248692839</a>
                <a href="https://wa.me/918248692839?text=Hi%20DCollect%20Team%2C%20I%20would%20like%20to%20learn%20more%20about%20DCollect." target="_blank" rel="noopener noreferrer" className="text-blue-800 hover:underline">WhatsApp ↗</a>
              </div>
              <p className="mt-2 text-xs text-slate-600">Monday to Saturday, 9:00 AM–7:00 PM IST</p>
            </div>
          </div>
          <div className="mt-6 border-l-2 border-blue-400 pl-4">
            <h3 className="text-sm font-semibold">What to expect from a demo</h3>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-slate-600">We’ll ask how your team works and walk through the modules that fit your workflow.</p>
          </div>
        </aside>
      </main>
    </div>
  );
}
