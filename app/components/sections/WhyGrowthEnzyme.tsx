const marqueeItems = ["Growth Enzyme", "Growth Enzyme", "Growth Enzyme", "Growth Enzyme"];

export default function WhyGrowthEnzyme() {
  return (
    <section aria-labelledby="why-growth-enzyme-title" className="overflow-hidden bg-[#BEEBFE]">
      <div className="relative mx-auto min-h-[456px] max-w-[1920px] px-6 pt-14 sm:px-10 sm:pt-16 lg:px-[4.3%] lg:pt-[76px]">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-12">
          <h2
            id="why-growth-enzyme-title"
            className="hero-ref-sans m-0 text-[3rem] font-extrabold leading-[1.135] text-[#0039FF]"
          >
            Why Growth Enzyme
          </h2>
          <p className="hero-ref-sans m-0 max-w-[820px] text-[clamp(1.25rem,1.36vw,1.625rem)] font-normal leading-[1.654] text-[rgba(21,16,16,0.8)]">
            From traffic to conversions, brand to automation — we cover every
            growth lever.
          </p>
        </div>

        <svg
          className="pointer-events-none absolute left-[18%] top-[270px] hidden h-[190px] w-[390px] -rotate-[11deg] lg:block"
          viewBox="0 0 390 190"
          role="img"
          aria-label="Average ROAS across clients: 3.2 times"
        >
          <path d="M34 25 Q34 8 53 8 H339 Q358 8 358 27 V126 Q358 143 340 143 H324 L348 181 L255 143 H54 Q34 143 34 124 Z" fill="#0039FF" stroke="#151010" strokeWidth="7" strokeLinejoin="round" />
          <path d="M25 16 Q25 1 44 1 H330 Q349 1 349 20 V119 Q349 136 331 136 H315 L339 174 L246 136 H45 Q25 136 25 117 Z" fill="#CEFF00" stroke="#151010" strokeWidth="7" strokeLinejoin="round" />
          <text x="48" y="68" fill="#0039FF" fontFamily="Proxima Nova, sans-serif" fontSize="24" fontWeight="700">Average ROAS</text>
          <text x="48" y="99" fill="#0039FF" fontFamily="Proxima Nova, sans-serif" fontSize="24" fontWeight="700">Across Clients</text>
          <text x="48" y="133" fill="#0039FF" fontFamily="Proxima Nova, sans-serif" fontSize="38" fontWeight="800">3.2×</text>
        </svg>

        <svg className="pointer-events-none absolute left-[37%] top-[155px] hidden h-[115px] w-[110px] lg:block" viewBox="0 0 110 115" aria-hidden="true">
          <path d="M34 7 L37 51 M96 25 L65 61 M105 78 L70 79" fill="none" stroke="#0039FF" strokeWidth="4" strokeLinecap="round" />
        </svg>

        <aside
          className="absolute right-0 top-[76px] hidden h-[240px] w-[74px] flex-col items-center justify-between bg-white py-5 text-[#080808] lg:flex"
          aria-label="Honors"
        >
          <span className="font-heading text-[30px] font-black leading-none">W.</span>
          <span className="hero-ref-sans [writing-mode:vertical-rl] rotate-180 text-[16px] font-bold tracking-[0.06em]">Honors</span>
        </aside>
      </div>

      <div className="growth-enzyme-marquee bg-[#D4F2FF] py-5 sm:py-6" aria-label="Growth Enzyme">
        <div className="growth-enzyme-marquee-track" aria-hidden="true">
          {marqueeItems.map((item, index) => (
            <span className="ge-marquee-text growth-enzyme-marquee-item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
