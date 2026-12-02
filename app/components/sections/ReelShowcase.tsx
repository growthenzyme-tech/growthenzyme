import { Megaphone, Workflow, Palette, Search, Code2, Video } from "lucide-react";
import "./hero-fonts.css";

const reelSlots = [
  {
    id: "01",
    label: "Performance Marketing",
    category: "Paid Media",
    video: "/videos/meta.mp4",
    desc: "Google Ads, Meta Ads, and multi-channel campaigns engineered for measurable ROAS.",
    Icon: Megaphone,
  },
  {
    id: "02",
    label: "Business Automation",
    category: "Operations",
    video: "/videos/reels/busniess.mp4",
    desc: "n8n-powered workflows that eliminate repetitive tasks and scale your operations.",
    Icon: Workflow,
  },
  {
    id: "03",
    label: "Search Engine Optimisation",
    category: "SEO",
    video: "/videos/seo.mp4",
    desc: "On-page, off-page, technical SEO and backlink strategies that drive sustainable organic growth.",
    Icon: Search,
  },
  {
    id: "04",
    label: "Design Creatives",
    category: "Brand",
    video: "/videos/design.mp4",
    desc: "Scroll-stopping posters, social creatives and brand assets that convert attention into action.",
    Icon: Palette,
  },
  {
    id: "05",
    label: "Web Design & Development",
    category: "Web",
    video: "/videos/web.mp4",
    desc: "High-converting websites and landing pages built for performance, not just looks.",
    Icon: Code2,
  },
  {
    id: "06",
    label: "Video Production & Editing",
    category: "Content",
    video: "/videos/editing.mp4",
    desc: "From concept to cut — reels, ads, and brand films that tell your growth story.",
    Icon: Video,
  },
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
                className="perspective-[1000px] group"
              >
                <div
                  className="flip-inner relative w-full aspect-[9/16] rounded-[22px] overflow-hidden shadow-[0_12px_30px_rgba(12,24,105,0.12)] transition-all duration-500 group-hover:shadow-[0_24px_60px_rgba(12,24,105,0.25)] transform-style-[preserve-3d] transition-transform duration-700 group-hover:rotate-y-[180deg]"
                >
                  {/* FRONT: video background */}
                  <div
                    className="flip-front absolute inset-0 backface-hidden flex flex-col justify-between p-4"
                  >
                    <video
                      src={item.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover brightness-90 contrast-110 saturate-105"
                      poster=""
                    />
                    <div className="z-10 flex flex-col items-start justify-end h-full w-full p-4">
                      <div className="flex items-center gap-2 rounded-full border border-white/40 bg-[#0039FF]/70 px-3 py-1.5 backdrop-blur-md">
                        <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                        <span className="hero-ref-sans text-[11px] font-bold uppercase tracking-tighter text-white">
                          {item.category}
                        </span>
                      </div>
                      <span className="mt-4 hero-ref-sans text-[18px] xl:text-[22px] font-extrabold tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                        {item.label}
                      </span>
                    </div>
                  </div>

                  {/* BACK: description */}
                  <div
                    className="flip-back absolute inset-0 backface-hidden rotate-y-[180deg] flex flex-col items-center justify-center p-6 text-center bg-[#0039FF] border border-white/10"
                  >
                    <span className="hero-ref-sans mb-3 block text-[11px] font-bold uppercase tracking-widest text-[#CEFF00]">
                      {item.label}
                    </span>
                    <p className="hero-ref-sans text-[14px] xl:text-[16px] font-semibold leading-relaxed tracking-tight text-white max-w-[220px] drop-shadow-[0_2px_6px_rgba(0,0,0,0.5)]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
