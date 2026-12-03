"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { JSX } from "react";

/* ── Palette sampled from darencurtis.sk/en/ ── */
const BLUE = "#0039FF";
const LIME = "#CEFF00";
const SKY = "#BEEBFD";
const FIELD = "#ADE1F5";
const INK = "#000000";
const SECTION_ABOVE = "#FCF5EB"; // White background on top wave
const LINE = "#AED9E9";

const services = [
    { id: "01", name: "Performance Marketing", href: "/#services" },
    { id: "02", name: "SEO", href: "/#services" },
    { id: "03", name: "Web Design", href: "/#services" },
    { id: "04", name: "Automation", href: "/#services" },
    { id: "05", name: "Creatives", href: "/#services" },
    { id: "06", name: "Video", href: "/#services" },
];

const socials = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/growth-enzyme/posts/",
        icon: (
            <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20.44 13.4c0-3.1-1.65-4.9-4.3-4.9-1.4 0-2.4.7-2.9 1.5V8.5H9.9V20h3.4v-6.2c0-1.6.7-2.6 2-2.6 1.3 0 1.8 1 1.8 2.6V20h3.4v-6.6Z" />
        ),
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/growthenzyme/",
        icon: (
            <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z" />
        ),
    },
    {
        name: "Facebook",
        href: "https://www.facebook.com/growthenzyme/",
        icon: (
            <path d="M13.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.7 1.8-1.7h1.5V3.4S15.5 3.2 14.3 3.2c-2.6 0-4.3 1.6-4.3 4.4v2.2H7.2V13H10v8h3.5Z" />
        ),
    },
    {
        name: "Threads",
        href: "https://www.threads.net/@growthenzyme",
        icon: (
            <text x="12" y="18" textAnchor="middle" fontSize="17" fontWeight="800">@</text>
        ),
    },
    {
        name: "X (Twitter)",
        href: "https://x.com/growthenzyme",
        icon: (
            <path d="M17.8 3h3l-6.5 7.5L22 21h-6l-4.7-6.1L5.9 21h-3l7-8L2.5 3h6.1l4.2 5.6L17.8 3Zm-1 16.2h1.7L7.7 4.7H5.9l10.9 14.5Z" />
        ),
    },
];

const infoCells: {
    label: string;
    value: string;
    href: string;
    icon: JSX.Element;
}[] = [
        {
            label: "Office",
            value: "Growth Enzyme",
            href: "",
            icon: (
                <path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M3 21h18M8 8h2M8 12h2M8 16h2" />
            ),
        },
        {
            label: "Email",
            value: "contact@growthenzyme.com",
            href: "mailto:contact@growthenzyme.com",
            icon: <path d="M3 6h18v12H3zM3 7l9 7 9-7" />,
        },
        {
            label: "Direct Line",
            value: "+91 88074 57959",
            href: "tel:+918807457959",
            icon: (
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            ),
        },
    ];

