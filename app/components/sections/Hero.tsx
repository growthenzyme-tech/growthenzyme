"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./hero-fonts.css";

gsap.registerPlugin(useGSAP);

/**
 * Reusable catalog of Full HD fast-decode video clips split from IMG_9030.MP4.
 */
export const UPLOADED_VIDEOS = {
  briefing: {
    src: "/videos/hero/briefing.mp4",
    objectPos: "object-[center_30%]",
    label: "Creative team briefing on location before shoot",
  },
  "gimbal-team": {
    src: "/videos/hero/gimbal-team.mp4",
    objectPos: "object-[35%_30%]",
    label: "Videographer filming restaurant team with Ronin gimbal",
  },
  "ots-host": {
    src: "/videos/hero/ots-host.mp4",
    objectPos: "object-[65%_35%]",
    label: "Over-the-shoulder camera shot framing presenter",
  },
  "ots-booth": {
    src: "/videos/hero/ots-booth.mp4",
    objectPos: "object-[35%_40%]",
    label: "Camera operator filming diners at booth table",
  },
  "setup-desk": {
    src: "/videos/hero/setup-desk.mp4",
    objectPos: "object-center",
    label: "Production desk with editing laptop, gimbal rig, and mobile setup",
  },
  "bts-table": {
    src: "/videos/hero/bts-table.mp4",
    objectPos: "object-[40%_35%]",
    label: "Behind-the-scenes camera crew capturing table shoot",
  },
  "kitchen-flame": {
    src: "/videos/hero/kitchen-flame.mp4",
    objectPos: "object-[48%_40%]",
    label: "Cinematographer capturing dramatic pan flame in kitchen",
  },
  "spice-pour": {
    src: "/videos/hero/spice-pour.mp4",
    objectPos: "object-center",
    label: "Creative macro shot of spices pouring over camera lens",
  },
  "chef-prep": {
    src: "/videos/hero/chef-prep.mp4",
    objectPos: "object-[60%_50%]",
    label: "Chef plating dish in studio kitchen",
  },
  "overhead-plating": {
    src: "/videos/hero/overhead-plating.mp4",
    objectPos: "object-[55%_55%]",
    label: "Overhead camera filming freshly plated signature dish",
  },
  "wok-fire": {
    src: "/videos/hero/wok-fire.mp4",
    objectPos: "object-[40%_35%]",
    label: "Chef tossing flaming wok during commercial kitchen shoot",
  },
  "table-spread": {
    src: "/videos/hero/table-spread.mp4",
    objectPos: "object-center",
    label: "Pan across freshly served dishes and beverages",
  },
} as const;

export type VideoKey = keyof typeof UPLOADED_VIDEOS;
type LayoutMode = "full" | "split2" | "split3";
type SlotId = "full" | "s2-l" | "s2-r" | "s3-l" | "s3-c" | "s3-r";

interface ClipCue {
  at: number;
  slot: SlotId;
  video: VideoKey;
  dur: number;
  fromScale?: number;
  toScale?: number;
}

interface LayoutCue {
  at: number;
  mode: LayoutMode;
}

const TOTAL_DURATION = 9.9;

const SLOT_VIDEOS: Record<SlotId, readonly VideoKey[]> = {
  full: ["briefing", "gimbal-team", "kitchen-flame", "overhead-plating", "wok-fire"],
  "s2-l": [
    "setup-desk",
    "wok-fire",
    "chef-prep",
    "ots-host",
    "bts-table",
    "table-spread",
    "overhead-plating",
  ],
  "s2-r": [
    "ots-host",
    "spice-pour",
    "table-spread",
    "wok-fire",
    "ots-booth",
    "setup-desk",
  ],
  "s3-l": ["spice-pour", "gimbal-team"],
  "s3-c": ["wok-fire", "kitchen-flame"],
  "s3-r": ["overhead-plating", "chef-prep"],
};

const LAYOUT_CUES: readonly LayoutCue[] = [
  { at: 0, mode: "full" },
  { at: 1.05, mode: "split2" },
  { at: 2.4, mode: "full" },
  { at: 4.1, mode: "split2" },
  { at: 4.75, mode: "split3" },
  { at: 5.7, mode: "split2" },
  { at: 6.7, mode: "split3" },
  { at: 7.42, mode: "split2" },
  { at: 9.4, mode: "full" },
];

