"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon, CheckIcon } from "./icons";

const topics = [
  { value: "Book a Demo", label: "Demo", title: "Request a demo", action: "Request demo" },
  { value: "Workspace & Plans", label: "Workspaces & plans", title: "Ask about workspaces and plans", action: "Send enquiry" },
  { value: "General Enquiry", label: "General enquiry", title: "How can we help?", action: "Send enquiry" },
  { value: "Report an Issue", label: "Report an issue", title: "Get help with a DCollect issue", action: "Send issue report" },
];

const issueCategories = ["Account or sign-in issue", "Workspace or permissions issue", "Form or document issue", "Automation or integration issue", "Subscription or billing issue", "Other issue"];

const countries = ["India", "United States", "United Arab Emirates", "United Kingdom", "Singapore", "Malaysia", "Australia", "Canada", "Germany", "Saudi Arabia", "Qatar", "Oman", "Kuwait", "Other Country"];
const labelClass = "mb-1.5 block text-sm font-medium text-slate-800";
const fieldClass = "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 outline-none placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-100 sm:text-sm";
const actionClass = "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-wait disabled:opacity-65";

export function ContactForm({ apiUrl, privacyUrl }: { apiUrl: string; privacyUrl: string }) {
  const [topic, setTopic] = useState(topics[0]);
  const reportingIssue = topic.value === "Report an Issue";
  const [country, setCountry] = useState("India");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState("");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submittedName) heading.current?.focus();
  }, [submittedName]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setError("");

    const values = new FormData(event.currentTarget);
    const value = (field: string) => String(values.get(field) ?? "").trim();
    const issueCategory = value("issue_category");
    if (reportingIssue && (!issueCategories.includes(issueCategory) || !value("message"))) {
      setError("Choose an issue category and describe what happened.");
      return;
    }
    const payload = {
      name: value("name"),
      phone: value("phone"),
      email: value("email").toLowerCase(),
      business_name: value("business_name"),
      country,
      state: country === "India" ? value("state") : "",
      district: value("district"),
      enquiry_type: reportingIssue ? issueCategory : topic.value,
      message: value("message"),
    };
    if (!payload.name || !payload.phone || !payload.email || !payload.district || (country === "India" && !payload.state)) {
      setError("Enter your contact details and location.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(apiUrl + "/contact/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(typeof result?.detail === "string" ? result.detail : "We couldn’t send your enquiry. Please check your details and try again.");
      }
      setSubmittedName(payload.name);
    } catch (cause) {
      setError(cause instanceof Error && !(cause instanceof TypeError)
        ? cause.message
        : "Could not reach DCollect. Please try again or email support.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function reset() {
    setSubmittedName("");
    setError("");
    setTopic(topics[0]);
    setCountry("India");
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <section aria-labelledby="enquiry-title" className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_42px_-28px_rgba(30,64,175,0.3)] sm:p-8 lg:col-start-2 lg:row-start-1 lg:row-span-2">
      {submittedName ? (
        <div className="py-10 sm:py-16">
          <span className="mb-5 grid size-12 place-items-center rounded-full bg-emerald-50 text-emerald-700"><CheckIcon className="size-6" /></span>
          <h2 id="enquiry-title" ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-tight">Enquiry received</h2>
          <p className="mt-3 wrap-anywhere text-slate-600">Thanks, {submittedName}. Our team will follow up by email or phone.</p>
          <button type="button" onClick={reset} className={"mt-6 " + actionClass}>Send another enquiry <ArrowRightIcon /></button>
        </div>
      ) : (
        <form onSubmit={submit} aria-busy={isSubmitting}>
          <fieldset disabled={isSubmitting} className="min-w-0 space-y-5">
            <div>
              <h2 id="enquiry-title" ref={heading} tabIndex={-1} className="text-3xl font-semibold leading-tight tracking-tight">{topic.title}</h2>
              <p className="mt-1 text-sm text-slate-600">Tell us how to reach you and what you’d like help with.</p>
            </div>

            <fieldset className="min-w-0">
              <legend className={labelClass}>What can we help you with?</legend>
              <div className="grid grid-cols-2 gap-1 rounded-xl bg-blue-50/70 p-1">
                {topics.map((item) => (
                  <label key={item.value} className="relative min-w-0 cursor-pointer">
                    <input type="radio" name="enquiry_type" value={item.value} checked={topic === item} onChange={() => setTopic(item)} className="peer sr-only" />
                    <span className="flex min-h-11 items-center justify-center rounded-lg border border-transparent px-1.5 py-2 text-center text-xs font-medium leading-tight text-slate-700 hover:bg-white/60 peer-checked:border-blue-200 peer-checked:bg-white peer-checked:text-blue-800 peer-focus-visible:outline-2 peer-focus-visible:outline-blue-700 sm:text-sm">
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {reportingIssue && <div>
              <label htmlFor="contact-issue" className={labelClass}>Issue category *</label>
              <select id="contact-issue" name="issue_category" required defaultValue="" className={fieldClass}>
                <option value="" disabled>Select an issue category</option>
                {issueCategories.map(category => <option key={category}>{category}</option>)}
              </select>
            </div>}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>Full name *</label>
                <input id="contact-name" name="name" autoComplete="name" maxLength={150} required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-phone" className={labelClass}>Phone number *</label>
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>Work email *</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required className={fieldClass} />
              </div>
              <div>
                <label htmlFor="contact-company" className={labelClass}>Company <span className="font-normal text-slate-500">(optional)</span></label>
                <input id="contact-company" name="business_name" autoComplete="organization" maxLength={150} className={fieldClass} />
              </div>
            </div>

            <fieldset className="min-w-0 border-t border-slate-200 pt-4">
              <legend className="pr-3 text-sm font-semibold">Business location</legend>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <div>
                  <label htmlFor="contact-country" className={labelClass}>Country</label>
                  <select id="contact-country" name="country" autoComplete="country-name" className={fieldClass} value={country} onChange={event => setCountry(event.target.value)}>
                    {countries.map(item => <option key={item}>{item}</option>)}
                  </select>
                </div>
                {country === "India" && (
                  <div>
                    <label htmlFor="contact-state" className={labelClass}>State *</label>
                    <input id="contact-state" name="state" autoComplete="address-level1" maxLength={100} required className={fieldClass} />
                  </div>
                )}
                <div className={country === "India" ? "sm:col-span-2 xl:col-span-1" : "xl:col-span-2"}>
                  <label htmlFor="contact-district" className={labelClass}>{country === "India" ? "District or city *" : "City or region *"}</label>
                  <input key={country} id="contact-district" name="district" autoComplete="address-level2" maxLength={150} required className={fieldClass} />
                </div>
              </div>
            </fieldset>

            <div>
              <label htmlFor="contact-message" className={labelClass}>{reportingIssue ? "Describe the issue *" : <>What would you like us to know? <span className="font-normal text-slate-500">(optional)</span></>}</label>
              <textarea id="contact-message" name="message" rows={3} maxLength={3000} required={reportingIssue} placeholder={reportingIssue ? "What were you trying to do, and what happened?" : "Tell us what your team would like to manage in DCollect."} className={fieldClass + " resize-y"} />
            </div>
            {error && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p>}

            <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 min-[480px]:flex-row min-[480px]:items-center min-[480px]:justify-between">
              <button type="submit" className={actionClass}>{isSubmitting ? "Sending enquiry…" : topic.action}{!isSubmitting && <ArrowRightIcon />}</button>
              <a href={privacyUrl} className="self-center text-sm text-slate-600 underline underline-offset-4 hover:text-blue-700">Privacy Policy</a>
            </div>
          </fieldset>
        </form>
      )}
    </section>
  );
}
