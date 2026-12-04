"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";

const drawerSocials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/growthenzyme/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/growth-enzyme/posts/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/growthenzyme/",
    icon: (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
        <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.17 2.1 15.94 2 14.64 2C11.93 2 10 3.66 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
      </svg>
    ),
  },
];
import { getGeneralSettings } from "@/app/lib/settings";
import "./sections/hero-fonts.css";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Works", href: "/#work" },
  { name: "Process", href: "/#process" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isBlogPage = pathname.startsWith("/blog");
  const isCaseStudyPage = pathname.startsWith("/case-studies");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [websiteName, setWebsiteName] = useState("Growth Enzyme");
  const [announcementEnabled, setAnnouncementEnabled] = useState(false);
  const [announcementText, setAnnouncementText] = useState("");
  const [announcementLink, setAnnouncementLink] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const heroCut = Math.max(240, window.innerHeight - 96);
      setScrolled(y > 40);
      setPastHero(y >= heroCut);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const compactScrolled = (isHome || isCaseStudyPage || isBlogPage) && scrolled;
  const compactRoute = (isCaseStudyPage || isBlogPage) && compactScrolled;
  const blogMenu = isBlogPage;
  const overlayHero = (isHome || isCaseStudyPage) && !scrolled && !menuOpen;
  const darkLogoInk = isHome && pastHero;
  const lightLogo = isHome ? darkLogoInk : !(isCaseStudyPage || compactRoute);

  useEffect(() => {
    let isMounted = true;

    getGeneralSettings()
      .then((settings) => {
        if (!isMounted) return;

        if (settings.websiteName?.trim()) {
          const cleanName = settings.websiteName.trim();
          setWebsiteName(cleanName === "GrowthEnzyme" ? "Growth Enzyme" : cleanName);
        }

        setAnnouncementEnabled(settings.announcementEnabled);
        setAnnouncementText(settings.announcementText?.trim() || "");
        setAnnouncementLink(settings.announcementLink?.trim() || "");
      })
      .catch((error) => {
        console.warn("Using default website name:", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  function isActiveLink(href: string) {
    if (href === "/") return pathname === "/";
    if (href.includes("#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <div
        className={`fixed top-0 z-50 w-full transition-colors duration-300 ${isHome || overlayHero || compactRoute
          ? "pointer-events-none bg-transparent"
          : isBlogPage
            ? "bg-[#FCF5EB]"
            : "bg-white"
          }`}
      >
        {announcementEnabled && announcementText && (
          <div className={`pointer-events-auto flex min-h-9 items-center justify-center px-4 py-2 text-center text-xs font-medium text-[#29382F] sm:text-sm ${isBlogPage
            ? "border-b-0 bg-[#FCF5EB]"
            : "border-b border-[#29382F]/10 bg-white"
            }`}>
            {announcementLink ? (
              <Link
                href={announcementLink}
                className="transition-opacity hover:opacity-80"
              >
                {announcementText}
                <span className="ml-2">↗</span>
              </Link>
            ) : (
              <p>{announcementText}</p>
            )}
          </div>
        )}

        <header
          className={`w-full transition-all duration-300 ${isBlogPage && compactRoute
            ? "border-b-0 bg-transparent text-[#29382F] shadow-none"
            : isHome || overlayHero || compactRoute
            ? "border-b border-transparent bg-transparent shadow-none"
            : isBlogPage
              ? "border-b-0 bg-[#FCF5EB] text-[#29382F] shadow-none"
              : "border-b border-[#29382F]/10 bg-white text-[#29382F] shadow-[0_3px_15px_rgba(41,56,47,0.05)]"
            }`}
        >
          <nav className="mx-auto flex h-[96px] sm:h-[108px] pt-3 sm:pt-4 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
            {/* Match the dark-bordered light-blue logo pill on inner pages and below the home hero. */}
            <Link
              href="/"
              aria-label={`${websiteName} home`}
              className={`hero-ref-sans pointer-events-auto relative z-50 flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.03] ${isHome
                ? lightLogo
                  ? "rounded-[10px] border-2 border-[#151010] bg-[#BEEBFE] px-4 py-2"
                  : compactScrolled
                    ? "rounded-[10px] border-2 border-white bg-[#0039FF]/85 px-4 py-2 backdrop-blur-sm"
                    : "rounded-[10px] border-2 border-white bg-transparent px-4 py-2"
                : overlayHero
                  ? "rounded-[10px] border-2 border-white bg-transparent px-4 py-2"
                  : compactRoute
                    ? "rounded-[10px] border-2 border-white bg-[#0039FF]/85 px-4 py-2 backdrop-blur-sm"
                  : "rounded-[10px] border-2 border-[#151010] bg-[#BEEBFE] px-4 py-2"
                }`}
            >
              <Image
                src="/images/logo.png"
                alt={`${websiteName} Logo`}
                width={100}
                height={100}
                priority
                className={`h-[30px] sm:h-[36px] w-auto object-contain brightness-125 contrast-125 saturate-110 drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)] ${(isHome && overlayHero) || compactRoute
                  ? "brightness-140 contrast-130 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]"
                  : ""
                  }`}
              />
              <span
                className={`text-[20px] sm:text-[24px] font-extrabold leading-none tracking-[-0.02em] ${lightLogo
                  ? "text-[#151010]"
                  : "text-white"
                  }`}
              >
                {websiteName}
              </span>
            </Link>

            {/* Full Desktop Navigation (hidden as soon as scroll starts on home) */}
            {!compactScrolled && !isBlogPage && (
              <div className="hero-ref-sans pointer-events-auto hidden items-center gap-5 lg:gap-7 md:flex">
                {navLinks.map((link) => {
                  const active = isActiveLink(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`relative whitespace-nowrap py-1 text-[18px] lg:text-[20px] font-extrabold leading-[1.135] tracking-[-0.015em] transition-colors duration-200 ${overlayHero
                        ? "text-white hover:text-[#CEFF00] drop-shadow-[0_1px_3px_rgba(12,24,105,0.4)]"
                        : active
                          ? "text-[#D78359]"
                          : "text-[#29382F] hover:text-[#D78359]"
                        }`}
                    >
                      {link.name}
                      {active && !overlayHero && (
                        <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#D78359]" />
                      )}
                    </Link>
                  );
                })}

                {/* Let's Talk Button */}
                <Link
                  href="/#contact"
                  className="hero-ref-sans ml-1 lg:ml-2 inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-[10px] bg-[#CEFF00] px-6 py-3 sm:px-7 sm:py-3.5 text-[18px] lg:text-[20px] font-extrabold leading-[1.135] tracking-[-0.015em] text-[#151010] shadow-[0_4px_18px_rgba(13,17,10,0.16)] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-[#d8ff24]"
                >
                  Let's Talk
                </Link>
              </div>
            )}

            {/* Signature #CEFF00 3-Line Menu Button (mobile always + desktop on scroll) */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className={`pointer-events-auto relative z-50 flex cursor-pointer items-center justify-center rounded-[12px] ${compactRoute || blogMenu
                ? "h-[64px] w-[64px] bg-[#CEFF00] text-[#151010] shadow-[0_4px_16px_rgba(13,17,10,0.14)]"
                : "h-[48px] w-[52px] bg-[#CEFF00] text-[#151010] shadow-[0_4px_16px_rgba(13,17,10,0.14)]"
                } transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] ${compactScrolled || isBlogPage ? "" : "md:hidden"
                }`}
            >
              <span className={`flex flex-col justify-center ${compactRoute || blogMenu ? "w-8 gap-[6px]" : "w-7 gap-[5px]"}`} aria-hidden="true">
                <span className={`h-[3px] rounded-full bg-[#151010] ${compactRoute || blogMenu ? "w-5 self-end" : "w-4 self-end"}`} />
                <span className={`h-[3px] rounded-full bg-[#151010] ${compactRoute || blogMenu ? "w-8" : "w-7"}`} />
                <span className={`h-[3px] rounded-full bg-[#151010] ${compactRoute || blogMenu ? "w-5 self-start" : "w-4 self-start"}`} />
              </span>
            </button>
          </nav>

          {/* Full-height Cobalt #0039FF Navigation Overlay Drawer matching reference */}
          {menuOpen && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="hero-ref-sans pointer-events-auto fixed inset-0 z-[70] flex justify-end"
            >
              {/* Dimmed backdrop to click-dismiss on wider screens */}
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="hidden flex-1 cursor-default bg-[#07164D]/35 backdrop-blur-xs sm:block"
              />

              {/* Right-aligned #0039FF panel with glowing #CEFF00 X, large bold yellow-hover links, CTA & socials */}
              <div className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0039FF]/95 px-8 pt-6 pb-8 backdrop-blur-xl shadow-[-18px_0_48px_rgba(6,18,75,0.38)] sm:w-[460px] sm:px-11 sm:pt-7 sm:pb-10 md:w-[490px]">
                {/* Top bar: glowing #CEFF00 X close button */}
                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setMenuOpen(false)}
                    className="flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-[14px] bg-[#CEFF00] text-[#151010] shadow-[0_0_26px_rgba(206,255,0,0.7)] transition-transform duration-200 hover:scale-105 active:scale-95"
                  >
                    <X size={26} strokeWidth={2.8} />
                  </button>
                </div>

                {/* Main stacked navigation links — white by default, bright #CEFF00 yellow on hover */}
                <nav aria-label="Drawer navigation" className="my-auto flex flex-col gap-2 py-4 sm:gap-2.5">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="w-fit whitespace-nowrap text-[44px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white transition-all duration-150 hover:translate-x-1.5 hover:text-[#CEFF00] focus-visible:text-[#CEFF00] focus-visible:outline-none sm:text-[52px] md:text-[56px]"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>

                {/* Bottom CTA + circular dark social buttons */}
                <div className="flex flex-col gap-6 pt-2">
                  <Link
                    href="/#contact"
                    onClick={() => setMenuOpen(false)}
                    className="hero-ref-sans inline-flex w-fit items-center gap-3 rounded-[12px] bg-[#CEFF00] px-7 py-4 text-[18px] font-extrabold leading-none tracking-[-0.015em] text-[#151010] shadow-[0_6px_22px_rgba(13,17,10,0.2)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#d8ff33]"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-3.5">
                    {drawerSocials.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#151010] text-white transition-all duration-200 hover:scale-105 hover:bg-[#CEFF00] hover:text-[#151010]"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Spacer for fixed announcement and navbar on non-home pages */}
      {!isHome && !isCaseStudyPage && (
        <div
          aria-hidden="true"
          className={`w-full ${announcementEnabled && announcementText
            ? "h-[118px] sm:h-[124px]"
            : "h-[82px] sm:h-[88px]"
            } ${isBlogPage ? "bg-[#FCF5EB]" : "bg-white"}`}
        />
      )}
    </>
  );
}