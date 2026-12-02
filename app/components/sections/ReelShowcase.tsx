import { Megaphone, Workflow, Palette, Search, Code2, Video } from "lucide-react";
import "./hero-fonts.css";

const reelSlots = [
  { id: "01", label: "Performance Marketing", line1: "Performance", line2: "Marketing", Icon: Megaphone },
  { id: "02", label: "Business Automation", line1: "Business", line2: "Automation", Icon: Workflow },
  { id: "03", label: "Design Creatives", line1: "Design", line2: "Creatives", Icon: Palette },
  { id: "04", label: "Search Engine Optimisation", line1: "Search Engine", line2: "Optimisation", Icon: Search },
  { id: "05", label: "Web Design & Development", line1: "Web Design &", line2: "Development", Icon: Code2 },
  { id: "06", label: "Video Production & Editing", line1: "Video Production", line2: "& Editing", Icon: Video },
] as const;

export default function ReelShowcase() {
  return (
    <section
      aria-label="Featured Social Reels"
      className="relative w-full bg-[#BEEBFE] px-5 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-14 lg:px-10 lg:pt-32"
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-10 xl:gap-12">
          {reelSlots.map((item) => {
            const Icon = item.Icon;
            return (
              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_12px_30px_rgba(12,24,105,0.08)] transition-transform duration-300 hover:-translate-y-1.5"
              >
                {/* 9:16 vertical video container placeholder ready for service reel upload */}
                <div className="relative flex aspect-[9/15] w-full flex-col items-center justify-center gap-3 border-b border-[#BEEBFE]/60 bg-[#E2F4FF] px-3 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0039FF]/30 bg-[#0039FF]/10 text-[#0039FF] shadow-[0_0_0_8px_rgba(0,57,255,0.12)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="hero-ref-sans text-[16px] font-extrabold tracking-tight text-[#151010]">
                    {item.label}
                  </span>
                  <span className="hero-ref-sans text-[11px] font-bold uppercase tracking-wider text-[#151010]/55">
                    Reel
                  </span>
                </div>

                {/* White footer space showing larger 2-line service title with no numbering */}
                <div className="flex min-h-[78px] flex-1 items-center justify-center bg-white px-2.5 py-4 text-center">
                  <span className="hero-ref-sans block text-[15px] xl:text-[17px] font-extrabold leading-[1.2] tracking-tight text-[#151010]">
                    <span className="block">{item.line1}</span>
                    <span className="block">{item.line2}</span>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
