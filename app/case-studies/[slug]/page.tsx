
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import {
  CaseStudy,
  getAllCaseStudies,
  getCaseStudyBySlug,
  INITIAL_CASE_STUDIES,
} from "@/app/lib/case-studies";
import Footer from "@/app/components/sections/Footer";

export async function generateStaticParams() {
  return INITIAL_CASE_STUDIES.map((cs) => ({
    slug: cs.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Case Study Not Found | Growth Enzyme",
    };
  }

  return {
    title: `${study.title} | Growth Enzyme Case Studies`,
    description: study.shortDescription,
    openGraph: {
      title: `${study.client} Case Study | Growth Enzyme`,
      description: study.shortDescription,
      images: [study.coverImage],
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  // Related projects (other case studies)
  const allStudies = await getAllCaseStudies();
  const relatedStudies = allStudies
    .filter((cs) => cs.slug !== study.slug && cs.status === "published")
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-surface-neutral text-text antialiased">
      {/* 1. BREADCRUMBS & TOP NAV */}
      <nav className="border-b border-border bg-surface-white/70 pt-28 pb-4 backdrop-blur-md sm:pt-32">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-5 text-xs font-semibold text-text-muted sm:px-8 lg:px-12">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 transition hover:text-brand-indigo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <ArrowLeft size={14} />
            All Case Studies
          </Link>
          <ChevronRight size={14} className="text-text-muted/50" />
          <span className="text-text-muted">{study.industry}</span>
          <ChevronRight size={14} className="text-text-muted/50" />
          <span className="truncate text-text font-bold">{study.client}</span>
        </div>
      </nav>

      {/* 1. PROJECT HERO */}
      <header className="relative overflow-hidden bg-gradient-to-b from-surface-green via-surface-blue-light to-surface-neutral py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-on-blue">
                <Building2 size={13} className="text-surface-cyan-light" />
                Client: {study.client}
              </span>
              <span className="rounded-full border border-border bg-surface-white px-3 py-1 text-xs font-bold text-text-muted">
                {study.industry}
              </span>
              {study.featured && (
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-lime px-3 py-1 text-xs font-bold uppercase tracking-wider text-text">
                  <Sparkles size={12} /> Featured Project
                </span>
              )}
            </div>

            <h1
              className="font-heading text-3xl font-extrabold tracking-tight text-brand-indigo sm:text-4xl lg:text-5xl leading-tight"
              style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
            >
              {study.title}
            </h1>

            <p className="font-instrument text-base leading-relaxed text-text-muted sm:text-xl">
              {study.shortDescription}
            </p>

            {/* Quick Metrics Banner */}
            {study.metrics && study.metrics.length > 0 && (
              <div className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface-white/90 p-5 shadow-sm sm:grid-cols-3 sm:gap-6">
                {study.metrics.map((metric, i) => (
                  <div key={i}>
                    <p className="font-heading text-2xl font-black text-brand-blue sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-text-muted">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Large Hero Cover Image */}
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-surface-cyan-light shadow-xl">
            <Image
              src={study.coverImage}
              alt=""
              aria-hidden="true"
              fill
              unoptimized
              sizes="100vw"
              className="scale-110 object-cover opacity-30 blur-2xl"
            />
            <Image
              src={study.coverImage}
              alt={study.coverImageAlt || study.title}
              fill
              unoptimized
              priority
              sizes="100vw"
              className="relative z-10 object-contain"
            />
          </div>
        </div>
      </header>

      {/* MAIN CONTENT BODY */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT 8 COLUMNS: DETAILED CASE STUDY SECTIONS */}
          <div className="space-y-14 lg:col-span-8">
            {/* 2. PROJECT OVERVIEW */}
            <section className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo">
                <span className="h-2 w-2 rounded-full bg-brand-lime" />
                Section 01 · Background
              </div>
              <h2
                className="font-heading text-2xl font-bold text-brand-indigo sm:text-3xl"
                style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                Project Overview
              </h2>
              <p className="font-instrument text-base leading-relaxed text-text-muted sm:text-lg">
                {study.projectOverview || study.shortDescription}
              </p>
            </section>

            {/* 3. THE CHALLENGE */}
            <section className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo">
                <span className="h-2 w-2 rounded-full bg-brand-lime" />
                Section 02 · The Challenge
              </div>
              <h2
                className="font-heading text-2xl font-bold text-brand-indigo sm:text-3xl"
                style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                The Challenge
              </h2>
              <div className="rounded-2xl border-l-4 border-brand-blue bg-surface-blue-light p-6 text-base leading-relaxed text-text shadow-sm sm:p-7">
                <p className="font-medium text-lg leading-relaxed">
                  "{study.theChallenge}"
                </p>
              </div>
            </section>

            {/* 4. OUR APPROACH */}
            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo">
                <span className="h-2 w-2 rounded-full bg-brand-lime" />
                Section 03 · Strategy
              </div>
              <h2
                className="font-heading text-2xl font-bold text-brand-indigo sm:text-3xl"
                style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                Our Approach
              </h2>
              <div className="space-y-3.5">
                {study.ourApproach.map((point, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 rounded-2xl border border-border bg-surface-white p-4 shadow-sm transition hover:border-brand-blue"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-surface-cyan-light text-xs font-black text-brand-indigo">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-instrument text-sm font-medium leading-relaxed text-text sm:text-base">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 5. WHAT WE DID & 7. RESULTS BREAKDOWN */}
            <section className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo">
                <span className="h-2 w-2 rounded-full bg-brand-lime" />
                Section 04 · Execution & Outcomes
              </div>
              <h2
                className="font-heading text-2xl font-bold text-brand-indigo sm:text-3xl"
                style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                Results Breakdown
              </h2>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {/* The Ask */}
                <div className="rounded-2xl border border-border bg-surface-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-indigo">
                    <Target size={16} />
                    The Ask
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text font-semibold">
                    {study.theAsk}
                  </p>
                </div>

                {/* What We Did */}
                <div className="rounded-2xl border border-border bg-surface-white p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-indigo">
                    <Layers size={16} />
                    What We Did
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text">
                    {study.whatWeDid}
                  </p>
                </div>

                {/* The Results */}
                <div className="rounded-2xl border border-success bg-surface-green p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-success">
                    <CheckCircle2 size={16} />
                    The Results
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-text font-bold">
                    {study.theResults}
                  </p>
                </div>
              </div>
            </section>

            {/* 8. PROJECT GALLERY */}
            {study.gallery && study.gallery.length > 0 && (
              <section className="space-y-6">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo">
                  <span className="h-2 w-2 rounded-full bg-brand-lime" />
                  Section 05 · Visual Showcase
                </div>
                <h2
                  className="font-heading text-2xl font-bold text-brand-indigo sm:text-3xl"
                  style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
                >
                  Project Gallery
                </h2>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {study.gallery.map((imgUrl, i) => (
                    <div
                      key={i}
                      className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-surface-cyan-light shadow-sm transition-transform hover:scale-[1.02]"
                    >
                      <Image
                        src={imgUrl}
                        alt=""
                        aria-hidden="true"
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="scale-110 object-cover opacity-30 blur-2xl"
                      />
                      <Image
                        src={imgUrl}
                        alt={`${study.client} showcase ${i + 1}`}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="relative z-10 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* RIGHT 4 COLUMNS: SIDEBAR SUMMARY & SERVICES */}
          <aside className="space-y-8 lg:col-span-4">
            {/* Project Summary Card */}
            <div className="sticky top-28 rounded-3xl border border-border bg-surface-white p-6 shadow-sm space-y-6">
              <h3 className="font-heading text-xl font-bold text-brand-indigo">
                Project Details
              </h3>

              <div className="space-y-4 border-t border-border pt-4 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wider text-text-muted">
                    Client
                  </p>
                  <p className="mt-0.5 font-bold text-text">
                    {study.client}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wider text-text-muted">
                    Industry
                  </p>
                  <p className="mt-0.5 font-bold text-text">
                    {study.industry}
                  </p>
                </div>

                {/* 6. SERVICES PROVIDED */}
                <div>
                  <p className="text-xs uppercase tracking-wider text-text-muted mb-2">
                    Services Provided
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {study.servicesProvided.map((service) => (
                      <span
                        key={service}
                        className="rounded-lg bg-surface-cyan-light px-2.5 py-1 text-xs font-semibold text-brand-indigo"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Call to action */}
              <div className="rounded-2xl bg-brand-blue p-5 text-on-blue space-y-3">
                <p className="text-xs uppercase tracking-wider text-on-blue font-bold">
                  Need Similar Results?
                </p>
                <p className="text-sm text-on-blue/90 leading-snug">
                  Let's discuss how we can tailor our strategies for your business.
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-lime py-3 text-xs font-bold text-text shadow-sm transition hover:bg-brand-green hover:text-on-blue active:bg-brand-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-blue"
                >
                  Start a Conversation
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* 9. RELATED PROJECTS */}
        {relatedStudies.length > 0 && (
          <section className="mt-20 border-t border-border pt-16">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-indigo">
                  <TrendingUp size={14} />
                  More Case Studies
                </div>
                <h2
                  className="font-heading mt-2 text-2xl font-bold text-brand-indigo sm:text-3xl"
                  style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
                >
                  Related Client Success Stories
                </h2>
              </div>
              <Link
                href="/case-studies"
                className="group inline-flex items-center gap-2 text-sm font-bold text-brand-indigo hover:text-brand-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                View All Case Studies
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedStudies.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/case-studies/${rel.slug}`}
                  className="group overflow-hidden rounded-2xl border border-border bg-surface-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-cyan-light">
                    <Image
                      src={rel.coverImage}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3">
                      <span className="rounded-full bg-surface-white/95 px-2.5 py-0.5 text-[10px] font-bold text-text">
                        {rel.industry}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-text-muted">
                      {rel.client}
                    </p>
                    <h3 className="font-heading mt-1 text-base font-bold text-text transition-colors group-hover:text-brand-indigo line-clamp-2">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
