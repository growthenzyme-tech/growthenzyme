
"use client";

import { useState } from "react";
import Link from "next/link";
import HangingColorDrop from "./HangingColorDrop";

export default function BlogHero() {
  const [screenColor, setScreenColor] = useState("#FFFFFF");

  return (
    <section className="relative w-full overflow-hidden">

      {/* TOP GREEN SECTION */}
      <div className="relative flex h-[177px] items-end justify-center bg-[#78A85B] pb-7 ">

        <h1
          className="font-instrument relative text-center uppercase "
          style={{
            fontFamily: '"Instrument Sans", "Instrument Sans Placeholder", sans-serif',
            fontSize: "12px",
            fontWeight: 600,
            fontStyle: "normal",
            lineHeight: "14.4px",
            letterSpacing: "0.72px",
            color: "#FFFFFF",
          }}
        >
          GrowthEnzyme Journal
        </h1>

        {/* Single hanging drop - top right */}
        <div className="absolute -top-2 right-[10%] z-20">
          <HangingColorDrop
            onDropClick={() => setScreenColor("#D78359")}
          />
        </div>
      </div>

      {/* MIDDLE HORIZONTAL STRIP */}
     
{/* MIDDLE HORIZONTAL STRIP */}
<div className="relative grid h-[255px] w-full grid-cols-[1fr_2fr_1fr] grid-rows-[255px]">

  {/* LEFT SIDE */}
  <div className="relative z-0 flex h-full min-h-0 items-center justify-center bg-[#D8C2C2]">
    <a
      href="#blog-feed"
      className="inline-flex items-center justify-center rounded-xl border border-[#D5E1CC] bg-white px-4 py-3.5 text-[9px] font-bold uppercase tracking-wider text-[#29382F] shadow-[0_5px_0_#6F9259] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F5F7F2] sm:px-5 sm:text-xs"
    >
      Explore Articles
    </a>
  </div>

  {/* CENTER WHITE SECTION */}
  <div className="relative z-20 flex h-full min-h-0 items-center justify-center bg-transparent">

    {/* SMALL WHITE BACKGROUND STRIP */}
   {/* CENTER WHITE BACKGROUND PANEL */}
<div className="absolute left-1/2 top-[96%] z-0 h-[180px] w-[100%] -translate-x-1/2 -translate-y-1/2 bg-white"  />

    {/* PHONE IMAGE - ABSOLUTELY POSITIONED */}
    <div className="absolute left-[59%] top-[59%] z-30 aspect-[850/478] w-[190%] max-w-[650px] -translate-x-1/2 -translate-y-1/2 sm:w-[150%]">

      {/* DYNAMIC SCREEN BACKGROUND */}
      <div
        className="absolute z-0 flex items-center justify-center overflow-hidden rounded-[5%] transition-colors duration-700"
        style={{
          left: "4.5%",
          top: "15.3%",
          width: "56.8%",
          height: "46.8%",
          backgroundColor: screenColor,
        }}
      >
        <h2
          className="whitespace-nowrap font-heading text-[clamp(2rem,5vw,3rem)] font-bold leading-[0.98] tracking-[-0.065em]"
          style={{
            color: screenColor === "#FFFFFF" ? "#000000" : "#FFFFFF",
          }}
        >
          BLOG
        </h2>
      </div>

      {/* PHONE FRAME AND HAND */}
      <img
        src="/images/mobile-frame.png.png"
        alt="Hand holding a landscape smartphone"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full object-contain"
      />

    </div>
  </div>

  {/* RIGHT SIDE */}
  <div className="relative z-0 flex h-full min-h-0 items-center justify-center bg-[#D8C2C2]">
    <Link
      href="/"
      className="inline-flex items-center justify-center rounded-xl border border-[#D5E1CC] bg-gradient-to-b from-[#B9D99C] via-[#A5CC83] to-[#8DB76D] px-4 py-3.5 text-[9px] font-bold uppercase tracking-wider text-[#29382F] shadow-[0_5px_0_#6F9259] transition-all duration-300 hover:-translate-y-1 sm:px-5 sm:text-xs"
    >
      Back to Home
    </Link>
  </div>

</div>


      {/* BOTTOM DARK GRADIENT SECTION */}
      <div className="flex min-h-[180px] items-center justify-center bg-gradient-to-b from-[#547849] to-[#191D1D] px-5 pt-10 text-center">

        <p className="mt-4 max-w-2xl text-xs font-semibold uppercase leading-relaxed tracking-[0.22em] text-white sm:text-sm md:text-base">
          Stay up to date on tips, tricks, &amp; trends for social media &amp; digital marketing
        </p>

      </div>

    </section>
  );
}
