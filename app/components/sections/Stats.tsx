"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const ROTATING_WORDS = ["Everywhere."];

const STATS_CARDS = [
  {
    eyebrow: "Projects Delivered",
    value: "50+",
    description: "Successful projects completed",
    footer: "Our Experience",
    featured: false,
  },
  {
    eyebrow: "Average ROAS",
    value: "3.2×",
    description: "Driving measurable returns through digital strategies",
    footer: "Growth",
    featured: true,
  },
  {
    eyebrow: "Industries Served",
    value: "12",
    description: "Supporting businesses across diverse industries",
    footer: "Our Reach",
    featured: true,
  },
  {
    eyebrow: "Client Retention",
    value: "98%",
    description: "Long-term partnerships built on trust",
    footer: "Client Trust",
    featured: false,
  },
];

/* Flag badge definitions positioned around the speech bubble */
const FLAG_BADGES: {
  id: string;
  label: string;
  posClass: string;
  sizeClass: string;
  delay: string;
  renderFlag: () => ReactNode;
}[] = [
    {
      id: "es",
      label: "Spain",
      posClass: "left-[20%] top-[18%] hidden sm:flex",
      sizeClass: "h-14 w-14 lg:h-16 lg:w-16",
      delay: "0s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-5 w-7 rounded-[2px] shadow-xs">
          <rect width="36" height="24" fill="#AA151B" />
          <rect y="6" width="36" height="12" fill="#F1BF00" />
        </svg>
      ),
    },
    {
      id: "pl",
      label: "Poland",
      posClass: "left-[36%] top-[6%]",
      sizeClass: "h-16 w-16 lg:h-20 lg:w-20",
      delay: "0.7s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-5 w-8 rounded-[2px] border border-black/10 shadow-xs">
          <rect width="36" height="12" fill="#FFFFFF" />
          <rect y="12" width="36" height="12" fill="#DC143C" />
        </svg>
      ),
    },
    {
      id: "de",
      label: "Germany",
      posClass: "right-[34%] top-[16%]",
      sizeClass: "h-12 w-12 lg:h-14 lg:w-14",
      delay: "1.4s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-4 w-6 rounded-[2px] shadow-xs">
          <rect width="36" height="8" fill="#000000" />
          <rect y="8" width="36" height="8" fill="#DD0000" />
          <rect y="16" width="36" height="8" fill="#FFCE00" />
        </svg>
      ),
    },
    {
      id: "fr",
      label: "France",
      posClass: "right-[15%] top-[30%] hidden sm:flex",
      sizeClass: "h-16 w-16 lg:h-20 lg:w-20",
      delay: "0.4s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-5 w-7 rounded-[2px] border border-black/10 shadow-xs">
          <rect width="12" height="24" fill="#002395" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#ED2939" />
        </svg>
      ),
    },
    {
      id: "it",
      label: "Italy",
      posClass: "left-[14%] bottom-[16%] hidden sm:flex",
      sizeClass: "h-16 w-16 lg:h-20 lg:w-20",
      delay: "1.1s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-5 w-7 rounded-[2px] border border-black/10 shadow-xs">
          <rect width="12" height="24" fill="#009246" />
          <rect x="12" width="12" height="24" fill="#FFFFFF" />
          <rect x="24" width="12" height="24" fill="#CE2B37" />
        </svg>
      ),
    },
    {
      id: "cz",
      label: "Czechia",
      posClass: "left-[30%] bottom-[4%]",
      sizeClass: "h-14 w-14 lg:h-16 lg:w-16",
      delay: "1.8s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-4 w-6 rounded-[2px] border border-black/10 shadow-xs">
          <rect width="36" height="12" fill="#FFFFFF" />
          <rect y="12" width="36" height="12" fill="#D7141A" />
          <polygon points="0,0 18,12 0,24" fill="#11457E" />
        </svg>
      ),
    },
    {
      id: "uk",
      label: "United Kingdom",
      posClass: "left-[46%] bottom-[10%] hidden md:flex",
      sizeClass: "h-12 w-12",
      delay: "0.9s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-4 w-6 rounded-[2px] shadow-xs">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0,0 L36,24 M36,0 L0,24" stroke="#C8102E" strokeWidth="2" />
          <path d="M18,0 V24 M0,12 H36" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M18,0 V24 M0,12 H36" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      ),
    },
    {
      id: "hu",
      label: "Hungary",
      posClass: "right-[33%] bottom-[4%]",
      sizeClass: "h-16 w-16 lg:h-20 lg:w-20",
      delay: "1.5s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-5 w-7 rounded-[2px] border border-black/10 shadow-xs">
          <rect width="36" height="8" fill="#CE2939" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#477050" />
        </svg>
      ),
    },
    {
      id: "hr",
      label: "Croatia",
      posClass: "right-[20%] bottom-[12%] hidden sm:flex",
      sizeClass: "h-14 w-14 lg:h-16 lg:w-16",
      delay: "0.3s",
      renderFlag: () => (
        <svg viewBox="0 0 36 24" className="h-4 w-6 rounded-[2px] border border-black/10 shadow-xs">
          <rect width="36" height="8" fill="#FF0000" />
          <rect y="8" width="36" height="8" fill="#FFFFFF" />
          <rect y="16" width="36" height="8" fill="#171796" />
          <rect x="15" y="7" width="6" height="8" rx="1" fill="#FF0000" />
        </svg>
      ),
    },
  ];