function ArrowRight({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={`h-[18px] w-[18px] ${className}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
    );
}

function Chevron() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-[18px] w-[18px] shrink-0"
            fill="none"
            stroke={BLUE}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m9 5 7 7-7 7" />
        </svg>
    );
}

/* Smooth continuous sinusoidal wave tile: 300 x 28 */
const CURVE = "M0 22 C55 22 95 6 150 6 C205 6 245 22 300 22";
const tile = (fill: string, below: boolean) =>
    `url("data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='28' viewBox='0 0 300 28'><path d='${CURVE} V${below ? 28 : 0} H0 Z' fill='${fill}'/></svg>`
    )}")`;
const WAVE_BOTTOM = tile(SKY, true);
const WAVE_TOP = tile(SECTION_ABOVE, false);

export default function Footer() {
    const [email, setEmail] = useState("");
    const [agree, setAgree] = useState(false);
    const [sent, setSent] = useState(false);

    const onSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email.trim() || !agree) return;
        setSent(true);
        setEmail("");
    };

    const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
const waveRef = useRef<SVGSVGElement>(null);

useEffect(() => {
    const wave = waveRef.current;
    if (!wave) return;

    const animation = gsap.to(wave, {
        x: 18,
        duration: 5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
    });

    return () => {
        animation.kill();
    };
}, []);
    return (
        <footer
            id="contact"
            className="ft relative z-30 w-full [overflow-x:clip]"
            style={{ background: SKY, color: INK }}
        >
<style>{`
    @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap');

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

    @font-face {
        font-family: 'Transformata Sans';
        src: url('/fonts/TransformaSans-Medium.ttf') format('truetype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Transforma Script';
        src: url('/fonts/TransformaScript-Medium.ttf') format('truetype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
    }

    .ft,
    .ft * {
        font-family: 'Proxima Nova', 'Poppins', system-ui, sans-serif !important;
    }

    .ft .font-transformata-sans,
    .ft .font-transformata-sans * {
        font-family: 'Transformata Sans', sans-serif !important;
    }

    .ft .font-transforma-script,
    .ft .font-transforma-script * {
        font-family: 'Transforma Script', cursive !important;
    }

    @keyframes ftDrift {
        from {
            background-position-x: 0;
        }
        to {
            background-position-x: -300px;
        }
    }

    @keyframes ftStarCycle {
        0%, 72% {
            opacity: 0;
            transform: scale(0.3) rotate(0deg);
        }
        76% {
            opacity: 1;
            transform: scale(1) rotate(35deg);
        }
        96% {
            opacity: 1;
            transform: scale(1) rotate(325deg);
        }
        100% {
            opacity: 0;
            transform: scale(0.3) rotate(360deg);
        }
    }

    @keyframes ftSpin {
        to {
            transform: rotate(360deg);
        }
    }

    .ft-wave {
        animation: ftDrift 2.2s linear infinite;
    }

    .ft-star {
        opacity: 0;
        animation: ftStarCycle 8s linear infinite;
    }

    .ft-spin {
        animation: ftSpin 16s linear infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        .ft-wave,
        .ft-spin,
        .ft-star {
            animation: none;
        }
    }
`}</style>

            {/* ───────── CTA BAND ───────── */}
            <div
                className="relative px-6 pb-20 pt-16 text-center md:pb-24 md:pt-20"
                style={{ background: BLUE }}
            >
                {/* Top-right cresting ocean wave swoosh (matched to darencurtis.sk reference) */}
                <svg
                ref={waveRef}
                    aria-hidden="true"
                    viewBox="0 0 260 440"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute right-0"
                    style={{
                        width: "clamp(150px, 16vw, 270px)",
                        height: "auto",
                        bottom: "calc(100% - 42px)",
                        zIndex: 2,
                    }}
                >
                    <path
                        d="M260 20 C226 12 172 24 126 64 C116 72 108 79 101 85 C107 82 113 78 117 76 C96 100 84 122 86 135 C88 139 91 139 95 135 C84 156 82 178 89 194 C91 198 94 196 95 190 C97 176 100 167 105 163 C108 161 111 169 114 172 C118 175 121 168 121 156 C121 142 126 129 134 124 C128 136 125 148 128 156 C131 162 137 159 144 150 C153 139 161 130 169 127 C194 142 214 174 214 222 C214 282 190 342 144 384 C108 416 62 426 0 426 V440 H260 Z"
                        fill={BLUE}
                    />
                </svg>

                {/* Top wave (section above -> blue) */}
                <div
                    aria-hidden="true"
                    className="ft-wave pointer-events-none absolute inset-x-0 top-[-1px] h-[28px]"
                    style={{
                        backgroundImage: WAVE_TOP,
                        backgroundRepeat: "repeat-x",
                        backgroundSize: "300px 28px",
                    }}
                />

<h2 className="font-transforma-script text-[44px] font-normal leading-[1.1] tracking-tight text-white">
    Ready To Catalyze Your Growth?
</h2>

              <p
    className="text-[48px] font-extrabold leading-[1.1] tracking-tight"
    style={{ color: LIME }}
>
    We Got You!
</p>

<Link
    href="/#contact"
    className="group mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-[#CEFF00] bg-transparent px-6 py-3 text-[16px] font-bold text-[#CEFF00] transition-colors duration-300 hover:bg-[#CEFF00] hover:text-[#0039FF]"
    style={{
    transition: "transform 80ms ease-out, background-color 300ms ease, color 300ms ease",
}}
onMouseMove={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left - rect.width / 2) * 0.65;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.65;

    e.currentTarget.style.transform = `translate(
        ${Math.max(-25, Math.min(25, x))}px,
        ${Math.max(-25, Math.min(25, y))}px
    )`;
}}
onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translate(0, 0)";
}}
>
    Get in Touch
    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
