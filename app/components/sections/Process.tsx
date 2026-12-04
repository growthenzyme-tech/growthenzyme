
import {
    Search,
    Lightbulb,
    TrendingUp,
    ChartNoAxesCombined,
    ArrowRight,
} from "lucide-react";
import Image from "next/image";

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

export default function Process() {
    const marqueePhrase = "Growth Enzyme ";

    return (
        <section
            id="process"
            className="pr relative w-full overflow-hidden text-on-blue"
        >
<style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,SOFT,wght@9..144,100,400;9..144,100,500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

    /* Proxima Nova */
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

    /* Transformata Sans */
    @font-face {
        font-family: 'Transformata Sans';
        src: url('/fonts/TransformataSans-Medium.ttf') format('truetype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
    }

    /* Transforma Script */
    @font-face {
        font-family: 'Transforma Script';
        src: url('/fonts/TransformaScript-Medium.ttf') format('truetype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
    }

    /* Default font for the Process section */
    .pr,
    .pr * {
        font-family: 'Proxima Nova', 'Plus Jakarta Sans', system-ui, sans-serif !important;
    }

    /* Font utility classes */
    .pr .font-transformata-sans,
    .pr .font-transformata-sans * {
        font-family: 'Transformata Sans', sans-serif !important;
    }

    .pr .font-transforma-script,
    .pr .font-transforma-script * {
        font-family: 'Transforma Script', cursive !important;
    }

    /* Process step numbers */
    .pr .pr-num {
        font-family: 'Fraunces', Georgia, serif !important;
        font-variation-settings: 'SOFT' 100;
    }

    /* Marquee animation */
    @keyframes prMarquee {
        from {
            transform: translate3d(0, 0, 0);
        }
        to {
            transform: translate3d(-50%, 0, 0);
        }
    }

    .pr-marquee-track {
        display: flex;
        width: max-content;
        animation: prMarquee 22s linear infinite;
        will-change: transform;
    }

    .pr-logo-track {
        display: flex;
        width: max-content;
        animation: prMarquee 32s linear infinite;
        will-change: transform;
    }

    .pr-logo-track-reverse {
        animation-direction: reverse;
    }

    /* Outlined marquee text */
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
            <div
                role="region"
                aria-label="Selected clients"
                className="w-full overflow-hidden bg-brand-blue py-8 sm:py-10"
            >
                {clientRows.map((row, rowIndex) => (
                    <div
                        key={rowIndex}
                        className={`pr-logo-track ${rowIndex === 1 ? "pr-logo-track-reverse mt-7 sm:mt-9" : ""}`}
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
                                        className="flex h-[92px] w-[128px] shrink-0 items-center justify-center rounded-xl bg-surface-white p-3 sm:h-[102px] sm:w-[144px]"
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
            </div>

            {/* BLUE PROCESS BAND */}
            <div className="w-full bg-brand-blue px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
                <div className="mx-auto max-w-[1440px]">

                {/* TOP HEADER ROW — Left bold 48px heading, right-aligned 26px subheading */}
                <div className="grid grid-cols-1 items-baseline gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
                    <div>
                   
                        <h2 className="mt-2 translate -y-3 text-[36px] font-extrabold leading-[1.08] tracking-[-0.025em] text-on-blue md:text-[48px]">
                            Our process, simplified.
                        </h2>
                    </div>

                    <p className="text-[20px] font-normal leading-[1.4] tracking-[-0.01em] text-on-blue/95 md:text-[26px] lg:justify-self-end lg:text-right">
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
                                className="group -mx-4 grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 rounded-[14px] border-b border-blue-divider px-4 py-6 transition-all duration-200 hover:border-transparent hover:bg-surface-white/[0.14] sm:-mx-5 sm:gap-x-7 sm:px-5 sm:py-7 lg:grid-cols-[68px_245px_1fr_auto_auto]"
                            >
                                {/* STEP NUMBER (30px) */}
                                <span className="pr-num text-[26px] font-normal leading-none tracking-[-0.02em] text-on-blue transition-opacity duration-200 group-hover:opacity-65 md:text-[30px]">
                                    {step.number}
                                </span>

                                {/* ICON + LIME PROCESS NAME (32px) */}
                                <div className="flex items-center gap-3 transition-opacity duration-200 group-hover:opacity-65">
                                    <span className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-lime text-text sm:inline-flex">
                                        <Icon size={16} strokeWidth={2} />
                                    </span>
                                    <h3 className="text-[26px] font-extrabold leading-none tracking-[-0.02em] text-on-blue md:text-[32px]">
                                        {step.title}
                                    </h3>
                                </div>

                                {/* DESCRIPTION (16px) */}
                                <p className="col-span-2 text-[16px] font-normal leading-[1.5] tracking-[-0.01em] text-on-blue transition-opacity duration-200 group-hover:opacity-75 lg:col-span-1 lg:max-w-[540px]">
                                    {step.description}
                                </p>

                                {/* DETAIL LABEL (16px) */}
                                <span className="hidden rounded-[6px] bg-brand-indigo px-3 py-1.5 text-[16px] font-medium tracking-[-0.01em] text-on-blue xl:inline-flex">
                                    {step.detail}
                                </span>

                                {/* LIME RIGHT ARROW */}
                                <span className="col-start-3 row-start-1 flex items-center justify-end text-on-blue transition-opacity duration-200 group-hover:opacity-65 lg:col-start-auto lg:row-start-auto">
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


                </div>
            </div>

            {/* LIME ANIMATED MARQUEE BAND BELOW PROCESS */}
      <div className="w-full overflow-hidden bg-brand-lime py-8 sm:py-10">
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
                        className="pr-outline-text inline-flex items-center whitespace-nowrap text-[34px] font-medium leading-none tracking-[-0.01em] sm:text-[44px] lg:text-[84px]"
                    >
                        <span className="font-transformata-sans">
                            {marqueePhrase}
                        </span>

                        <span className="font-transforma-script mx-5 sm:mx-7">
                            ~
                        </span>
                    </span>
                ))}
            </div>
        ))}
    </div>
</div>
        </section>
    );
}
