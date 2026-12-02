"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { getGeneralSettings } from "@/app/lib/settings";

interface Project {
    number: string;
    name: string;
    categories: string[];
    description: string;
    image: string;
    imageAlt: string;
    results: { value: string; label: string }[];
    theme: string;
    link?: string;
}

const projects: Project[] = [
    {
        number: "01",
        name: "JClick Solutions",
        categories: ["Performance Marketing", "Meta Ads", "EdTech"],
        description:
            "Ran a 14-day Meta Ads campaign for JClick Solutions across 3 ad sets. Reached 78,011 people, drove 1.9L+ video views, and generated 32 form submissions - all within a ₹5,575 budget. The Turing Point ad set alone delivered 29 leads.",
        image: "/services/img1.webp",
        imageAlt: "JClick Solutions campaign project",
        results: [
            { value: "32", label: "Leads" },
            { value: "₹5,575", label: "Spent" },
            { value: "1,90,375", label: "Video views" },
        ],
        theme: "bg-[#E8EEE5]",
    },
    {
        number: "02",
        name: "Dream Decor Interior",
        categories: ["Performance Marketing", "Meta Ads", "SMM"],
        description:
            "Ran multiple Meta Ads campaigns for a local interior design studio — combining a call-objective ad and a messaging ad. Delivered 36 direct calls at just ₹35 per call, 47K+ video views, and 10 messaging conversations started, across a tight local budget.",
        image: "/images/dream-decor-curved-4k.jpg",
        imageAlt: "Dream Decor Interior project in 4K clarity",
        results: [
            { value: "36", label: "Calls" },
            { value: "₹35.31", label: "Per call" },
            { value: "47,907", label: "Views" },
        ],
        theme: "bg-[#F2E5D9]",
        link: "/case-studies/dream-decor",
    },
    {
        number: "03",
        name: "Pattanam Vaidhyar Vaidhyasalai",
        categories: ["Web Design", "Landing Page", "Health Care"],
        description:
            "Designed a conversion-focused landing page for a traditional Ayurvedic clinic. The brief was clear: earn trust fast, make booking frictionless. Clean layout, local-language elements, and a clear call-to-action — built to convert first-time visitors into appointments.",
        image: "/images/pattanam-vaithiyar-4k.jpg",
        imageAlt: "Pattanam Vaidhyar Vaidhyasalai 4th-generation Siddha clinic in 4K clarity",
        results: [
            { value: "5 Days", label: "Delivered in" },
            { value: "Mobile-first", label: "Experience" },
            { value: "Conversion", label: "Focused" },
        ],
        theme: "bg-[#EAE8DC]",
        link: "/case-studies/pattanam-vaithiyar",
    },
    {
        number: "04",
        name: "Hameed Marine",
        categories: ["Web Design", "Manufacturing", "Business", "In Progress"],
        description:
            "Built a complete business website for Hameed Marine — a manufacturer of fish meal, fish oil, and fish soluble paste. The challenge was making an industrial B2B product feel credible and approachable online. Clean product presentation, clear specs, and a direct inquiry flow — built for buyers, not browsers.",
        image: "/services/img4.webp",
        imageAlt: "Hameed Marine project",
        results: [
            { value: "End-to-end", label: "Design" },
            { value: "B2B", label: "Business" },
            { value: "Industry-first", label: "Layout" },
        ],
        theme: "bg-[#E5EBE5]",
        link: "https://eternal-mars-253427.framer.app/",
    },
];

