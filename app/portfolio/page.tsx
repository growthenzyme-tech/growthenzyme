"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Briefcase, Search } from "lucide-react";
import GildedFractureBackground from "@/app/components/GildedFractureBackground";
import Footer from "@/app/components/sections/Footer";
import {
  PortfolioItem,
  getPublishedPortfolioItems,
} from "@/app/lib/portfolio";

/* Smooth continuous sinusoidal wave tile matching hero bottom across site */
const HERO_WAVE_CURVE = "M0 22 C55 22 95 6 150 6 C205 6 245 22 300 22";
const HERO_WAVE_MASK = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='28' viewBox='0 0 300 28'><path d='${HERO_WAVE_CURVE} V28 H0 Z' fill='white'/></svg>`
)}")`;

const CARD_ACCENTS: [string, string][] = [
  ["#4164E4", "#4E88E8"],
  ["#302E9E", "#5EB0E0"],
  ["#266900", "#79AC00"],
  ["#271C85", "#4164E4"],
  ["#302E9E", "#4164E4"],
  ["#337F02", "#79AC00"],
];

function getAccentPair(title: string): [string, string] {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = (hash * 31 + title.charCodeAt(i)) | 0;
  }
  return CARD_ACCENTS[Math.abs(hash) % CARD_ACCENTS.length];
}

