"use client";
import GildedFractureBackground from "@/app/components/GildedFractureBackground";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
    ArrowRight,
    Search,
    Sparkles,
    Building2,
    TrendingUp,
} from "lucide-react";
import { CaseStudy, getPublishedCaseStudies } from "@/app/lib/case-studies";
import Footer from "@/app/components/sections/Footer";

/* Smooth continuous sinusoidal wave tile: 300 x 28 matching reference hero bottom */
const HERO_WAVE_CURVE = "M0 22 C55 22 95 6 150 6 C205 6 245 22 300 22";
const HERO_WAVE_MASK = `url("data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='28' viewBox='0 0 300 28'><path d='${HERO_WAVE_CURVE} V28 H0 Z' fill='white'/></svg>`
)}")`;

export default function CaseStudiesPage() {
    const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [activeIndustry, setActiveIndustry] = useState("All");
const clientRows = [
    [
        { name: "Tatos Pre-Mix Concrete", logo: "tatos-pre-mix-concrete" },
        { name: "Beauty and Beautiful", logo: "beauty-and-beautiful" },
        { name: "Malik Biryani", logo: "malik-biryani" },
        { name: "Big Toyz", logo: "big-toyz" },
        { name: "Dream Decor", logo: "dream-decor" },
        { name: "Decor Land", logo: "decor-land" },
        { name: "Abdul Khadir Hospital", logo: "abdul-khadir-hospital" },
        { name: "Client emblem", logo: "client-emblem-blue" },
        { name: "Madha Travels", logo: "madha-travels" },
        { name: "Green Trends", logo: "green-trends" },
        { name: "Podiyan Group", logo: "podiyan-group" },
        { name: "Rojes Comfortworks", logo: "rojes-comfortworks" },
        { name: "JClick Solutions", logo: "jclick-solutions" },
        { name: "AS Construction", logo: "as-construction" },
        { name: "SH Jewellers", logo: "sh-jewellers" },
        { name: "Client emblem", logo: "client-emblem-colorful" },
        { name: "RAK Fashion", logo: "rak-fashion" },
        { name: "Valli Enterprises", logo: "valli-enterprises" },
        { name: "JPR Traders", logo: "jpr-traders" },
        { name: "Juice World", logo: "juice-world" },
    ],
    [
        { name: "Sri Jothi", logo: "sri-jothi" },
        { name: "M Square", logo: "m-square" },
        { name: "Construction client", logo: "construction-client" },
        { name: "Hurry Berries", logo: "hurry-berries" },
        { name: "Luxelife Interior Studio", logo: "luxelife-interior-studio" },
        { name: "Hameed Marine", logo: "hameed-marine" },
        { name: "Pattanam Vaithiyar", logo: "pattanam-vaithiyar" },
        { name: "Modern Construction", logo: "modern-construction" },
        { name: "ULF Restaurant", logo: "ulf-restaurant" },
        { name: "Sun International Tours and Travels", logo: "sun-international-travels" },
        { name: "Indian Forward Company", logo: "indian-forward-company" },
        { name: "Old Tea", logo: "old-tea" },
        { name: "Shantha Realty", logo: "shantha-realty" },
        { name: "Arkitech Interior", logo: "arkitech-interior" },
        { name: "New Janatha Footwear", logo: "new-janatha-footwear" },
        { name: "Tahal India", logo: "tahal-india" },
        { name: "KRS Bag Works", logo: "krs-bag-works" },
        { name: "AKS Solutions", logo: "aks-solutions" },
        { name: "Seven Star Education", logo: "seven-star-education" },
        { name: "Khan Children Hospital", logo: "khan-children-hospital" },
        { name: "Client emblem", logo: "client-emblem-black" },
    ],
];
const [visibleCount, setVisibleCount] = useState(6);
    useEffect(() => {
        async function loadData() {
            try {
                const data = await getPublishedCaseStudies();
                setCaseStudies(data);
            } catch (err) {
                console.error("Failed to load case studies:", err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    useEffect(() => {
    setVisibleCount(6);
}, [activeIndustry, search]);

    const industries = useMemo(() => {
        return [
            "All",
            ...Array.from(
                new Set(
                    caseStudies
                        .map((item) => item.industry)
                        .filter((ind): ind is string => Boolean(ind))
                )
            ),
        ];
    }, [caseStudies]);

    const featuredStudy = useMemo(() => {
        return caseStudies.find((item) => item.featured) || caseStudies[0];
    }, [caseStudies]);

    const filteredStudies = useMemo(() => {
        return caseStudies.filter((item) => {
            const matchesIndustry =
                activeIndustry === "All" || item.industry === activeIndustry;
            const q = search.toLowerCase().trim();
            const matchesSearch =
                !q ||
                item.client.toLowerCase().includes(q) ||
                item.title.toLowerCase().includes(q) ||
                item.industry.toLowerCase().includes(q) ||
                item.shortDescription.toLowerCase().includes(q) ||
                item.servicesProvided.some((s) => s.toLowerCase().includes(q));

            return matchesIndustry && matchesSearch;
        });
    }, [caseStudies, activeIndustry, search]);
const visibleStudies = filteredStudies.slice(0, visibleCount);
    const heroStudies = useMemo(() => {
        return caseStudies.filter((study) => Boolean(study?.coverImage)).slice(0, 2);
    }, [caseStudies]);

    return (
        <div className="cs min-h-screen bg-surface-neutral text-text antialiased">
            <style>{`
                @import url('https://fonts.cdnfonts.com/css/proxima-nova-2');
                @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                .cs, .cs * { font-family: 'Proxima Nova', 'proxima-nova', 'Plus Jakarta Sans', system-ui, sans-serif; }
                @keyframes csWaveDrift {
                    from { mask-position: 0 0; -webkit-mask-position: 0 0; }
                    to { mask-position: -300px 0; -webkit-mask-position: -300px 0; }
                }
                .cs-wave { animation: csWaveDrift 2.4s linear infinite; }
      .cs-magnify {
    transition: transform 250ms ease;
    transform: translate3d(var(--mag-x, 0px), var(--mag-y, 0px), 0);
}

.cs-magnify:hover {
    transition: transform 0s;
    transform: translate3d(var(--mag-x, 0px), var(--mag-y, 0px), 0) scale(1.03);
}

.cs-magnify:active {
    transform: translate3d(var(--mag-x, 0px), var(--mag-y, 0px), 0) scale(0.97);
}
                @media (prefers-reduced-motion: reduce) { .cs-wave { animation: none; } }
            `}</style>

            {/* HERO SECTION — Blue visual banner with a matching wave */}
     {/* HERO SECTION — Gilded Fracture + blue gradient */}
<section className="relative isolate flex min-h-[380px] w-full items-center justify-center overflow-hidden bg-brand-deep pb-20 pt-28 text-on-blue sm:min-h-[440px] sm:pb-24 sm:pt-32">

    {/* Optional case-study cover image, behind the shader */}
    {heroStudies[0]?.coverImage && (
        <Image
            src={heroStudies[0].coverImage}
            alt={heroStudies[0].coverImageAlt || heroStudies[0].title}
            fill
            unoptimized
            priority
            className="z-0 object-cover object-center opacity-35"
        />
    )}

    {/* Gilded Fracture — mounted immediately */}
    <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
    >
        <GildedFractureBackground />
    </div>

    {/* Keep this blue gradient ABOVE the shader so it remains visible */}
    <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
           background: "var(--hero-overlay)",
        }}
    />

    {/* Headline */}
    <div className="relative z-10 mx-auto max-w-[1140px] px-5 text-center sm:px-8">
        <h1 className="mx-auto max-w-4xl text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-on-blue sm:text-[48px] lg:text-[60px]">
            Real Growth. Real Stories. Verified Impact.
        </h1>
    </div>

    {/* Animated cream wave */}
    <div
        aria-hidden="true"
        className="cs-wave pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[28px]"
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

            {/* FILTER PILLS + SEARCH ROW */}
            <section className="mx-auto max-w-[1680px] px-4 pb-10 pt-8 sm:px-7 lg:px-10">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    {/* Industry Filter Pills matching reference */}
                    <div className="flex flex-wrap items-center gap-2.5">
                        {industries.map((industry) => {
                            const active = activeIndustry === industry;
                            return (
                                <button
                                    key={industry}
                                    type="button"
                                    onClick={() => setActiveIndustry(industry)}
                                    className={`cs-magnify cursor-pointer rounded-[8px] px-4 py-2 text-[16px] font-medium tracking-[-0.01em] ${
                                        active
                                            ? "bg-brand-blue font-semibold text-on-blue shadow-sm"
                                            : "border border-control-border bg-surface-white text-text hover:border-brand-indigo hover:text-brand-indigo"
                                    } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}
                                >
                                    {industry}
                                </button>
                            );
                        })}
                    </div>

                    {/* Search Bar + Counter */}
                    {/* <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                        <div className="relative w-full sm:w-[270px]">
                            <Search
                                size={16}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-indigo"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by client, industry, or service..."
                                className="w-full rounded-[10px] border border-control-border bg-surface-white py-2.5 pl-10 pr-4 text-[16px] text-text outline-none transition-colors placeholder:text-text-muted focus:border-focus focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-surface-neutral"
                            />
                        </div>

                        <p className="flex shrink-0 items-center gap-2 text-[12px] font-semibold text-brand-indigo">
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-lime ring-1 ring-text/30" />
                            Showing {filteredStudies.length} of {caseStudies.length} Client Stories
                        </p>
                    </div> */}
                </div>
            </section>

            {/* FEATURED SPOTLIGHT CASE STUDY */}
      

            {/* CASE STUDIES 2-COLUMN GRID (matching Image 2 & Image 3) */}
            <section className="mx-auto max-w-[1680px] px-4 pb-16 sm:px-7 lg:px-10">
                {loading ? (
                    <div className="py-20 text-center">
                        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-surface-cyan border-t-brand-blue" />
                        <p className="mt-4 text-[14px] font-semibold text-text-muted">
                            Loading client success stories...
                        </p>
                    </div>
                ) : filteredStudies.length === 0 ? (
                    <div className="rounded-[24px] border border-border bg-surface-white p-12 text-center">
                        <Building2 size={36} className="mx-auto text-brand-indigo" />
                        <h3 className="mt-3 text-[20px] font-bold text-text">
                            No case studies found
                        </h3>
                        <p className="mt-1 text-[14px] text-text-muted">
                            Try adjusting your search query or selecting a different industry.
                        </p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setActiveIndustry("All");
                            }}
                            className="cs-magnify mt-5 cursor-pointer rounded-[10px] bg-brand-lime px-6 py-3 text-[13px] font-bold text-text hover:bg-brand-green hover:text-on-blue active:bg-brand-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:gap-x-8">
                       {visibleStudies.map((study) => (
                            <article key={study.id} className="group flex flex-col">
                                {/* Large Rounded Image Card (uncropped display for any poster/photo ratio) */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-border/40 bg-surface-cyan-light">
                                    <Image
                                        src={study.coverImage}
                                        alt=""
                                        aria-hidden="true"
                                        fill
                                        unoptimized
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="scale-110 object-cover opacity-30 blur-2xl"
                                    />
                                    <Image
                                        src={study.coverImage}
                                        alt={study.coverImageAlt || study.title}
                                        fill
                                        unoptimized
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="relative z-10 object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                                    />
                                </div>

                                {/* Minimal Meta, Definition & Impact Metrics directly below image */}
                                <div className="mt-4 flex flex-1 flex-col">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-[6px] bg-surface-cyan-light px-2.5 py-1 text-[12px] font-semibold text-brand-indigo">
                                            {study.industry}
                                        </span>
                                        <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-brand-indigo">
                                            {study.client}
                                        </span>
                                        {study.featured && (
                                            <span className="inline-flex items-center gap-1 rounded-[6px] bg-brand-lime px-2 py-0.5 text-[11px] font-bold text-text">
                                                <Sparkles size={10} /> Featured
                                            </span>
                                        )}
                                    </div>
<h3 className="mt-2.5 text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-text md:text-[22px]">
  {study.title}
</h3>

                                    <p className="mt-2 line-clamp-3 text-[15px] leading-[1.55] text-text-muted md:text-[16px]">
                                        {study.shortDescription}
                                    </p>

                                 
                                </div>
                                
                            </article>
                        ))}
                                       </div>
                )}

                {/* Read More button */}
                {!loading && filteredStudies.length > visibleCount && (
                    <div className="mt-12 flex justify-center">
                       <button
    type="button"
    onClick={() => setVisibleCount((count) => count + 6)}
    onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);

        event.currentTarget.style.setProperty("--mag-x", `${x * 24}px`);
        event.currentTarget.style.setProperty("--mag-y", `${y * 24}px`);
    }}
    onMouseLeave={(event) => {
        event.currentTarget.style.setProperty("--mag-x", "0px");
        event.currentTarget.style.setProperty("--mag-y", "0px");
    }}
    className="cs-magnify inline-flex cursor-pointer items-center gap-2.5 rounded-[10px] bg-brand-lime px-7 py-3.5 text-[15px] font-bold text-text hover:bg-brand-green hover:text-on-blue active:bg-brand-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
>
    Read More
    <ArrowRight size={17} />
</button>
                    </div>
                )}
            </section>

  
            <style>{`
    @import url('https://fonts.cdnfonts.com/css/proxima-nova-2');
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,SOFT,wght@9..144,100,400;9..144,100,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    .pr, .pr * {
        font-family: 'Proxima Nova', 'proxima-nova', 'Plus Jakarta Sans', system-ui, sans-serif;
    }

    .pr .pr-num {
        font-family: 'Fraunces', Georgia, serif;
        font-variation-settings: 'SOFT' 100;
    }

    @keyframes prMarquee {
        from { transform: translate3d(0, 0, 0); }
        to { transform: translate3d(-50%, 0, 0); }
    }

    .pr-marquee-track,
    .pr-logo-track {
        display: flex;
        width: max-content;
        will-change: transform;
    }

    .pr-marquee-track {
        animation: prMarquee 22s linear infinite;
    }

    .pr-logo-track {
        animation: prMarquee 32s linear infinite;
    }

    .pr-logo-track-reverse {
        animation-direction: reverse;
    }

    .pr-outline-text {
        color: transparent;
        -webkit-text-stroke: 1.35px var(--text);
    }

    @media (prefers-reduced-motion: reduce) {
        .pr-marquee-track,
        .pr-logo-track {
            animation: none;
        }
    }
`}</style>

{/* Client-logo marquee above the process section */}
<section
    className="pr w-full overflow-hidden bg-brand-blue py-8 sm:py-10"
    aria-label="Selected clients"
>
    {clientRows.map((row, rowIndex) => (
        <div
            key={rowIndex}
            className={`pr-logo-track ${
                rowIndex === 1
                    ? "pr-logo-track-reverse mt-7 sm:mt-9"
                    : ""
            }`}
        >
            {[0, 1].map((duplicate) => (
                <div
                    key={duplicate}
                    aria-hidden={duplicate === 1}
                    className="flex shrink-0 items-center gap-5 px-2.5 sm:gap-6 sm:px-3 lg:gap-8 lg:px-4"
                >
                    {row.map((client) => (
                        <div
                            key={client.logo}
                            className="flex h-[92px] w-[128px] shrink-0 items-center justify-center rounded-xl border border-border bg-surface-white p-3 shadow-sm sm:h-[102px] sm:w-[144px]"
                        >
                            <Image
                                src={`/images/client-logos/${client.logo}.png`}
                                alt={client.name}
                                width={144}
                                height={102}
                                unoptimized
                                className="h-full w-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    ))}
</section>

            <Footer />
        </div>
    );
}
