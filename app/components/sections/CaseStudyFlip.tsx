"use client";

import { ArrowRight } from "lucide-react";
import { getPublishedCaseStudies } from "@/app/lib/case-studies";
import { useState, useEffect } from "react";
import "./hero-fonts.css";

interface CaseStudyCard {
  id: string;
  client: string;
  shortDescription: string;
  metrics: { value: string; label: string }[];
  coverImage: string;
  coverImageAlt?: string;
  theResults: string;
}

export default function CaseStudyFlip() {
  const [studies, setStudies] = useState<CaseStudyCard[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getPublishedCaseStudies()
      .then((list) => {
        if (!mounted) return;
        setStudies(
          list.map((s) => ({
            id: s.id,
            client: s.client,
            shortDescription: s.shortDescription,
            metrics: s.metrics,
            coverImage: s.coverImage,
            coverImageAlt: s.coverImageAlt,
            theResults: s.theResults,
          }))
        );
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return null;
  }

  return (
    <section
      aria-label="Case Study Results"
      className="relative w-full bg-[#BEEBFE] px-5 pt-10 pb-10 sm:px-8 sm:pt-12 sm:pb-14 lg:px-10 lg:pt-16"
    >
      <div className="mx-auto max-w-[1520px]">
        {/* Horizontal carousel of white cards */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-8 sm:gap-8 lg:gap-10">
          {studies.map((study) => {
            const metrics = study.metrics.slice(0, 3);
            return (
              <article
                key={study.id}
                className="flex-shrink-0 w-[320px] sm:w-[360px] rounded-[30px] border border-white/70 bg-white shadow-[0_20px_50px_rgba(12,24,105,0.14)] overflow-hidden flex flex-col"
              >
                {/* Image panel (left on mobile card look) */}
                <div className="relative h-[640px] sm:h-[720px] overflow-hidden">
                  <img
                    src={study.coverImage}
                    alt={study.coverImageAlt || study.client}
                    className="absolute inset-0 w-full h-full object-cover brightness-70 contrast-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[#0039FF]/40" />
                  {/* Right-side scrollable metrics panel */}
                  <div className="absolute top-0 right-0 bottom-0 w-[34px] bg-white/60 backdrop-blur-sm border-l border-white/40 flex flex-col items-center gap-1 px-1 overflow-y-auto scrollbar-hide">
                    {metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex flex-col items-center justify-center gap-0.5 py-1"
                      >
                        <span className="text-[10px] font-extrabold tracking-tight text-[#151010] leading-none">
                          {m.value}
                        </span>
                        <span className="text-[8px] font-bold uppercase tracking-wider text-[#506B59] leading-none">
                          {m.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  {/* Left brand badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 bg-white/80 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/60">
                    <img
                      src={study.coverImage}
                      alt={study.coverImageAlt || study.client}
                      className="h-6 w-6 rounded-md object-cover"
                      loading="lazy"
                    />
                    <span className="hero-ref-sans text-[11px] font-bold text-[#151010]">
                      {study.client}
                    </span>
                  </div>
                </div>

                {/* Bottom: big number + label */}
                <div className="mt-4 px-4 pb-6 flex flex-col items-start gap-1">
                  {metrics.length > 0 && (
                    <>
                      <span className="hero-ref-sans text-[36px] font-extrabold tracking-tight text-[#151010] leading-none">
                        {metrics[0]?.value}
                      </span>
                      <span className="hero-ref-sans text-[11px] font-bold uppercase tracking-wider text-[#506B59]">
                        {metrics[0]?.label}
                      </span>
                    </>
                  )}
                </div>

                {/* Green arrow button */}
                <div className="mt-auto px-4 pb-4">
                  <div className="w-12 h-12 rounded-full bg-[#CEFF00] flex items-center justify-center shadow-[0_6px_22px_rgba(13,17,10,0.25)]">
                    <ArrowRight className="h-6 w-6 text-[#151010]" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Scroll hint */}
        <div className="mt-8 flex items-center justify-center gap-2 opacity-60 transition-opacity duration-300 group-hover:opacity-100">
          <ArrowRight className="h-4 w-4 text-[#506B59]" />
          <span className="hero-ref-sans text-xs font-bold uppercase tracking-wider text-[#506B59]">Scroll to see more results</span>
          <ArrowRight className="h-4 w-4 text-[#506B59]" />
        </div>
      </div>
    </section>
  );
}
