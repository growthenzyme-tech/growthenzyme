"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  Layers,
  Megaphone,
  Palette,
  Search,
  Share2,
  Smartphone,
  Video,
  Workflow,
} from "lucide-react";
import "./hero-fonts.css";

const reelSlots = [
  {
    id: "01",
    slug: "performance-marketing",
    line1: "Performance",
    line2: "Marketing",
    mediaType: "image",
    mediaSrc: "/images/services-4k/performance.webp",
    title: "Performance Marketing 4K showcase",
    description:
      "Google Ads, Meta Ads, and multi-channel campaigns engineered for measurable ROAS.",
    Icon: Megaphone,
  },
  {
    id: "02",
    slug: "business-automation",
    line1: "Business",
    line2: "Automation",
    mediaType: "image",
    mediaSrc: "/images/services-4k/business.webp",
    title: "Business Automation 4K showcase",
    description:
      "n8n-powered workflows that eliminate repetitive tasks and scale your operations.",
    Icon: Workflow,
  },
  {
    id: "03",
    slug: "design-creatives",
    line1: "Design",
    line2: "Creatives",
    mediaType: "image",
    mediaSrc: "/images/services-4k/design.webp",
    title: "Design Creatives 4K showcase",
    description:
      "Scroll-stopping posters, social creatives and brand assets that convert attention into action.",
    Icon: Palette,
  },
  {
    id: "04",
    slug: "search-engine-optimisation",
    line1: "Search Engine",
    line2: "Optimisation",
    mediaType: "image",
    mediaSrc: "/images/services-4k/seo.webp",
    title: "Search Engine Optimisation 4K showcase",
    description:
      "On-page, off-page, technical SEO and backlink strategies that drive sustainable organic growth.",
    Icon: Search,
  },
  {
    id: "05",
    slug: "web-design-development",
    line1: "Web Design &",
    line2: "Development",
    mediaType: "image",
    mediaSrc: "/images/services-4k/web.webp",
    title: "Web Design and Development 4K showcase",
    description:
      "High-converting websites and landing pages built for performance, not just looks.",
    Icon: Code2,
  },
  {
    id: "06",
    slug: "video-production-editing",
    line1: "Video Production",
    line2: "& Editing",
    mediaType: "image",
    mediaSrc: "/images/services-4k/video-production.webp",
    title: "Video Production and Editing 4K showcase",
    description:
      "From concept to cut — reels, ads, and brand films that tell your growth story.",
    Icon: Video,
  },
  {
    id: "07",
    slug: "mobile-app-development",
    line1: "Mobile App",
    line2: "Development",
    mediaType: "image",
    mediaSrc: "/images/services-4k/apps.webp",
    title: "Mobile App Development 4K showcase",
    description:
      "Native and cross-platform iOS and Android apps built for speed, usability, and scale.",
    Icon: Smartphone,
  },
  {
    id: "08",
    slug: "custom-software-development",
    line1: "Custom Software",
    line2: "Development",
    mediaType: "image",
    mediaSrc: "/images/services-4k/software.webp",
    title: "Custom Software Development 4K showcase",
    description:
      "Custom cloud software, dashboards, and internal tools tailored to your business workflows.",
    Icon: Layers,
  },
  {
    id: "09",
    slug: "social-media-management",
    line1: "Social Media",
    line2: "Management",
    mediaType: "image",
    mediaSrc: "/images/services-4k/social-media-management.webp",
    title: "Social Media Management 4K showcase",
    description:
      "Consistent content calendars, community engagement, and growth strategies across every social channel.",
    Icon: Share2,
  },
] as const;