export default function Work() {
    const [maxFeaturedCaseStudies, setMaxFeaturedCaseStudies] = useState(4);

    useEffect(() => {
        let active = true;

        async function loadSettings() {
            try {
                const settings = await getGeneralSettings();

                if (active) {
                    setMaxFeaturedCaseStudies(
                        Math.max(0, settings.maxFeaturedCaseStudies)
                    );
                }
            } catch (error) {
                console.error("Unable to load homepage settings:", error);
            }
        }

        loadSettings();

        return () => {
            active = false;
        };
    }, []);
    return (
        <section
            id="work"
            className="wk relative w-full overflow-hidden bg-[#FCF5EB] px-5 py-16 text-[#0A0A0A] sm:px-10 sm:py-20 lg:px-16 lg:py-24"
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600;700;800&display=swap');
                .wk, .wk * { font-family: 'Onest', 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif; }
                @keyframes wkStarCycle {
                    0% { opacity: 0; transform: scale(0.4) rotate(0deg); }
                    4% { opacity: 1; transform: scale(1) rotate(8deg); }
                    34% { opacity: 1; transform: scale(1) rotate(54deg); }
                    37.5%, 100% { opacity: 0; transform: scale(0.4) rotate(60deg); }
                }
                .wk-star { opacity: 0; animation: wkStarCycle 8s linear infinite; }
                @media (prefers-reduced-motion: reduce) { .wk-star { opacity: 1; animation: none; } }
            `}</style>

            <div className="relative mx-auto max-w-[1440px]">

                {/* SECTION HEADING — Left-aligned bright blue heading + floating lime 4-point star */}
                <div className="mb-8 flex items-end justify-between gap-6 sm:mb-10">
                    <div>
                        <span className="inline-flex items-center rounded-[6px] bg-[#BEEBFD] px-2.5 py-1 text-[11px] font-medium tracking-[-0.01em] text-[#0A0A0A]">
                            Our Portfolio
                        </span>
                        <h2 className="mt-2.5 text-[28px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0039FF] sm:text-[32px] lg:text-[36px]">
                            Work we&apos;re proud of.
                        </h2>
                        <p className="mt-2 max-w-[540px] text-[13.5px] font-normal leading-[1.5] tracking-[-0.01em] text-[#222222]/80 sm:text-[14.5px]">
                            A curated selection of projects across performance, design and web.
                        </p>
                    </div>

                    {/* Signature tilted lime 4-point star from reference */}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 100 100"
                        className="wk-star hidden h-14 w-14 shrink-0 sm:block md:h-[72px] md:w-[72px]"
                    >
                        <path
                            d="M50 2 C56 34 66 44 98 50 C66 56 56 66 50 98 C44 66 34 56 2 50 C34 44 44 34 50 2Z"
                            fill="#CEFF00"
                            stroke="#000000"
                            strokeWidth="2.4"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>

                {/* PROJECT CARDS — Clean 2-column grid matching daren&curtis reference */}
                <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-7 lg:gap-y-12">
                    {projects.slice(0, maxFeaturedCaseStudies).map((project) => {
                        const cardClasses = `group flex min-w-0 flex-col ${project.link ? "cursor-pointer" : ""}`;

                        const cardContent = (
                            <>
                                {/* ROUNDED IMAGE CARD WITH LIME CIRCLE ARROW BUTTON */}
                                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-neutral-200">
                                    <Image
                                        src={project.image}
                                        alt={project.imageAlt}
                                        fill
                                        unoptimized
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                                    />

                                    {/* Subtle bottom scrim for badge contrast */}
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

                                    {/* Project number badge (top-left) */}
                                    <span className="absolute left-4 top-4 rounded-[6px] bg-white/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-[#0A0A0A] backdrop-blur-sm">
                                        {project.number}
                                    </span>

                                    {/* Results metrics floating pills (bottom-left) */}
                                    <div className="absolute bottom-4 left-4 right-20 flex flex-wrap gap-2">
                                        {project.results.map((result) => (
                                            <div
                                                key={result.label}
                                                className="inline-flex items-baseline gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[#0A0A0A] shadow-sm backdrop-blur-sm"
                                            >
                                                <span className="text-[11.5px] font-bold tracking-[-0.02em] text-[#0039FF] sm:text-[12px]">
                                                    {result.value}
                                                </span>
                                                <span className="text-[10px] font-medium tracking-[-0.01em] text-neutral-600">
                                                    {result.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Signature Lime Circle Arrow Button (bottom-right) */}
                                    <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#CEFF00] text-black shadow-md transition-transform duration-300 group-hover:scale-110">
                                        {project.link ? (
                                            <ArrowUpRight
                                                size={18}
                                                strokeWidth={2.4}
                                                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                            />
                                        ) : (
                                            <ArrowRight
                                                size={18}
                                                strokeWidth={2.4}
                                                className="transition-transform duration-300 group-hover:translate-x-0.5"
                                            />
                                        )}
                                    </span>
                                </div>

                                {/* META ROW BELOW IMAGE: Sky-blue category pills + Bold black title */}
                                <div className="mt-4 flex flex-col gap-2">
                                    <div className="flex flex-wrap items-center gap-2">
                                        {project.categories.map((category) => {
                                            const isInProgress = category.toLowerCase() === "in progress";

                                            return (
                                                <span
                                                    key={category}
                                                    className={`inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-[10.5px] font-medium leading-none tracking-[-0.01em] sm:text-[11px] ${isInProgress
                                                            ? "bg-[#CEFF00] text-[#0A0A0A]"
                                                            : "bg-[#BEEBFD] text-[#0A0A0A]"
                                                        }`}
                                                >
                                                    {isInProgress && (
                                                        <span className="h-1.5 w-1.5 rounded-full bg-[#0039FF]" />
                                                    )}
                                                    {category}
                                                </span>
                                            );
                                        })}

                                        <h3 className="ml-0.5 text-[15.5px] font-bold leading-[1.3] tracking-[-0.025em] text-[#0A0A0A] transition-colors duration-200 group-hover:text-[#0039FF] sm:text-[16.5px]">
                                            {project.name}
                                        </h3>
                                    </div>

                                    <p className="text-[13px] font-normal leading-[1.55] tracking-[-0.01em] text-[#333333] sm:text-[13.5px]">
                                        {project.description}
                                    </p>
                                </div>
                            </>
                        );

                        if (project.link) {
                            return (
                                <a
                                    key={project.number}
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`View ${project.name} live project`}
                                    className={cardClasses}
                                >
                                    {cardContent}
                                </a>
                            );
                        }

                        return (
                            <article key={project.number} className={cardClasses}>
                                {cardContent}
                            </article>
                        );
                    })}
                </div>

                {/* VIEW ALL CASE STUDIES CTA — Centered lime button matching reference "All Works ->" */}
                <div className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-black/10 pt-10 text-center sm:mt-14">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0039FF]">
                            Growth Enzyme Portfolio
                        </p>
                        <h4 className="mt-1 text-[15.5px] font-bold tracking-[-0.025em] text-[#0A0A0A] sm:text-[17px]">
                            Explore Verified Client Success Stories &amp; Detailed Case Studies
                        </h4>
                    </div>

                    <Link
                        href="/case-studies"
                        className="group inline-flex items-center gap-2.5 rounded-xl bg-[#CEFF00] px-7 py-3.5 text-[13px] font-bold tracking-[-0.015em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#0039FF] hover:text-[#CEFF00]"
                    >
                        View All Case Studies
                        <ArrowRight
                            size={15}
                            strokeWidth={2.5}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

            </div>
        </section>
    );
}