const CLIP_CUES: readonly ClipCue[] = [
  // 0.00s – 1.05s: Full-screen opening briefing -> gimbal team
  {
    at: 0,
    slot: "full",
    video: "briefing",
    dur: 0.55,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 0.55,
    slot: "full",
    video: "gimbal-team",
    dur: 0.5,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 1.05s – 2.40s: 2-column split (setup-desk -> wok-fire | ots-host -> spice-pour)
  {
    at: 1.05,
    slot: "s2-l",
    video: "setup-desk",
    dur: 0.55,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 1.6,
    slot: "s2-l",
    video: "wok-fire",
    dur: 0.8,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 1.05,
    slot: "s2-r",
    video: "ots-host",
    dur: 0.5,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 1.55,
    slot: "s2-r",
    video: "spice-pour",
    dur: 0.85,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 2.40s – 4.10s: Full-bleed kitchen flame -> overhead dish cinematography
  {
    at: 2.4,
    slot: "full",
    video: "kitchen-flame",
    dur: 0.8,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 3.2,
    slot: "full",
    video: "overhead-plating",
    dur: 0.9,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 4.10s – 4.75s: 2-column split (chef-prep | table-spread)
  {
    at: 4.1,
    slot: "s2-l",
    video: "chef-prep",
    dur: 0.65,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 4.1,
    slot: "s2-r",
    video: "table-spread",
    dur: 0.65,
    fromScale: 1.02,
    toScale: 1.0,
  },

  // 4.75s – 5.70s: 3-column BTS & culinary triptych
  {
    at: 4.75,
    slot: "s3-l",
    video: "spice-pour",
    dur: 0.95,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 4.75,
    slot: "s3-c",
    video: "wok-fire",
    dur: 0.95,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 4.75,
    slot: "s3-r",
    video: "overhead-plating",
    dur: 0.95,
    fromScale: 1.02,
    toScale: 1.0,
  },

  // 5.70s – 6.70s: 2-column split (ots-host -> bts-table | wok-fire)
  {
    at: 5.7,
    slot: "s2-l",
    video: "ots-host",
    dur: 0.5,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 6.2,
    slot: "s2-l",
    video: "bts-table",
    dur: 0.5,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 5.7,
    slot: "s2-r",
    video: "wok-fire",
    dur: 1.0,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 6.70s – 7.42s: 3-column triptych beat
  {
    at: 6.7,
    slot: "s3-l",
    video: "gimbal-team",
    dur: 0.72,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 6.7,
    slot: "s3-c",
    video: "kitchen-flame",
    dur: 0.72,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 6.7,
    slot: "s3-r",
    video: "chef-prep",
    dur: 0.72,
    fromScale: 1.02,
    toScale: 1.0,
  },

  // 7.42s – 9.40s: Closing 2-column split
  {
    at: 7.42,
    slot: "s2-l",
    video: "table-spread",
    dur: 0.8,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 8.22,
    slot: "s2-l",
    video: "overhead-plating",
    dur: 1.18,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 7.42,
    slot: "s2-r",
    video: "ots-booth",
    dur: 0.5,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 7.92,
    slot: "s2-r",
    video: "setup-desk",
    dur: 0.55,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 8.47,
    slot: "s2-r",
    video: "spice-pour",
    dur: 0.93,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 9.40s – 9.90s: Full-bleed wok fire finale cutting cleanly to briefing.mp4 on loop
  {
    at: 9.4,
    slot: "full",
    video: "wok-fire",
    dur: 0.5,
    fromScale: 1.02,
    toScale: 1.0,
  },
];

function VideoSlot({
  slotId,
  initialVideo,
}: {
  slotId: SlotId;
  initialVideo: VideoKey;
}) {
  const keys = SLOT_VIDEOS[slotId];

  return (
    <div className="relative h-full w-full overflow-hidden bg-brand-blue">
      {keys.map((key) => {
        const clip = UPLOADED_VIDEOS[key];
        const isInitial = key === initialVideo;
        return (
          <div
            key={`${slotId}-${key}`}
            data-slot={slotId}
            data-video={key}
            className="hero-layer transform-gpu absolute inset-0 overflow-hidden bg-brand-blue will-change-transform"
            style={{
              display: isInitial ? "block" : "none",
              opacity: isInitial ? 1 : 0,
            }}
          >
            <video
              src={clip.src}
              aria-label={clip.label}
              muted
              loop
              playsInline
              autoPlay={slotId === "full" && isInitial}
              preload="none"
              disableRemotePlayback
              className={`h-full w-full object-cover ${clip.objectPos}`}
            />
          </div>
        );
      })}
    </div>
  );
}

/**
 * Clean, zero-overlap full-bleed hero using strictly user-uploaded .mp4 videos.
 * Only one layout and one video per slot are active/playing at any moment—never
 * double-exposing or playing background videos underneath visible clips.
 */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = heroRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const fullLayer = q(".layout-full");
        const split2Layer = q(".layout-split2");
        const split3Layer = q(".layout-split3");
        const waveTrack = q(".hero-wave-track");
        const handLayer = q(".hero-hand");

        const layoutEls: Record<LayoutMode, HTMLElement[]> = {
          full: fullLayer as HTMLElement[],
          split2: split2Layer as HTMLElement[],
          split3: split3Layer as HTMLElement[],
        };

        const playVideo = (video: HTMLVideoElement) => {
          try {
            const playback = video.play();
            if (playback !== undefined) {
              void playback.catch((error: unknown) => {
                if (error instanceof DOMException && error.name === "AbortError") return;
                console.error("Hero video playback failed", error);
              });
            }
          } catch (error) {
            console.error("Hero video playback failed", error);
          }
        };

        const activateLayout = (activeMode: LayoutMode) => {
          (Object.keys(layoutEls) as LayoutMode[]).forEach((mode) => {
            const isActive = mode === activeMode;
            for (const el of layoutEls[mode]) {
              el.style.display = isActive
                ? mode === "full"
                  ? "block"
                  : "grid"
                : "none";
              el.style.opacity = isActive ? "1" : "0";
              if (!isActive) {
                el.querySelectorAll("video").forEach((v) => v.pause());
              }
            }
          });
        };

        const activateClip = (slot: SlotId, activeKey: VideoKey) => {
          const layers = root.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`);
          // Pause and hide every non-active video in this slot BEFORE starting active clip
          layers.forEach((layer) => {
            if (layer.getAttribute("data-video") === activeKey) return;
            const vid = layer.querySelector("video");
            vid?.pause();
            layer.style.display = "none";
            layer.style.opacity = "0";
          });

          const target = root.querySelector<HTMLElement>(
            `[data-slot="${slot}"][data-video="${activeKey}"]`
          );
          if (!target) return;
          target.style.display = "block";
          target.style.opacity = "1";

          const vid = target.querySelector("video");
          if (!vid) return;
          if (vid.readyState >= 2) {
            try {
              vid.currentTime = 0;
            } catch (error) {
              console.error("Hero video seek failed", error);
            }
          }
          playVideo(vid);
        };

        // Initialize strict exclusive state: ONLY full + briefing.mp4 visible at t=0
        activateLayout("full");
        activateClip("full", "briefing");
        gsap.set(q(".hero-layer"), { force3D: true });

        // Master 9.90s timeline with clean hard cuts and zero underlying video playback
        const tl = gsap.timeline({ repeat: -1, paused: true });

        for (const cue of LAYOUT_CUES) {
          tl.call(activateLayout, [cue.mode], cue.at);
        }

        for (const cue of CLIP_CUES) {
          const target = root.querySelector<HTMLElement>(
            `[data-slot="${cue.slot}"][data-video="${cue.video}"]`
          );
          if (!target) continue;

          tl.call(activateClip, [cue.slot, cue.video], cue.at).fromTo(
            target,
            { scale: cue.fromScale ?? 1.0 },
            {
              scale: cue.toScale ?? 1.025,
              duration: cue.dur,
              ease: "sine.inOut",
              immediateRender: false,
            },
            cue.at
          );
        }

        tl.to({}, { duration: 0.001 }, TOTAL_DURATION);

        let heroIsVisible = true;
        let timelineStarted = false;
        let startDelayElapsed = false;
        const startTimeline = () => {
          startDelayElapsed = true;
          if (!heroIsVisible || timelineStarted) return;

          timelineStarted = true;
          activateLayout("full");
          activateClip("full", "briefing");
          tl.play(0);
        };
        const startDelay = gsap.delayedCall(1.4, startTimeline);

        // Seamless continuous light-blue wave drift
        gsap.set(waveTrack, { xPercent: 0, force3D: true });
        const waveTween = gsap.to(waveTrack, {
          xPercent: -50,
          duration: 6,
          repeat: -1,
          ease: "none",
        });

        // Playful shaka hand rock & bounce anchored from bottom-left corner
        gsap.set(handLayer, {
          transformOrigin: "12% 96%",
          rotation: -4,
          y: 2,
          force3D: true,
        });
        const handTween = gsap.to(handLayer, {
          rotation: 6,
          y: -4,
          duration: 0.95,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        const visibilityObserver = new IntersectionObserver(
          ([entry]) => {
            if (!entry) return;
            heroIsVisible = entry.isIntersecting;

            if (!heroIsVisible) {
              tl.pause();
              waveTween.pause();
              handTween.pause();
              root.querySelectorAll("video").forEach((video) => video.pause());
              return;
            }

            waveTween.play();
            handTween.play();
            if (timelineStarted) {
              tl.play();
              root.querySelectorAll<HTMLElement>(".hero-layer").forEach((layer) => {
                if (layer.getClientRects().length === 0) return;
                const video = layer.querySelector("video");
                if (!video?.paused) return;
                playVideo(video);
              });
            } else if (startDelayElapsed) {
              startTimeline();
            }
          },
          { threshold: 0.05 }
        );
        visibilityObserver.observe(root);

        // Subtle hero content entrance
        gsap.from(q(".hero-headline, .hero-support, .hero-cta-wrap"), {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });

        return () => {
          visibilityObserver.disconnect();
          startDelay.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      aria-label="Marketing Agency Hero Video"
      className="relative z-0 h-[100svh] min-h-[540px] w-full overflow-hidden bg-brand-blue"
    >
      {/* Steady Full HD GPU video canvas — clean natural HD color & crisp contrast */}
      <div className="hero-rig transform-gpu relative h-full w-full [filter:brightness(1.02)_contrast(1.16)_saturate(1.05)]">
        {/* Full-frame single shot layer (active at t=0 with ONLY briefing.mp4) */}
        <div className="layout-full absolute inset-0 z-10">
          <VideoSlot slotId="full" initialVideo="briefing" />
        </div>

        {/* 2-Column 50/50 responsive split layer */}
        <div
          className="layout-split2 absolute inset-0 z-20 grid grid-cols-1 grid-rows-2 gap-0 sm:grid-cols-2 sm:grid-rows-1"
          style={{ display: "none", opacity: 0 }}
        >
          <VideoSlot slotId="s2-l" initialVideo="setup-desk" />
          <VideoSlot slotId="s2-r" initialVideo="ots-host" />
        </div>

        {/* 3-Column 33/33/33 responsive triptych layer */}
        <div
          className="layout-split3 absolute inset-0 z-30 grid grid-cols-1 grid-rows-3 gap-0 sm:grid-cols-3 sm:grid-rows-1"
          style={{ display: "none", opacity: 0 }}
        >
          <VideoSlot slotId="s3-l" initialVideo="spice-pour" />
          <VideoSlot slotId="s3-c" initialVideo="wok-fire" />
          <VideoSlot slotId="s3-r" initialVideo="overhead-plating" />
        </div>
      </div>

      {/* Blue video tint and palette-defined hero overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-35 bg-brand-deep/12 mix-blend-color"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-35"
        style={{
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(23, 26, 43, 0.2) 0%, rgba(23, 26, 43, 0.1) 42%, rgba(23, 26, 43, 0) 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-35"
        style={{
          background: "var(--hero-overlay)",
        }}
      />

      {/* Seamless light-blue wave layered in front of the hand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[1px] z-[47] h-[56px] overflow-hidden sm:h-[72px] md:h-[88px]"
      >
        <div className="hero-wave-track h-full w-[200%] will-change-transform">
          <svg
            viewBox="0 0 2880 90"
            preserveAspectRatio="none"
            className="block h-full w-full"
          >
            <path
              d="M0,44 C120,10 240,10 360,44 C480,78 600,78 720,44 C840,10 960,10 1080,44 C1200,78 1320,78 1440,44 C1560,10 1680,10 1800,44 C1920,78 2040,78 2160,44 C2280,10 2400,10 2520,44 C2640,78 2760,78 2880,44 L2880,92 L0,92 Z"
              fill="var(--surface-cyan)"
            />
          </svg>
        </div>
      </div>

      {/* Hero central content (kept cleanly beneath fixed Navbar z-50 on scroll) */}
      <div className="pointer-events-none absolute inset-0 z-[48] flex w-full flex-col items-center justify-center px-4 pt-6 sm:px-10 sm:pt-8 lg:px-14">
        <h1
          aria-label="We Catalyse"
          className="hero-headline hero-ref-display pointer-events-auto flex flex-nowrap items-baseline justify-center text-center text-[clamp(2.25rem,10vw,3.5rem)] font-extrabold not-italic leading-none tracking-[-0.02em] text-brand-lime [text-shadow:0_2px_20px_rgba(23,26,43,0.75)] sm:text-[84px] md:text-[104px] lg:text-[120px]"
        >
          <span>W</span>
          {/* Transforma-style cursive alternate 'e' matched to ExtraBold stem weight */}
          <svg
            aria-hidden="true"
            viewBox="0 0 74 78"
            className="-mx-[0.01em] inline-block h-[0.60em] w-auto overflow-visible self-baseline translate-y-[0.02em]"
            fill="none"
          >
            <path
              d="M 12 45 C 32 45 58 37 58 22 C 58 11 47 6 34 8 C 20 10 12 24 12 41 C 12 58 25 66 43 64 C 52 63 60 58 65 50"
              stroke="currentColor"
              strokeWidth="17.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="inline-block w-[0.26em]" aria-hidden="true">
            {" "}
          </span>
          <span>Cata</span>
          {/* Transforma-style cursive looped ascender 'l' matched to ExtraBold stem weight */}
          <svg
            aria-hidden="true"
            viewBox="0 0 60 100"
            className="-mx-[0.02em] inline-block h-[0.78em] w-auto overflow-visible self-baseline translate-y-[0.015em]"
            fill="none"
          >
            <path
              d="M 11 53 C 29 44 45 25 43 13 C 41 3 24 3 21 17 C 19 36 18 65 24 80 C 28 91 41 91 50 81"
              stroke="currentColor"
              strokeWidth="17.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>yse</span>
        </h1>
        <p className="hero-support hero-ref-sans pointer-events-auto mt-1.5 text-center text-[clamp(1.25rem,6.5vw,1.625rem)] font-extrabold leading-[1.13] tracking-[-0.015em] text-on-blue [text-shadow:0_2px_16px_rgba(21,35,71,0.5)] sm:mt-2 sm:text-[36px] md:text-[42px] lg:text-[48px]">
          Digital Growth
        </p>
        <div className="hero-cta-wrap pointer-events-auto mt-6 flex items-center justify-center sm:mt-7">
          <Link
            href="/contact"
            className="hero-cta hero-ref-sans inline-flex items-center justify-center gap-3 rounded-[10px] bg-brand-lime px-8 py-4 text-[18px] font-extrabold leading-[1.135] tracking-[-0.015em] text-text shadow-[0_6px_22px_rgba(21,35,71,0.28)] transition-[transform,background-color,color] duration-200 hover:scale-[1.03] hover:bg-brand-green hover:text-on-blue active:bg-brand-forest active:text-on-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-blue sm:px-9 sm:py-[18px] sm:text-[20px]"
          >
            <span>Start Growing</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Bottom-left moving lime shaka hand sticker scaled to reference */}
      <div
        aria-hidden="true"
        className="hero-hand pointer-events-none absolute -bottom-4 -left-12 z-[46] h-[160px] w-[184px] will-change-transform sm:h-[225px] sm:w-[258px] md:h-[275px] md:w-[314px] lg:h-[305px] lg:w-[350px]"
      >
        <svg
          viewBox="-32 25 308 270"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          {/* Main hand + forearm silhouette (thumb up, curled mid fingers base, pinky right) */}
          <path
            d="M -24 236 L 62 146 C 54 114 55 88 60 56 C 63 36 86 35 89 56 C 92 78 92 94 104 100 C 122 108 145 96 176 96 L 238 78 C 258 72 267 98 247 109 L 176 154 C 166 164 150 176 130 174 L 18 286 Z"
            fill="var(--brand-lime)"
            stroke="var(--text)"
            strokeWidth="7"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Curled index finger */}
          <rect
            x="105"
            y="62"
            width="52"
            height="30"
            rx="15"
            transform="rotate(-46 131 77)"
            fill="var(--brand-lime)"
            stroke="var(--text)"
            strokeWidth="6.5"
          />
          {/* Curled middle finger */}
          <rect
            x="128"
            y="78"
            width="56"
            height="31"
            rx="15.5"
            transform="rotate(-46 156 93.5)"
            fill="var(--brand-lime)"
            stroke="var(--text)"
            strokeWidth="6.5"
          />
          {/* Curled ring finger */}
          <rect
            x="151"
            y="96"
            width="52"
            height="30"
            rx="15"
            transform="rotate(-46 177 111)"
            fill="var(--brand-lime)"
            stroke="var(--text)"
            strokeWidth="6.5"
          />
          {/* Inner palm & wrist creases matching reference */}
          <path
            d="M 102 90 C 118 112 118 134 104 154"
            stroke="var(--text)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M 92 162 C 108 174 126 177 144 173"
            stroke="var(--text)"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}