type TypePhase = "typing" | "holding" | "selected" | "clearing";

export default function GrowthNumbers() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftGlobeRef = useRef<SVGSVGElement>(null);
  const rightGlobeRef = useRef<SVGSVGElement>(null);

  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<TypePhase>("typing");

  /* Scroll-linked rotation for right globe and ±20deg top tilt for left globe */
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateGlobes = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0.5;
      const progress = Math.max(0, Math.min(1, raw));

      // Left globe: top rocks cleanly -20deg (left) to +20deg (right) with scroll
      const leftAngle = -20 + progress * 40;
      if (leftGlobeRef.current) {
        leftGlobeRef.current.style.transform = `translateY(-50%) rotate(${leftAngle.toFixed(2)}deg)`;
      }

      // Right globe: rotates continuously with scroll
      const rightAngle = progress * 240;
      if (rightGlobeRef.current) {
        rightGlobeRef.current.style.transform = `translateY(-50%) rotate(${rightAngle.toFixed(2)}deg)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateGlobes);
      }
    };

    updateGlobes();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const currentWord = ROTATING_WORDS[wordIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (charCount < currentWord.length) {
        timer = setTimeout(() => {
          setCharCount((prev) => prev + 1);
        }, 90);
      } else {
        timer = setTimeout(() => {
          setPhase("holding");
        }, 40);
      }
    } else if (phase === "holding") {
      // Pause ~1200ms while cursor continues blinking slowly
      timer = setTimeout(() => {
        setPhase("selected");
      }, 1200);
    } else if (phase === "selected") {
      // Highlight the word in lime like a selection box before clearing
      timer = setTimeout(() => {
        setPhase("clearing");
      }, 650);
    } else {
      // Clear only the rotating word and advance to next word
      timer = setTimeout(() => {
        setCharCount(0);
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
        setPhase("typing");
      }, 200);
    }

    return () => clearTimeout(timer);
  }, [charCount, phase, wordIndex]);

  const typedWord = ROTATING_WORDS[wordIndex].slice(0, charCount);
  const isSelected = phase === "selected";

  return (
    <section
      id="stats"
      ref={sectionRef}
      className="st relative w-full overflow-hidden bg-surface-neutral py-16 text-text sm:py-20 lg:py-24"
    >
      <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Regular.ttf') format('truetype');
        font-weight: 400;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/Proxima-Nova-Medium.otf') format('opentype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Semibold.ttf') format('truetype');
        font-weight: 600;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Bold.ttf') format('truetype');
        font-weight: 700;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Extrabld.ttf') format('truetype');
        font-weight: 800;
        font-style: normal;
        font-display: swap;
    }

    .st,
    .st * {
        font-family: 'Proxima Nova', 'Plus Jakarta Sans', system-ui, sans-serif !important;
    }

    @keyframes stFloat {
        0%, 100% {
            transform: translateY(0px);
        }
        50% {
            transform: translateY(-8px);
        }
    }

    @keyframes stBlink {
        0%, 49% {
            opacity: 1;
        }
        50%, 100% {
            opacity: 0;
        }
    }

    .st-flag {
        animation: stFloat 4.8s ease-in-out infinite;
    }

    .st-cursor {
        animation: stBlink 1.4s step-end infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        .st-flag,
        .st-cursor {
            animation: none;
        }
    }
`}</style>

      {/* TOP HEADER ROW */}
      <div className="relative z-20 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="mt-3 text-[36px] font-extrabold leading-[1.06] tracking-[-0.03em] text-brand-blue md:text-[48px]">
              Growth that speaks for itself.
            </h2>
          </div>
        </div>
      </div>

      {/* CENTER PLAYFUL GLOBE + FLAGS + TYPEWRITER SPEECH BUBBLE SHOWCASE */}
      <div className="relative mx-auto mt-8 flex min-h-[320px] w-full items-center justify-center overflow-hidden py-14 sm:min-h-[380px] sm:py-20">
        {/* Left edge illustrated globe (Americas — tilts ±20deg with scroll) */}
        <svg
          ref={leftGlobeRef}
          aria-hidden="true"
          viewBox="0 0 320 320"
          style={{
            transform: "translateY(-50%)",
            transformOrigin: "50% 85%",
          }}
          className="pointer-events-none absolute -left-[125px] top-1/2 h-[220px] w-[220px] will-change-transform sm:-left-[135px] sm:h-[280px] sm:w-[280px] lg:-left-[155px] lg:h-[320px] lg:w-[320px]"
        >
          <defs>
            <clipPath id="st-left-globe-clip">
              <circle cx="160" cy="160" r="146" />
            </clipPath>
          </defs>
          <g clipPath="url(#st-left-globe-clip)">
            {/* Ocean */}
            <circle cx="160" cy="160" r="148" fill="var(--surface-cyan)" />
            {/* North America */}
            <path
              d="M30 42 C68 20 140 16 200 32 C222 38 242 52 252 68 C240 76 226 74 222 86 C218 98 232 104 224 118 C215 130 198 124 192 138 C186 150 202 158 214 162 C205 170 192 164 184 170 C176 176 184 188 176 194 C168 198 156 184 144 174 C132 164 128 148 118 142 C104 134 86 138 76 126 C64 112 72 94 56 80 C40 66 20 62 30 42 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Caribbean islands */}
            <path
              d="M212 138 C222 135 234 140 238 148 C230 152 216 148 212 138 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* South America */}
            <path
              d="M174 192 C194 186 222 192 246 210 C268 228 282 252 268 274 C252 296 222 306 198 302 C180 298 182 276 176 254 C170 232 156 218 160 204 C162 196 168 194 174 192 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Subtle horizontal lower-hemisphere shading band matching reference */}
            <rect x="0" y="212" width="320" height="110" fill="var(--text)" fillOpacity="0.08" />
          </g>
          {/* Crisp outer ring */}
          <circle cx="160" cy="160" r="146" fill="none" stroke="var(--text)" strokeWidth="3.2" />
        </svg>

        {/* Right edge illustrated globe (Europe, Africa, Madagascar — rotates with scroll) */}
        <svg
          ref={rightGlobeRef}
          aria-hidden="true"
          viewBox="0 0 320 320"
          style={{
            transform: "translateY(-50%)",
            transformOrigin: "50% 50%",
          }}
          className="pointer-events-none absolute -right-[125px] top-1/2 h-[220px] w-[220px] will-change-transform sm:-right-[135px] sm:h-[280px] sm:w-[280px] lg:-right-[155px] lg:h-[320px] lg:w-[320px]"
        >
          <defs>
            <clipPath id="st-right-globe-clip">
              <circle cx="160" cy="160" r="146" />
            </clipPath>
          </defs>
          <g clipPath="url(#st-right-globe-clip)">
            {/* Ocean */}
            <circle cx="160" cy="160" r="148" fill="var(--surface-cyan)" />
            {/* UK & Ireland */}
            <path
              d="M92 58 C98 48 106 52 104 64 C102 72 92 72 90 66 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M78 62 C82 58 86 62 84 68 C80 72 76 68 78 62 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Europe + Eurasia landmass */}
            <path
              d="M116 42 C126 32 146 28 158 36 C164 42 152 52 158 58 C166 64 186 42 204 34 C242 30 284 56 300 94 L298 130 C272 134 252 122 238 114 C224 106 202 114 186 112 C172 110 174 96 164 94 C154 92 152 106 144 104 C136 102 126 88 118 92 C110 96 122 108 116 112 C110 116 100 100 94 96 C84 90 78 108 66 106 C56 104 54 92 64 84 C74 76 88 80 98 72 C106 66 108 50 116 42 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {/* Black Sea cutout */}
            <path
              d="M166 88 C178 82 198 84 202 94 C204 102 186 106 172 102 C164 100 162 92 166 88 Z"
              fill="var(--surface-cyan)"
              stroke="var(--text)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Africa + Arabian edge */}
            <path
              d="M72 118 C92 114 114 124 134 122 C154 120 174 114 192 122 C200 126 184 134 192 148 C200 162 218 182 224 196 C236 196 250 172 246 154 C242 138 220 130 218 120 C236 116 266 126 286 154 C300 176 292 228 264 260 C236 292 196 300 172 296 C158 294 146 274 140 248 C134 222 118 202 94 198 C66 194 42 184 36 164 C30 144 48 122 72 118 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Red Sea diagonal slit */}
            <path
              d="M192 136 L220 184 C224 190 218 194 214 188 L186 142 C182 136 188 132 192 136 Z"
              fill="var(--surface-cyan)"
              stroke="var(--text)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Small inland lake circle */}
            <circle cx="176" cy="238" r="6" fill="var(--surface-cyan)" stroke="var(--text)" strokeWidth="2.6" />
            {/* Madagascar */}
            <path
              d="M214 252 C222 246 230 254 224 268 C218 280 208 282 206 272 C204 264 208 256 214 252 Z"
              fill="var(--brand-lime)"
              stroke="var(--text)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Subtle horizontal lower-hemisphere shading band matching reference */}
            <rect x="0" y="212" width="320" height="110" fill="var(--text)" fillOpacity="0.08" />
          </g>
          {/* Crisp outer ring */}
          <circle cx="160" cy="160" r="146" fill="none" stroke="var(--text)" strokeWidth="3.2" />
        </svg>

        {/* Floating circular flag badges */}
        {FLAG_BADGES.map((flag) => (
          <div
            key={flag.id}
            aria-label={flag.label}
            style={{ animationDelay: flag.delay }}
            className={`st-flag pointer-events-none absolute z-10 flex items-center justify-center rounded-full bg-surface-white/85 shadow-[0_8px_24px_rgba(0,0,0,0.04)] backdrop-blur-xs ${flag.posClass} ${flag.sizeClass}`}
          >
            {flag.renderFlag()}
          </div>
        ))}

        {/* BLUE SPEECH BUBBLE WITH TYPEWRITER + LIME SELECTION + BLINKING CURSOR */}
        <div className="relative z-20 mx-4 max-w-[92vw]">
          <div className="relative rounded-[18px] bg-brand-blue px-5 py-4 shadow-brand sm:px-9 sm:py-5">
            <p className="flex flex-nowrap items-center justify-center whitespace-nowrap text-[16px] font-extrabold leading-[1.2] tracking-[-0.02em] text-on-blue sm:text-[34px] lg:text-[48px]">
              <span>We&apos;re ready to grow.&nbsp;</span>
              <span className="inline-flex items-center">
                <span
                  className={
                    isSelected
                      ? "rounded-[4px] bg-brand-lime px-1.5 text-text"
                      : "text-on-blue"
                  }
                >
                  {typedWord}
                </span>
                <span
                  aria-hidden="true"
                  className="st-cursor ml-[2px] inline-block h-[1.05em] w-[3px] bg-surface-white align-middle"
                />
              </span>
            </p>

            {/* Bottom-left speech-bubble pointer tail */}
            <svg
              aria-hidden="true"
              viewBox="0 0 28 22"
              className="absolute -bottom-[17px] left-7 h-[18px] w-[24px]"
            >
              <path d="M0 0 L28 0 L0 22 Z" fill="var(--brand-blue)" />
            </svg>
          </div>
        </div>
      </div>

      {/* STAT CARDS BELOW THE SHOWCASE — All 4 original GrowthNumbers cards */}
      <div className="relative z-20 mx-auto mt-10 max-w-[1440px] px-6 sm:mt-12 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STATS_CARDS.map((card) => (
            <article
              key={card.eyebrow}
              className={`group flex flex-col justify-between rounded-[24px] p-6 transition-transform duration-300 hover:-translate-y-1.5 sm:p-7 ${card.featured
                ? "min-h-[260px] bg-brand-blue text-on-blue shadow-[0_8px_0_var(--brand-indigo),0_18px_36px_rgba(65,100,228,0.2)] lg:min-h-[295px]"
                : "min-h-[230px] border border-brand-indigo/15 bg-surface-white text-text shadow-[0_8px_0_var(--brand-indigo),0_14px_30px_rgba(21,35,71,0.06)] lg:min-h-[250px]"
                }`}
            >
              <p
                className={`text-[12px] font-bold uppercase tracking-[0.14em] ${card.featured ? "text-on-blue" : "text-brand-indigo"
                  }`}
              >
                {card.eyebrow}
              </p>

              <div className="my-5">
                <h3
                  className={`text-[44px] font-extrabold leading-none tracking-[-0.04em] sm:text-[52px] ${card.featured ? "text-on-blue" : "text-brand-blue"
                    }`}
                >
                  {card.value}
                </h3>
                <p
                  className={`mt-3 text-[16px] font-normal leading-[1.45] tracking-[-0.01em] ${card.featured ? "text-on-blue" : "text-text-muted"
                    }`}
                >
                  {card.description}
                </p>
              </div>

              <span
                className={`inline-flex w-fit items-center rounded-[6px] px-2.5 py-1 text-[12px] font-semibold tracking-[0.04em] ${card.featured
                  ? "bg-brand-lime text-text"
                  : "bg-surface-cyan-light text-brand-indigo"
                  }`}
              >
                {card.footer}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