function resolveProjectHref(rawUrl: string): {
  href: string;
  external: boolean;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) return { href: "/#contact", external: false };
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) {
    return { href: trimmed, external: false };
  }
  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return { href: normalized, external: true };
}

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    let mounted = true;
    getPublishedPortfolioItems()
      .then((data) => {
        if (mounted) setItems(data);
      })
      .catch((err) => {
        console.error("Failed to load portfolio:", err);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((item) => item.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const matchCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.client || "").toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [items, activeCategory, search]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-surface-neutral text-text">
      <style>{`
        @keyframes portfolioWave {
          from { transform: translateX(0); }
          to { transform: translateX(-300px); }
        }
        .pf-wave {
          width: calc(100% + 300px);
          animation: portfolioWave 10s linear infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .pf-wave { animation: none; }
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="relative isolate flex min-h-[380px] w-full items-center justify-center overflow-hidden bg-brand-deep pb-24 pt-32 text-on-blue sm:min-h-[440px] sm:pb-28 sm:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
        >
          <GildedFractureBackground />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
          style={{ background: "var(--hero-overlay)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-10 lg:px-16">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#CEFF00] backdrop-blur-sm">
            <ArrowUpRight size={14} strokeWidth={2.5} />
            <span>Portfolio</span>
          </div>

          <h1 className="mt-5 font-heading text-[44px] font-extrabold leading-[1.03] tracking-[-0.03em] text-on-blue sm:text-[62px] lg:text-[74px]">
            Live &amp;{" "}
            <em className="italic text-[#CEFF00] not-italic sm:italic">
              Deployed.
            </em>
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-[16px] leading-[1.6] text-on-blue/85 sm:text-[18px]">
            Real systems. Real clients. Explore live websites, performance
            funnels, and automated growth engines shipped by Growth Enzyme.
          </p>
        </div>

        {/* Animated neutral wave at hero bottom */}
        <div
          aria-hidden="true"
          className="pf-wave pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[28px]"
          style={{
            backgroundColor: "var(--surface-neutral)",
            maskImage: HERO_WAVE_MASK,
            WebkitMaskImage: HERO_WAVE_MASK,
            maskRepeat: "repeat-x",
            WebkitMaskRepeat: "repeat-x",
            maskSize: "300px 28px",
            WebkitMaskSize: "300px 28px",
          }}
        />
      </section>

      {/* MAIN PORTFOLIO SHOWCASE SECTION */}
      <section
        id="portfolio"
        className="relative overflow-hidden bg-surface-neutral py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(65,100,228,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          {/* Section Heading (matching Z3Connect structure + GE tokens) */}
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-blue">
              Live &amp; Deployed
            </p>
            <h2 className="font-heading text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] text-brand-indigo sm:text-[48px]">
              Our{" "}
              <em className="italic text-brand-blue font-extrabold">
                Portfolio.
              </em>
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-text-muted sm:text-[16.5px]">
              The work below spans{" "}
              <Link
                href="/#services"
                className="font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-indigo"
              >
                performance marketing
              </Link>
              ,{" "}
              <Link
                href="/#services"
                className="font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-indigo"
              >
                web platforms
              </Link>
              , and n8n business automation. Explore our{" "}
              <Link
                href="/case-studies"
                className="font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-indigo"
              >
                case studies
              </Link>{" "}
              for the measurable outcomes behind the builds.
            </p>
          </div>

          {/* Filter Pills + Search */}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-[10px] px-4 py-2 text-[14px] font-semibold transition-all duration-200 ${
                      active
                        ? "bg-brand-blue text-on-blue shadow-[0_6px_18px_rgba(65,100,228,0.25)]"
                        : "border border-border bg-surface-white text-text hover:border-brand-blue/50 hover:text-brand-indigo"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-[290px]">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-indigo"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project, tag, client..."
                className="w-full rounded-[10px] border border-border bg-surface-white py-2.5 pl-10 pr-4 text-[14px] text-text outline-none transition placeholder:text-text-muted focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-surface-cyan border-t-brand-blue" />
              <p className="mt-4 text-sm font-semibold text-text-muted">
                Loading portfolio projects...
              </p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-border bg-surface-white px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-blue-light text-brand-blue">
                <Briefcase size={24} />
              </div>
              <p className="font-heading text-lg font-bold text-text">
                No portfolio projects match your filter
              </p>
              <p className="mt-1 text-sm text-text-muted">
                Try clearing your search or selecting &ldquo;All&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("All");
                  setSearch("");
                }}
                className="mt-5 cursor-pointer rounded-[10px] bg-[#CEFF00] px-5 py-2.5 text-xs font-extrabold text-text transition hover:bg-brand-green hover:text-on-blue"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const [c1, c2] = getAccentPair(item.title);
                const { href, external } = resolveProjectHref(item.demoUrl);
                const hasLink = Boolean(item.demoUrl.trim());

                const cardInner = (
                  <article className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-[20px] border border-border bg-surface-white p-7 shadow-[0_6px_24px_rgba(23,26,43,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-blue/45 hover:shadow-[0_22px_54px_rgba(48,46,158,0.14)]">
                    {/* Top gradient hover bar */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(90deg, ${c1}, ${c2})`,
                      }}
                    />

                    {/* Logo / Monogram + Category */}
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex h-[54px] w-[54px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-border/80 shadow-xs"
                        style={
                          item.logoUrl
                            ? { backgroundColor: "#FAFBFD" }
                            : {
                                background: `linear-gradient(135deg, ${c1}, ${c2})`,
                              }
                        }
                      >
                        {item.logoUrl ? (
                          <img
                            src={item.logoUrl}
                            alt={item.logoAlt || item.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="font-heading text-xl font-extrabold tracking-tight text-white">
                            {item.title.charAt(0).toUpperCase()}
                          </span>
                        )}
                      </div>

                      {item.category && (
                        <span className="rounded-[8px] border border-brand-blue/20 bg-surface-cyan-light px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.07em] text-brand-indigo">
                          {item.category}
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="font-heading text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-text transition-colors group-hover:text-brand-indigo">
                        {item.title}
                      </h3>
                      {item.description && (
                        <p className="mt-2 line-clamp-3 text-[14.5px] leading-[1.65] text-text-muted">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Tags */}
                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-[6px] border border-border bg-surface-blue-light px-2.5 py-1 text-[11.5px] font-semibold text-brand-indigo"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Footer */}
                    {hasLink && (
                      <div className="mt-auto flex items-center justify-between border-t border-border/70 pt-3.5 text-[13.5px] font-bold text-brand-blue transition-colors group-hover:text-brand-indigo">
                        <span className="inline-flex items-center gap-1.5">
                          <span>View Project</span>
                          <ArrowUpRight
                            size={15}
                            strokeWidth={2.5}
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                        {item.featured && (
                          <span className="rounded-md bg-[#CEFF00] px-2 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider text-text">
                            Featured
                          </span>
                        )}
                      </div>
                    )}
                  </article>
                );

                if (external) {
                  return (
                    <a
                      key={item.id}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus rounded-[20px]"
                    >
                      {cardInner}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={href}
                    className="block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus rounded-[20px]"
                  >
                    {cardInner}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM CTA SECTION (matching Z3Connect's Be our next success story.) */}
      <section className="relative overflow-hidden bg-brand-deep px-5 py-20 text-center text-on-blue sm:px-10 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{ background: "var(--gradient-blue)" }}
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#CEFF00]">
            Ready to Scale
          </p>
          <h2 className="mt-4 font-heading text-[40px] font-extrabold leading-[1.06] tracking-[-0.035em] text-on-blue sm:text-[56px]">
            Be our next
            <br />
            success story.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[16px] leading-[1.6] text-on-blue/85">
            From high-converting landing systems to full performance marketing
            and automation — let&apos;s build your next growth milestone.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2.5 rounded-[12px] bg-[#CEFF00] px-8 py-4 text-[16px] font-extrabold text-text shadow-[0_12px_32px_rgba(21,35,71,0.3)] transition-all duration-200 hover:scale-[1.03] hover:bg-brand-green hover:text-on-blue"
            >
              <span>Start your project</span>
              <ArrowRight size={18} strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
