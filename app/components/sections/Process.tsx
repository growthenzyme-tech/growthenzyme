
import {
    Search,
    Lightbulb,
    TrendingUp,
    ChartNoAxesCombined,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Diagnose",
        description:
            "We audit your digital presence, channels, and competitors to find real growth gaps.",
        detail: "Audit & Growth Gaps",
        icon: Search,
    },
    {
        number: "02",
        title: "Strategise",
        description:
            "We build a custom, data-informed growth plan aligned to your business goals and timelines.",
        detail: "Planning & Strategy",
        icon: Lightbulb,
    },
    {
        number: "03",
        title: "Execute",
        description:
            "We build, launch, and manage every channel — no handoffs, no confusion.",
        detail: "Execution & Management",
        icon: TrendingUp,
    },
    {
        number: "04",
        title: "Optimise",
        description:
            "We track, test, and continuously improve based on real performance data.",
        detail: "Tracking & Improvement",
        icon: ChartNoAxesCombined,
    },
];

export default function Process() {
    const marqueePhrase = "Social-first digital agency";

    return (
        <section
            id="process"
            className="pr relative w-full overflow-hidden text-white"
        >
            <style>{`
                @import url('https://fonts.cdnfonts.com/css/proxima-nova-2');
                @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,SOFT,wght@9..144,100,400;9..144,100,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                .pr, .pr * { font-family: 'Proxima Nova', 'proxima-nova', 'Plus Jakarta Sans', system-ui, sans-serif; }
                .pr .pr-num { font-family: 'Fraunces', Georgia, serif; font-variation-settings: 'SOFT' 100; }
                @keyframes prMarquee {
                    from { transform: translate3d(0, 0, 0); }
                    to { transform: translate3d(-50%, 0, 0); }
                }
                .pr-marquee-track {
                    display: flex;
                    width: max-content;
                    animation: prMarquee 22s linear infinite;
                    will-change: transform;
                }
                .pr-outline-text {
                    color: transparent;
                    -webkit-text-stroke: 1.35px #000000;
                }
                @media (prefers-reduced-motion: reduce) {
                    .pr-marquee-track { animation: none; }
                }
            `}</style>

            {/* BLUE PROCESS BAND */}
            <div className="w-full bg-[#0039FF] px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
                <div className="mx-auto max-w-[1440px]">

                {/* TOP HEADER ROW — Left bold 48px heading, right-aligned 26px subheading */}
                <div className="grid grid-cols-1 items-baseline gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
                    <div>
                        <span className="inline-flex items-center gap-2 text-[16px] font-semibold uppercase tracking-[0.12em] text-[#CEFF00]">
                            <span className="h-2 w-2 rounded-full bg-[#CEFF00]" />
                            How We Work
                        </span>
                        <h2 className="mt-2 text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white md:text-[48px]">
                            Our process, simplified.
                        </h2>
                    </div>

                    <p className="text-[20px] font-normal leading-[1.4] tracking-[-0.01em] text-white/95 md:text-[26px] lg:justify-self-end lg:text-right">
                        We don&apos;t do guesswork. Every project follows a structured
                        growth methodology designed to turn ideas into meaningful
                        results.
                    </p>
                </div>

                {/* NUMBERED HORIZONTAL ROWS (01–04) */}
                <div className="mt-10 sm:mt-12">
                    {steps.map((step) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className="group -mx-4 grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 rounded-[14px] border-b border-white/25 px-4 py-6 transition-all duration-200 hover:border-transparent hover:bg-white/[0.14] sm:-mx-5 sm:gap-x-7 sm:px-5 sm:py-7 lg:grid-cols-[68px_245px_1fr_auto_auto]"
                            >
                                {/* STEP NUMBER (30px) */}
                                <span className="pr-num text-[26px] font-normal leading-none tracking-[-0.02em] text-white transition-opacity duration-200 group-hover:opacity-65 md:text-[30px]">
                                    {step.number}
                                </span>

                                {/* ICON + LIME PROCESS NAME (32px) */}
                                <div className="flex items-center gap-3 transition-opacity duration-200 group-hover:opacity-65">
                                    <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/10 text-[#CEFF00] sm:inline-flex">
                                        <Icon size={16} strokeWidth={2} />
                                    </span>
                                    <h3 className="text-[26px] font-bold leading-none tracking-[-0.02em] text-[#CEFF00] md:text-[32px]">
                                        {step.title}
                                    </h3>
                                </div>

                                {/* DESCRIPTION (16px) */}
                                <p className="col-span-2 text-[16px] font-normal leading-[1.5] tracking-[-0.01em] text-white/85 transition-opacity duration-200 group-hover:opacity-75 lg:col-span-1 lg:max-w-[540px]">
                                    {step.description}
                                </p>

                                {/* DETAIL LABEL (16px) */}
                                <span className="hidden rounded-[6px] bg-white/10 px-3 py-1.5 text-[16px] font-medium tracking-[-0.01em] text-white/90 xl:inline-flex">
                                    {step.detail}
                                </span>

                                {/* LIME RIGHT ARROW */}
                                <span className="col-start-3 row-start-1 flex items-center justify-end text-[#CEFF00] transition-opacity duration-200 group-hover:opacity-65 lg:col-start-auto lg:row-start-auto">
                                    <ArrowRight
                                        size={18}
                                        strokeWidth={2.2}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </span>
                            </article>
                        );
                    })}
                </div>

                {/* BOTTOM-LEFT LIME CTA BUTTON (16px) */}
                <div className="mt-10 sm:mt-11">
                    <a
                        href="#work"
                        className="group inline-flex items-center gap-2.5 rounded-[8px] bg-[#CEFF00] px-6 py-3.5 text-[16px] font-bold tracking-[-0.01em] text-[#0A0A0A] transition-colors duration-200 hover:bg-white hover:text-[#0039FF]"
                    >
                        Simple steps. Meaningful growth.
                        <ArrowRight
                            size={16}
                            strokeWidth={2.4}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                    </a>
                </div>

                </div>
            </div>

            {/* LIME ANIMATED MARQUEE BAND BELOW PROCESS */}
            <div className="w-full overflow-hidden bg-[#CEFF00] py-10 sm:py-12">
                <div className="pr-marquee-track">
                    {[0, 1].map((dup) => (
                        <div
                            key={dup}
                            aria-hidden={dup === 1}
                            className="flex shrink-0 items-center"
                        >
                            {Array.from({ length: 4 }).map((_, idx) => (
                                <span
                                    key={idx}
                                    className="pr-outline-text inline-flex items-center whitespace-nowrap text-[34px] font-semibold leading-none tracking-[-0.01em] sm:text-[44px] lg:text-[52px]"
                                >
                                    <span>{marqueePhrase}</span>
                                    <span className="mx-5 sm:mx-7">~</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
