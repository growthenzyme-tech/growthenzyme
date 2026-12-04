import "./hero-fonts.css";

const marqueeItems = [
  "Growth Enzyme",
  "Growth Enzyme",
  "Growth Enzyme",
  "Growth Enzyme",
  "Growth Enzyme",
  "Growth Enzyme",
];

function MarqueeSequence({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center whitespace-nowrap"
    >
          {marqueeItems.map((label, idx) => (
        <span
          key={`${label}-${idx}`}
          className="hero-ref-display ge-marquee-outline inline-flex items-center text-[44px] font-extrabold not-italic leading-[1.135] tracking-normal sm:text-[64px] lg:text-[84px] lg:leading-[95.34px]"
        >
          <span>{label}</span>
          <span className="mx-6 select-none sm:mx-8 lg:mx-10" aria-hidden="true">
            ~
          </span>
        </span>
      ))}
    </div>
  );
}

export default function WhyGrowthEnzyme() {
  return (
    <section
      aria-label="Why Growth Enzyme"
      className="relative w-full overflow-hidden bg-surface-cyan pt-6 pb-2 sm:pt-8 sm:pb-3 lg:pt-10 lg:pb-4"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left column: Heading + playful comic callout overlapping marquee boundary */}
          <div className="relative flex flex-col items-start">
            <h2 className="hero-ref-sans text-[34px] font-extrabold leading-[1.135] tracking-tight text-brand-indigo sm:text-[42px] lg:text-[48px] lg:leading-[54.48px]">
              Why Growth Enzyme?
            </h2>

            {/* Comic callout speech bubble matching reference scale with clear separation from surrounding text */}
            <div className="relative z-20 mt-10 mb-2 ml-2 sm:ml-14 sm:mt-12 sm:mb-3 lg:ml-24 lg:mt-14 lg:mb-4">
              {/* Top-right starburst spark lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 76 68"
                fill="none"
                className="pointer-events-none absolute -right-12 -top-10 h-12 w-14 text-brand-lime sm:-right-14 sm:-top-11 sm:h-14 sm:w-16"
              >
                <path
                  d="M16 54 L8 6 M32 56 L48 20 M38 62 L72 56"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative inline-block -rotate-[9deg] select-none">
                <div className="relative min-w-[260px] rounded-[22px] border-[4px] border-brand-deep bg-brand-lime px-8 py-5 text-center shadow-[6px_14px_0_var(--brand-blue)] sm:min-w-[310px] sm:rounded-[26px] sm:px-10 sm:py-6 sm:shadow-[8px_16px_0_var(--brand-blue)] lg:min-w-[340px] lg:px-12 lg:py-7 lg:shadow-[10px_18px_0_var(--brand-blue)]">
                  <span className="hero-ref-sans block text-[20px] font-extrabold leading-[1.2] tracking-tight text-text sm:text-[24px] lg:text-[28px]">
                    Average ROAS
                  </span>
                  <span className="hero-ref-sans block text-[20px] font-extrabold leading-[1.2] tracking-tight text-text sm:text-[24px] lg:text-[28px]">
                    Across Clients
                  </span>
                  <span className="hero-ref-sans mt-2 block text-[48px] font-extrabold leading-none tracking-tight text-text sm:text-[58px] lg:text-[68px]">
                    3.2×
                  </span>

                  {/* Clean seamless comic speech tail */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 56 38"
                    fill="none"
                    className="pointer-events-none absolute -bottom-[40px] right-5 h-12 w-20 overflow-visible"
                  >
                    <path d="M14 9 L50 32 L27 7 Z" fill="var(--brand-blue)" />
                    <path
                      d="M8 2 L44 26 L26 2"
                      fill="var(--brand-lime)"
                      stroke="var(--brand-deep)"
                      strokeWidth="4"
                      strokeLinejoin="round"
                    />
                    <rect x="6" y="-2" width="22" height="7" fill="var(--brand-lime)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Core growth positioning statement */}
          <div className="pb-10 sm:pb-14 lg:pb-16 lg:pt-1">
            <p className="hero-ref-sans max-w-[560px] text-[20px] font-normal leading-[1.55] text-text sm:text-[23px] lg:text-[26px] lg:leading-[43px]">
              From traffic to conversions, brand to automation — we cover every
              growth lever.
            </p>
          </div>
        </div>
      </div>

      {/* Running full-width Growth Enzyme marquee band */}
       <div className="relative z-10 -mt-6 w-full overflow-hidden bg-surface-cyan-light py-6 sm:py-7 lg:py-8">
        <div className="ge-marquee-track">
          <MarqueeSequence />
          <MarqueeSequence ariaHidden />
        </div>
      </div>
    </section>
  );
}