export default function ReelShowcase() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const lastPointerType = useRef<string>("mouse");
  const trackRef = useRef<HTMLDivElement>(null);

  const syncScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const ratio = maxScroll > 1 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setScrollProgress(ratio);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    syncScrollState();
    const el = trackRef.current;
    if (!el) return;
    const resizeObserver = new ResizeObserver(syncScrollState);
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
    };
  }, [syncScrollState]);

  useEffect(() => {
    const syncFlippedCardToHash = () => {
      const prefix = "#service-";
      const slug = window.location.hash.startsWith(prefix)
        ? window.location.hash.slice(prefix.length)
        : "";
      const selectedSlot = reelSlots.find((item) => item.slug === slug);
      setTappedId(selectedSlot?.id ?? null);
    };

    const handleServiceReelSelect = (event: Event) => {
      if (!(event instanceof CustomEvent) || typeof event.detail !== "string") return;
      const selectedSlot = reelSlots.find((item) => item.slug === event.detail);
      if (selectedSlot) setTappedId(selectedSlot.id);
    };

    syncFlippedCardToHash();
    window.addEventListener("hashchange", syncFlippedCardToHash);
    window.addEventListener("service-reel-select", handleServiceReelSelect);

    return () => {
      window.removeEventListener("hashchange", syncFlippedCardToHash);
      window.removeEventListener("service-reel-select", handleServiceReelSelect);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector("article");
    const step = firstCard ? firstCard.getBoundingClientRect().width + 24 : 280;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = Math.max(0, Math.min(maxScroll, el.scrollLeft + direction * step));
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  return (
    <section
      id="services"
      aria-label="Featured Social Reels"
      className="relative w-full bg-surface-cyan pt-10 pb-2 sm:pt-12 sm:pb-3 lg:pt-14 lg:pb-4"
    >
      <style>{`
        @keyframes serviceDiamondBlink {
          0% {
            opacity: 1;
            transform: rotate(0deg);
          }
          33.333% {
            opacity: 1;
            transform: rotate(360deg);
          }
          33.334%, 100% {
            opacity: 0;
            transform: rotate(360deg);
          }
        }

        .service-diamond {
          animation: serviceDiamondBlink 15s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .service-diamond {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
      <div className="w-full">
        <div
          ref={trackRef}
          onScroll={syncScrollState}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-pl-5 px-5 pt-20 pb-4 sm:gap-6 sm:scroll-pl-8 sm:px-8 lg:gap-6 lg:scroll-pl-12 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reelSlots.map((item) => {
            const Icon = item.Icon;
            const isFlipped = hoveredId === item.id || tappedId === item.id;

            return (
              <article
                key={item.id}
                id={`service-${item.slug}`}
                tabIndex={0}
                aria-label={`${[item.line1, item.line2].filter(Boolean).join(" ")} — flip card for details`}
                onPointerDown={(e) => {
                  lastPointerType.current = e.pointerType;
                }}
                onPointerEnter={(e) => {
                  lastPointerType.current = e.pointerType;
                  if (e.pointerType === "mouse") {
                    setHoveredId(item.id);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredId((prev) => (prev === item.id ? null : prev));
                  }
                }}
                onClick={() => {
                  if (lastPointerType.current !== "mouse") {
                    setTappedId((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTappedId((prev) => (prev === item.id ? null : item.id));
                  }
                }}
                className="group relative h-[452px] w-[245px] shrink-0 snap-start scroll-mt-[108px] cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cyan [perspective:1200px] transition-all duration-300 sm:h-[476px] sm:w-[255px] lg:h-[504px] lg:w-[clamp(205px,calc((100vw-144px)/4.48),340px)]"
              >
                {item.slug === "web-design-development" && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="service-diamond pointer-events-none absolute -left-[34px] -top-16 z-20 h-11 w-11 sm:-left-[38px] sm:h-12 sm:w-12"
                  >
                    <path
                      d="M50 4 C57 30 68 39 96 50 C68 61 57 70 50 96 C43 70 32 61 4 50 C32 39 43 30 50 4 Z"
                      fill="var(--brand-lime)"
                      stroke="var(--text)"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <div
                  className={`relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${isFlipped
                    ? "[transform:rotateY(180deg)]"
                    : "[transform:rotateY(0deg)]"
                    }`}
                >
                  {/* FRONT FACE — 4K Service Visual + Bold 2-line white label bar */}
                  <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[16px] bg-surface-white shadow-[0_14px_34px_rgba(12,24,105,0.08)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(0deg)]">
                    <div className="relative h-[374px] w-full overflow-hidden border-b border-black/[0.05] bg-surface-white sm:h-[396px] lg:h-[422px]">
                      <img
                        src={item.mediaSrc}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex min-h-[74px] flex-1 items-center justify-center bg-surface-white px-4 py-3 text-center">
                      <span className="hero-ref-sans block text-[17px] font-extrabold leading-[1.2] tracking-tight text-text sm:text-[19px]">
                        <span className="block">{item.line1}</span>
                        {item.line2 ? <span className="block">{item.line2}</span> : null}
                      </span>
                    </div>
                  </div>

                  {/* BACK FACE — Clean white detail card without arrow button */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 overflow-hidden rounded-[16px] bg-surface-white px-6 py-8 text-center shadow-[0_18px_40px_rgba(12,24,105,0.14)] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] sm:px-7 sm:py-9">
                    <div className="flex flex-col items-center">
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-indigo/10 text-brand-indigo">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="hero-ref-sans text-[19px] font-extrabold leading-[1.15] tracking-tight text-brand-indigo sm:text-[21px]">
                        <span className="block">{item.line1}</span>
                        {item.line2 ? <span className="block">{item.line2}</span> : null}
                      </h3>
                    </div>

                    <p className="hero-ref-sans max-w-[23ch] text-[15px] font-semibold leading-[1.55] text-text sm:text-[15.5px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom bar matching reference: Our Work pill + progress bar + circular prev/next arrows */}
        <div className="mt-5 flex items-center gap-2 px-5 sm:mt-6 sm:gap-8 sm:px-8 lg:px-12">
          <a
            href="#work"
            className="hero-ref-sans inline-flex h-11 shrink-0 items-center gap-2 rounded-[10px] bg-brand-lime px-4 text-[14px] font-extrabold tracking-tight text-text shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-green hover:text-on-blue active:bg-brand-forest active:text-on-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:h-[58px] sm:gap-3 sm:px-7 sm:text-[18px]"
          >
            <span>Our Work</span>
            <ArrowRight className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={2.4} aria-hidden="true" />
          </a>

          <div
            aria-hidden="true"
            className="relative h-[1.5px] flex-1 rounded-full bg-progress-track"
          >
            <div
              className="absolute -top-[1px] h-[3.5px] rounded-full bg-brand-blue transition-[left] duration-200 ease-out"
              style={{
                width: "26%",
                left: `${scrollProgress * 74}%`,
              }}
            />
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Previous service reels"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brand-indigo bg-surface-cyan-light text-brand-indigo transition-all duration-200 hover:bg-brand-indigo hover:text-on-blue focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cyan disabled:pointer-events-none disabled:border-disabled disabled:bg-disabled disabled:text-text-muted disabled:opacity-100 sm:h-[58px] sm:w-[58px]"
            >
              <ArrowLeft className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Next service reels"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-brand-indigo bg-surface-cyan-light text-brand-indigo transition-all duration-200 hover:bg-brand-indigo hover:text-on-blue focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-surface-cyan disabled:pointer-events-none disabled:border-disabled disabled:bg-disabled disabled:text-text-muted disabled:opacity-100 sm:h-[58px] sm:w-[58px]"
            >
              <ArrowRight className="h-[18px] w-[18px] sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
