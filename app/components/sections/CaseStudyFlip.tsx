"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { getPublishedCaseStudies } from "@/app/lib/case-studies";
import { useState, useEffect } from "react";
import "./hero-fonts.css";

interface MetricCard {
  id: string;
  client: string;
  shortDescription: string;
  metrics: { value: string; label: string }[];
  coverImage: string;
  coverImageAlt?: string;
  theResults: string;
}

export default function CaseStudyFlip() {
  const [studies, setStudies] = useState<MetricCard[]>([]);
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
    return (
      <section className="relative w-full bg-[#BEEBFE] px-5 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-14 lg:px-10 lg:pt-32">
        <div className="mx-auto max-w-[1520px] text-center py-20">
          <p className="hero-ref-sans text-xl font-extrabold text-[#151010]">Loading case studies…</p>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Case Study Results"
      className="relative w-full bg-[#BEEBFE] px-5 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-14 lg:px-10 lg:pt-32"
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="mb-16 flex flex-col items-center text-center sm:mb-20">
          <span className="font-heading inline-flex items-center rounded-full border border-[#506B59]/30 bg-[#FFFDF8]/60 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#506B59] backdrop-blur sm:text-xs">
            Case Studies
          </span>
          <h2 className="font-heading mt-5 max-w-[520px] text-[clamp(2.5rem,10vw,3.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.065em] text-[#29382F] sm:mt-6 sm:text-6xl lg:text-7xl">
            Proven<br />
            <span className="mt-2 inline-block rounded-full bg-[#29382F] px-4 py-2.5 text-white sm:mt-3 sm:px-7 sm:py-3">
              Results.
            </span>
          </h2>
          <p className="mt-4 max-w-[420px] text-sm leading-6 text-[#506B59] sm:text-base sm:leading-7">
            Real numbers from brands we grew — views, engagement, and inquiries that moved the needle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:gap-12">
          {studies.map((study) => {
            const metrics = study.metrics.slice(0, 3);
            return (
              <article
                key={study.id}
                className="perspective-[1000px] group"
              >
                <div
                  className="flip-inner w-full max-w-[340px] rounded-[30px] overflow-hidden shadow-[0_20px_50px_rgba(12,24,105,0.16)] border border-white/60 bg-white transform-style-[preserve-3d] transition-transform duration-700 group-hover:rotate-y-[180deg] mx-auto"
                >
                  {/* FRONT: mobile metrics card */}
                  <div className="flip-front absolute inset-0 backface-hidden flex flex-col p-6">
                    {/* header: logo + arrow */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={study.coverImage}
                          alt={study.coverImageAlt || study.client}
                          className="h-8 w-8 rounded-xl object-cover"
                          loading="lazy"
                        />
                        <span className="hero-ref-sans text-[12px] font-bold text-[#151010]">
                          {study.client}
                        </span>
                      </div>
                      <div className="w-6 h-6 rounded-full border border-[#0039FF]/30 flex items-center justify-center text-[10px] font-bold text-[#0039FF]">
                        <ArrowRight className="h-3 w-3" />
                      </div>
                    </div>

                    {/* body text */}
                    <p className="hero-ref-sans text-[13px] leading-relaxed text-[#374151] mb-6">
                      {study.shortDescription}
                    </p>

                    {/* metrics */}
                    <div className="space-y-3 flex-1">
                      {metrics.map((m) => (
                        <div
                          key={m.label}
                          className="flex items-center justify-between"
                        >
                          <span className="hero-ref-sans text-[32px] xl:text-[40px] font-extrabold tracking-tight text-[#151010] leading-none">
                            {m.value}
                          </span>
                          <span className="hero-ref-sans text-[12px] font-bold uppercase tracking-wider text-[#506B59]">
                            {m.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* bottom green arrow button */}
                    <div className="mt-6 flex justify-center">
                      <div
                        className="w-14 h-14 rounded-full bg-[#CEFF00] flex items-center justify-center shadow-[0_6px_22px_rgba(13,17,10,0.25)] transition-transform duration-300 group-hover:scale-110"
                      >
                        <ArrowRight className="h-7 w-7 text-[#151010]" />
                      </div>
                    </div>
                  </div>

                  {/* BACK: results detail */}
                  <div
                    className="flip-back absolute inset-0 backface-hidden rotate-y-[180deg] flex flex-col items-center justify-center p-8 text-center bg-[#0039FF] border border-white/10"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#CEFF00]/20 flex items-center justify-center mb-5 text-[#CEFF00]">
                      <Sparkles className="h-6 w-6" />
                    </div>
                    <span className="hero-ref-sans mb-4 block text-[11px] font-bold uppercase tracking-widest text-[#CEFF00]">
                      {study.client} — Results
                    </span>
                    <p className="hero-ref-sans text-[15px] xl:text-[18px] font-semibold leading-relaxed tracking-tight text-white max-w-[260px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
                      {study.theResults}
                    </p>
                    <div className="mt-8 flex items-center justify-center gap-2">
                      <div className="w-10 h-10 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-white">
                        <ArrowRight className="h-4 w-4" />
                      </div>
                      <span className="hero-ref-sans text-[13px] font-bold text-white uppercase tracking-tighter">
                        View Case Study
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
