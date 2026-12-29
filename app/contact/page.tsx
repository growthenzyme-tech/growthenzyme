"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import {
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { db } from "@/app/lib/firebase";
import Footer from "@/app/components/sections/Footer";

const SERVICE_OPTIONS = [
  "Performance Marketing",
  "Business Automation",
  "Design Creatives",
  "Search Engine Optimisation (SEO)",
  "Web Design & Development",
  "Video Production & Editing",
  "Full-Funnel Growth Package",
] as const;

function ContactFormSection() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");
  const initialService =
    SERVICE_OPTIONS.find(
      (opt) => opt.toLowerCase() === serviceParam?.toLowerCase()
    ) || SERVICE_OPTIONS[0];

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(initialService);
  const [brief, setBrief] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();
    const cleanBrief = brief.trim();

    if (!cleanName || !cleanEmail || !cleanPhone || !cleanBrief) {
      setError("Please fill in all required fields marked with *.");
      return;
    }

    setSubmitting(true);

    try {
      await addDoc(collection(db, "projectInquiries"), {
        name: cleanName,
        company: company.trim(),
        email: cleanEmail,
        phone: cleanPhone,
        service,
        brief: cleanBrief,
        source: "contact-page",
        status: "new",
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setBrief("");
    } catch (err) {
      console.error("Project inquiry submission error:", err);
      setError(
        "Unable to submit your inquiry right now. Please try again or email contact@growthenzyme.com."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-surface-neutral text-text antialiased">
      <main className="relative overflow-hidden bg-gradient-to-b from-surface-cyan-light/70 via-surface-neutral to-surface-neutral px-4 pt-8 pb-20 sm:px-8 sm:pt-12 sm:pb-24 lg:px-14">
        {/* Soft ambient brand blurs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-surface-cyan/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 -right-24 h-96 w-96 rounded-full bg-brand-blue/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-[820px]">
          {/* Page Intro Eyebrow */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-indigo/15 bg-surface-white px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-indigo shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-brand-lime" aria-hidden="true" />
              Start Your Growth Journey
            </span>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-text-muted sm:text-sm">
              <a
                href="mailto:contact@growthenzyme.com"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-indigo"
              >
                <Mail className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
                contact@growthenzyme.com
              </a>
              <a
                href="tel:+918807457959"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-indigo"
              >
                <Phone className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
                +91 88074 57959
              </a>
            </div>
          </div>

          {/* Main Project Inquiry Card */}
          <section
            aria-labelledby="inquiry-heading"
            className="rounded-[24px] border border-brand-indigo/15 bg-surface-white p-6 shadow-[0_8px_0_var(--brand-blue),0_24px_50px_rgba(39,28,133,0.10)] sm:rounded-[28px] sm:p-10"
          >
            {/* Header matching reference: radio-dot emblem + crisp bold heading */}
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface-blue-light shadow-xs"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-brand-blue ring-2 ring-brand-lime/70" />
              </span>
              <h1
                id="inquiry-heading"
                className="font-heading text-[26px] font-extrabold leading-[1.15] tracking-[-0.03em] text-brand-deep sm:text-[34px]"
              >
                Send Us Your Project Inquiry
              </h1>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 rounded-2xl border border-brand-lime/50 bg-surface-green px-6 py-10 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-lime text-text shadow-sm">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <h2 className="font-heading mt-4 text-2xl font-extrabold text-brand-deep">
                  Inquiry Received!
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-text-muted sm:text-base">
                  Thank you for reaching out to Growth Enzyme. Our team will review your project brief and reply within 24 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="font-instrument mt-6 inline-flex cursor-pointer items-center justify-center rounded-xl bg-brand-blue px-6 py-3 text-sm font-bold text-on-blue shadow-[0_4px_0_var(--brand-indigo)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                {/* Row 1: Name + Company */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-brand-indigo"
                    >
                      Your Name <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      maxLength={120}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      disabled={submitting}
                      placeholder="Your Full Name"
                      className="w-full rounded-[12px] border border-border bg-surface-blue-light/55 px-4 py-3 text-[15px] text-text outline-none transition-all placeholder:text-text-muted/70 focus:border-brand-blue focus:bg-surface-white focus:ring-2 focus:ring-brand-blue/20 disabled:bg-disabled disabled:text-text-muted"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-brand-indigo"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="inquiry-company"
                      type="text"
                      maxLength={120}
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      disabled={submitting}
                      placeholder="Organization Name"
                      className="w-full rounded-[12px] border border-border bg-surface-blue-light/55 px-4 py-3 text-[15px] text-text outline-none transition-all placeholder:text-text-muted/70 focus:border-brand-blue focus:bg-surface-white focus:ring-2 focus:ring-brand-blue/20 disabled:bg-disabled disabled:text-text-muted"
                    />
                  </div>
                </div>

                {/* Row 2: Email + Phone / WhatsApp */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-brand-indigo"
                    >
                      Email Address <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={submitting}
                      placeholder="you@company.com"
                      className="w-full rounded-[12px] border border-border bg-surface-blue-light/55 px-4 py-3 text-[15px] text-text outline-none transition-all placeholder:text-text-muted/70 focus:border-brand-blue focus:bg-surface-white focus:ring-2 focus:ring-brand-blue/20 disabled:bg-disabled disabled:text-text-muted"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-brand-indigo"
                    >
                      Phone / WhatsApp <span className="text-brand-blue">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      maxLength={32}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      disabled={submitting}
                      placeholder="+91 88074 57959"
                      className="w-full rounded-[12px] border border-border bg-surface-blue-light/55 px-4 py-3 text-[15px] text-text outline-none transition-all placeholder:text-text-muted/70 focus:border-brand-blue focus:bg-surface-white focus:ring-2 focus:ring-brand-blue/20 disabled:bg-disabled disabled:text-text-muted"
                    />
                  </div>
                </div>

                {/* Row 3: Primary Service Interest */}
                <div>
                  <label
                    htmlFor="inquiry-service"
                    className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-brand-indigo"
                  >
                    Primary Service Interest
                  </label>
                  <div className="relative">
                    <select
                      id="inquiry-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      disabled={submitting}
                      className="w-full appearance-none rounded-[12px] border border-border bg-surface-blue-light/55 px-4 py-3 pr-10 text-[15px] font-medium text-text outline-none transition-all focus:border-brand-blue focus:bg-surface-white focus:ring-2 focus:ring-brand-blue/20 disabled:bg-disabled disabled:text-text-muted"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-brand-indigo"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Row 4: Project Brief / Objectives */}
                <div>
                  <label
                    htmlFor="inquiry-brief"
                    className="mb-2 block text-[11.5px] font-bold uppercase tracking-[0.08em] text-brand-indigo"
                  >
                    Project Brief / Objectives <span className="text-brand-blue">*</span>
                  </label>
                  <textarea
                    id="inquiry-brief"
                    rows={5}
                    required
                    maxLength={2500}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    disabled={submitting}
                    placeholder="Describe your brand goals, target scope, or growth objectives..."
                    className="w-full resize-y rounded-[12px] border border-border bg-surface-blue-light/55 px-4 py-3 text-[15px] text-text outline-none transition-all placeholder:text-text-muted/70 focus:border-brand-blue focus:bg-surface-white focus:ring-2 focus:ring-brand-blue/20 disabled:bg-disabled disabled:text-text-muted"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-semibold text-error">
                    {error}
                  </p>
                )}

                {/* Row 5: Full-width Submit Button + Helper Caption */}
                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="font-instrument group flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-[12px] bg-brand-blue px-6 py-4 text-[16px] font-extrabold tracking-tight text-on-blue shadow-[0_5px_0_var(--brand-deep)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-indigo hover:shadow-[0_7px_0_var(--brand-deep)] active:translate-y-0.5 active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:bg-disabled disabled:text-text-muted disabled:shadow-none"
                  >
                    {submitting ? (
                      <>
                        <span>Sending Inquiry...</span>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <Send
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>

                  <p className="mt-3.5 text-center text-xs font-medium text-text-muted">
                    We reply within 24 business hours. We use your details only to answer your inquiry.
                  </p>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-surface-neutral" />}>
      <ContactFormSection />
    </Suspense>
  );
}
