const marqueeItems = ["Growth Enzyme", "Growth Enzyme", "Growth Enzyme", "Growth Enzyme"];

export default function WhyGrowthEnzyme() {
  return (
    <section
      aria-labelledby="why-growth-enzyme-title"
      className="overflow-hidden bg-[#BEEBFE]"
    >
      <div className="mx-auto grid min-h-[456px] max-w-[1920px] grid-cols-1 gap-8 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-12 lg:px-[4.3%] lg:py-[76px]">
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

      <div className="growth-enzyme-marquee border-t border-[#0039FF]/10 py-5 sm:py-6" aria-label="Growth Enzyme">
        <div className="growth-enzyme-marquee-track" aria-hidden="true">
          {marqueeItems.map((item, index) => (
            <span className="hero-ref-display growth-enzyme-marquee-item" key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
