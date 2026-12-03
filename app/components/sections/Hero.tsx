"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./hero-fonts.css";

gsap.registerPlugin(useGSAP);

/**
 * Reusable catalog of user-uploaded Full HD fast-decode video clips.
 * Zero reference images or duplicated stock media.
 */
export const UPLOADED_VIDEOS = {
  girl: {
    src: "/videos/hero/girl.mp4",
    objectPos: "object-[center_20%]",
    label: "Creator with notebook presenting to tripod camera",
  },
  reels: {
    src: "/videos/hero/reels.mp4",
    objectPos: "object-[center_22%]",
    label: "Creators filming kitchen social reel",
  },
  "hero-first": {
    src: "/videos/hero/hero-first.mp4",
    objectPos: "object-center",
    label: "Rally car driving through splash",
  },
  food: {
    src: "/videos/hero/food.mp4",
    objectPos: "object-center",
    label: "Smartphone filming cafe food and coffee",
  },
  cake: {
    src: "/videos/hero/cake.mp4",
    objectPos: "object-center",
    label: "Close-up drip berry cake pour",
  },
  take: {
    src: "/videos/hero/take.mp4",
    objectPos: "object-center",
    label: "Production clapperboard slate Scene #2",
  },
  shooting: {
    src: "/videos/hero/shooting.mp4",
    objectPos: "object-[center_22%]",
    label: "Photographer shooting talent in brick studio",
  },
  cam: {
    src: "/videos/hero/cam.mp4",
    objectPos: "object-[center_52%]",
    label: "Gimbal camera rig close-up",
  },
  contents: {
    src: "/videos/hero/contents.mp4",
    objectPos: "object-center",
    label: "Creator recording social reel in ring light",
  },
  shootin: {
    src: "/videos/hero/shootin.mp4",
    objectPos: "object-[center_62%]",
    label: "Creator framing tabletop product under softbox",
  },
  model: {
    src: "/videos/hero/model.mp4",
    objectPos: "object-[center_55%]",
    label: "Studio fashion photoshoot on seamless backdrop",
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
  full: ["girl", "reels", "take", "shooting", "contents"],
  "s2-l": ["hero-first", "girl", "contents", "take", "food", "shootin"],
  "s2-r": ["food", "cake", "shootin", "model", "contents"],
  "s3-l": ["reels", "take"],
  "s3-c": ["cam"],
  "s3-r": ["shootin", "food"],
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
  { at: 9.5, mode: "full" },
];

const CLIP_CUES: readonly ClipCue[] = [
  // 0.00s – 0.60s: Full-screen opening STRICTLY with girl.mp4 (0.3s–0.6s)
  {
    at: 0,
    slot: "full",
    video: "girl",
    dur: 0.6,
    fromScale: 1.0,
    toScale: 1.025,
  },
  // 0.60s – 1.05s: Full-screen reels.mp4 cut
  {
    at: 0.6,
    slot: "full",
    video: "reels",
    dur: 0.45,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 1.05s – 2.40s: Crisp 2-column split (hero-first 0.35s -> contents | food -> cake)
  {
    at: 1.05,
    slot: "s2-l",
    video: "hero-first",
    dur: 0.35,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 1.4,
    slot: "s2-l",
    video: "contents",
    dur: 1.0,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 1.05,
    slot: "s2-r",
    video: "food",
    dur: 0.65,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 1.7,
    slot: "s2-r",
    video: "cake",
    dur: 0.7,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 2.40s – 4.10s: Full-bleed production sequence
  {
    at: 2.4,
    slot: "full",
    video: "take",
    dur: 0.6,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 3.0,
    slot: "full",
    video: "shooting",
    dur: 0.5,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 3.5,
    slot: "full",
    video: "contents",
    dur: 0.6,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 4.10s – 4.75s: 2-column creator split
  {
    at: 4.1,
    slot: "s2-l",
    video: "girl",
    dur: 0.65,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 4.1,
    slot: "s2-r",
    video: "shootin",
    dur: 0.65,
    fromScale: 1.02,
    toScale: 1.0,
  },

  // 4.75s – 5.70s: 3-column BTS triptych
  {
    at: 4.75,
    slot: "s3-l",
    video: "reels",
    dur: 0.95,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 4.75,
    slot: "s3-c",
    video: "cam",
    dur: 0.95,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 4.75,
    slot: "s3-r",
    video: "shootin",
    dur: 0.95,
    fromScale: 1.02,
    toScale: 1.0,
  },

  // 5.70s – 6.70s: 2-column split (hero-first 0.35s -> take | model)
  {
    at: 5.7,
    slot: "s2-l",
    video: "hero-first",
    dur: 0.35,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 6.05,
    slot: "s2-l",
    video: "take",
    dur: 0.65,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 5.7,
    slot: "s2-r",
    video: "model",
    dur: 1.0,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 6.70s – 7.42s: 3-column triptych beat
  {
    at: 6.7,
    slot: "s3-l",
    video: "take",
    dur: 0.72,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 6.7,
    slot: "s3-c",
    video: "cam",
    dur: 0.72,
    fromScale: 1.0,
    toScale: 1.02,
  },
  {
    at: 6.7,
    slot: "s3-r",
    video: "food",
    dur: 0.72,
    fromScale: 1.02,
    toScale: 1.0,
  },

  // 7.42s – 9.50s: Closing 2-column split
  {
    at: 7.42,
    slot: "s2-l",
    video: "food",
    dur: 1.28,
    fromScale: 1.0,
    toScale: 1.025,
  },
  {
    at: 7.42,
    slot: "s2-r",
    video: "contents",
    dur: 2.08,
    fromScale: 1.02,
    toScale: 1.0,
  },
  {
    at: 8.7,
    slot: "s2-l",
    video: "shootin",
    dur: 0.8,
    fromScale: 1.0,
    toScale: 1.025,
  },

  // 9.50s – 9.90s: Full-bleed studio wrap cutting cleanly to girl.mp4 on loop
  {
    at: 9.5,
    slot: "full",
    video: "shooting",
    dur: 0.4,
    fromScale: 1.02,
    toScale: 1.0,
  },
];

const WASH_CUES = [
  { inAt: 2.26, holdAt: 2.38, outAt: 2.48 },
  { inAt: 7.28, holdAt: 7.4, outAt: 7.5 },
] as const;

function VideoSlot({
  slotId,
  initialVideo,
}: {
  slotId: SlotId;
  initialVideo: VideoKey;
}) {
  const keys = SLOT_VIDEOS[slotId];

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0039FF]">
      {keys.map((key) => {
        const clip = UPLOADED_VIDEOS[key];
        const isInitial = key === initialVideo;
        return (
          <div
            key={`${slotId}-${key}`}
            data-slot={slotId}
            data-video={key}
            className="hero-layer transform-gpu absolute inset-0 overflow-hidden bg-[#0039FF] will-change-transform"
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
        const washLayer = q(".hero-wash");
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

        // Initialize strict exclusive state: ONLY full + girl.mp4 visible at t=0
        activateLayout("full");
        activateClip("full", "girl");
        gsap.set(washLayer, { autoAlpha: 0 });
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

        // 100% opaque lavender bloom transitions at 2.40s & 7.42s so cuts hide cleanly
        for (const wash of WASH_CUES) {
          tl.to(
            washLayer,
            {
              autoAlpha: 1,
              duration: wash.holdAt - wash.inAt,
              ease: "sine.in",
            },
            wash.inAt
          ).to(
            washLayer,
            { autoAlpha: 0, duration: 0.16, ease: "sine.out" },
            wash.outAt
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
          activateClip("full", "girl");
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

        // Subtle Hero content entrance aligned with SplashScreen exit
        gsap.from(q(".hero-headline, .hero-support, .hero-cta-wrap"), {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: "power2.out",
          delay: 1.35,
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
      className="relative z-0 h-[100svh] min-h-[540px] w-full overflow-hidden bg-[#0039FF]"
    >
      {/* Steady Full HD GPU video canvas — clean natural HD color & crisp contrast */}
      <div className="hero-rig transform-gpu relative h-full w-full [filter:brightness(1.02)_contrast(1.16)_saturate(1.05)]">
        {/* Full-frame single shot layer (active at t=0 with ONLY girl.mp4) */}
        <div className="layout-full absolute inset-0 z-10">
          <VideoSlot slotId="full" initialVideo="girl" />
        </div>

        {/* 2-Column 50/50 responsive split layer */}
        <div
          className="layout-split2 absolute inset-0 z-20 grid grid-cols-1 grid-rows-2 gap-0 sm:grid-cols-2 sm:grid-rows-1"
          style={{ display: "none", opacity: 0 }}
        >
          <VideoSlot slotId="s2-l" initialVideo="hero-first" />
          <VideoSlot slotId="s2-r" initialVideo="food" />
        </div>

        {/* 3-Column 33/33/33 responsive triptych layer */}
        <div
          className="layout-split3 absolute inset-0 z-30 grid grid-cols-1 grid-rows-3 gap-0 sm:grid-cols-3 sm:grid-rows-1"
          style={{ display: "none", opacity: 0 }}
        >
          <VideoSlot slotId="s3-l" initialVideo="reels" />
          <VideoSlot slotId="s3-c" initialVideo="cam" />
          <VideoSlot slotId="s3-r" initialVideo="shootin" />
        </div>
      </div>

      {/* Whisper-light #0039FF drop over video + reference top #0039FF blue header fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-35 bg-[#0039FF]/12 mix-blend-color"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-35 bg-[#0039FF]/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-35"
        style={{
          background:
            "linear-gradient(180deg, #0039FF 0%, rgba(0, 57, 255, 0.84) 9%, rgba(0, 57, 255, 0.28) 18%, rgba(0, 57, 255, 0) 28%)",
        }}
      />

      {/* Opaque lavender bloom transition layer (zero bleed-through underneath) */}
      <div
        aria-hidden="true"
        className="hero-wash pointer-events-none absolute inset-0 z-40 opacity-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgb(226, 182, 224) 0%, rgb(166, 146, 224) 50%, rgb(114, 108, 204) 100%)",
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
              fill="#9DD8FE"
            />
          </svg>
        </div>
      </div>

      {/* Hero central content (kept cleanly beneath fixed Navbar z-50 on scroll) */}
      <div className="pointer-events-none absolute inset-0 z-[48] flex w-full flex-col items-center justify-center px-8 pt-6 sm:px-10 sm:pt-8 lg:px-14">
        <h1
          aria-label="We Catalyse"
          className="hero-headline hero-ref-display pointer-events-auto flex flex-wrap items-baseline justify-center text-center text-[56px] font-extrabold not-italic leading-none tracking-[-0.02em] text-[#CEFF00] [text-shadow:0_2px_20px_rgba(12,24,105,0.35)] sm:text-[84px] md:text-[104px] lg:text-[120px]"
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
        <p className="hero-support hero-ref-sans pointer-events-auto mt-1.5 text-center text-[26px] font-extrabold leading-[1.13] tracking-[-0.015em] text-[#FFF7EC] [text-shadow:0_2px_16px_rgba(12,24,105,0.4)] sm:mt-2 sm:text-[36px] md:text-[42px] lg:text-[48px]">
          Digital Growth
        </p>
        <div className="hero-cta-wrap pointer-events-auto mt-6 flex items-center justify-center sm:mt-7">
          <Link
            href="https://growthenzyme.growthenzymetech.workers.dev/#contact"
            className="hero-cta hero-ref-sans inline-flex items-center justify-center gap-3 rounded-[10px] bg-[#CEFF00] px-8 py-4 text-[18px] font-extrabold leading-[1.135] tracking-[-0.015em] text-[#151010] shadow-[0_6px_22px_rgba(13,17,10,0.2)] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-[#d8ff24] sm:px-9 sm:py-[18px] sm:text-[20px]"
          >
            <span>Start Growing</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Bottom-left moving neon-lime shaka hand sticker (#CCF904) scaled to reference */}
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
            fill="#CCF904"
            stroke="#0D110A"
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
            fill="#CCF904"
            stroke="#0D110A"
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
            fill="#CCF904"
            stroke="#0D110A"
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
            fill="#CCF904"
            stroke="#0D110A"
            strokeWidth="6.5"
          />
          {/* Inner palm & wrist creases matching reference */}
          <path
            d="M 102 90 C 118 112 118 134 104 154"
            stroke="#0D110A"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M 92 162 C 108 174 126 177 144 173"
            stroke="#0D110A"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
}