</Link>

                {/* Bottom wave (blue -> sky) */}
                <div
                    aria-hidden="true"
                    className="ft-wave pointer-events-none absolute inset-x-0 bottom-[-1px] h-[28px]"
                    style={{
                        backgroundImage: WAVE_BOTTOM,
                        backgroundRepeat: "repeat-x",
                        backgroundSize: "300px 28px",
                    }}
                />

                {/* Rotating lime 4-point star (takes 6s to appear, visible 2s, disappears) */}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    className="ft-star pointer-events-none absolute bottom-[-8px] left-[12%] h-[60px] w-[60px] md:h-[84px] md:w-[84px]"
                >
                    <path
                        d="M50 2 C56 34 66 44 98 50 C66 56 56 66 50 98 C44 66 34 56 2 50 C34 44 44 34 50 2Z"
                        fill={LIME}
                        stroke={INK}
                        strokeWidth="2.4"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            {/* ───────── BODY ───────── */}
            <div className="px-6 pb-5 pt-6 sm:px-10 lg:px-20">
                <div className="mx-auto max-w-[1760px]">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.75fr_1.05fr_0.8fr] lg:gap-8">
                        {/* Services */}
                        <div>
                            <h3 className="text-[28px] font-normal leading-[1.15] tracking-[-0.025em] sm:text-[30px]">
                                Services
                            </h3>
                            <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
                                {services.map((service) => (
                                    <li key={service.id}>
                                        <Link
                                            href={service.href}
                                            className="group flex items-center gap-2.5 text-[13.5px] font-medium leading-[1.4] tracking-[-0.01em] sm:text-[16px]"
                                        >
                                            <Chevron />
                                            <span className="transition-colors duration-200 group-hover:text-[#0039FF]">
                                                {service.name}
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Newsletter */}
                        <div>
                            <h3 className="text-[28px] font-normal leading-[1.15] tracking-[-0.025em] sm:text-[30px]">
                                Don&apos;t Miss Out!
                            </h3>
                            <p className="mt-5 text-[13.5px] font-medium leading-[1.4] tracking-[-0.01em] sm:text-[16px]">
                                Subscribe to our newsletter
                            </p>

                            {sent ? (
                                <p
                                    className="mt-3 rounded-xl px-5 py-3.5 text-[13.5px] font-semibold tracking-[-0.01em] sm:text-[16px]"
                                    style={{ background: LIME }}
                                >
                                    Thank you — you&apos;re on the list.
                                </p>
                            ) : (
                                <form onSubmit={onSubscribe} className="mt-3">
                                    <div className="flex flex-col overflow-hidden rounded-xl sm:flex-row">
                                        <input
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Your email address"
                                            className="min-w-0 flex-1 px-5 py-3 text-[13.5px] font-normal tracking-[-0.01em] outline-none placeholder:text-[#0039FF]/45 sm:px-5 sm:py-3.5 sm:text-[16px]"
                                            style={{ background: FIELD }}
                                        />
                                        <button
                                            type="submit"
                                            className="group inline-flex cursor-pointer items-center justify-center gap-3 px-6 py-3 text-[13.5px] font-bold tracking-[-0.01em] sm:px-6 sm:py-3.5 sm:text-[16px]"
                                            style={{ background: LIME }}
                                        >
                                            Subscribe
                                            <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                                        </button>
                                    </div>
                                    <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-[12px] font-normal tracking-[-0.01em] sm:text-[16px]">
                                        <input
                                            type="checkbox"
                                            required
                                            checked={agree}
                                            onChange={(e) => setAgree(e.target.checked)}
                                            className="h-5 w-5 shrink-0 cursor-pointer rounded-md border-2 accent-[#0039FF]"
                                            style={{ borderColor: BLUE }}
                                        />
                                        I agree to the processing of personal data (GDPR)
                                    </label>
                                </form>
                            )}
                        </div>

                        {/* Connect */}
                        <div className="lg:justify-self-end">
                            <h3 className="text-[28px] font-normal leading-[1.15] tracking-[-0.025em] sm:text-[30px] lg:whitespace-nowrap">
                                Connect With Us
                            </h3>
                            <div className="mt-5 flex flex-wrap gap-3 lg:justify-end">
                                {socials.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        className="flex h-[42px] w-[42px] items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 hover:scale-110"
                                        style={{ background: LIME }}
                                    >
                                        <svg viewBox="0 0 24 24" className="h-[20px] w-[20px]" fill={INK}>
                                            {social.icon}
                                        </svg>
                                    </a>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={toTop}
                                aria-label="Back to top"
                                className="group relative mt-3 flex h-[106px] w-[106px] cursor-pointer items-center justify-center lg:ml-auto"
                            >
                                <svg
                                    viewBox="0 0 130 130"
                                    className="ft-spin absolute inset-0 h-full w-full"
                                >
                                    <defs>
                                        <path
                                            id="ft-circ"
                                            d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0"
                                        />
                                    </defs>
                                    <text fontSize="10.5" fontWeight="700" letterSpacing="0.04em" fill={INK}>
                                        <textPath
                                            href="#ft-circ"
                                            textLength="305"
                                            lengthAdjust="spacing"
                                        >
                                            “ TAKE ME TO THE TOP ” TAKE ME TO THE TOP ”
                                        </textPath>
                                    </text>
                                </svg>
                                <span
                                    className="flex h-[50px] w-[50px] items-center justify-center rounded-full transition-transform duration-300 group-hover:-translate-y-1"
                                    style={{ background: LIME }}
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-5 w-5"
                                        fill="none"
                                        stroke={INK}
                                        strokeWidth="2.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M12 19V5M5 12l7-7 7 7" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* 3-cell bordered info strip */}
                    <div
                        className="mt-7 grid grid-cols-1 overflow-hidden rounded-[24px] border md:grid-cols-3"
                        style={{ borderColor: LINE }}
                    >
                        {infoCells.map((cell, i) => (
                            <div
                                key={cell.label}
                                className={`flex items-center gap-4 px-5 py-4 lg:px-6 lg:py-5 ${i > 0 ? "border-t md:border-t-0 md:border-l" : ""
                                    }`}
                                style={{ borderColor: LINE }}
                            >
                                <span className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-md bg-white">
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-7 w-7"
                                        fill="none"
                                        stroke={BLUE}
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        {cell.icon}
                                    </svg>
                                </span>
                                <div className="min-w-0 text-[12.5px] leading-[1.35] tracking-[-0.01em] sm:text-[16px]">
                                    <p className="font-normal text-black/70">{cell.label}</p>
                                    {cell.href ? (
                                        <a
                                            href={cell.href}
                                            className="block break-words font-semibold hover:text-[#0039FF]"
                                        >
                                            {cell.value}
                                        </a>
                                    ) : (
                                        <p className="break-words font-semibold">{cell.value}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="mt-5 flex items-center justify-center text-[12px] font-semibold tracking-[-0.01em] sm:text-[12.5px]">
                        <span>© {new Date().getFullYear()} Growth Enzyme. All rights reserved.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
