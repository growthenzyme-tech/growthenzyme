"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { getGeneralSettings } from "@/app/lib/settings";
import "./sections/hero-fonts.css";

const navLinks = [
  { name: "Home", href: "https://growthenzyme.growthenzymetech.workers.dev/" },
  { name: "Services", href: "https://growthenzyme.growthenzymetech.workers.dev/#services" },
  { name: "Works", href: "https://growthenzyme.growthenzymetech.workers.dev/#work" },
  { name: "Process", href: "https://growthenzyme.growthenzymetech.workers.dev/#process" },
  { name: "Case Studies", href: "https://growthenzyme.growthenzymetech.workers.dev/case-studies" },
  { name: "Blog", href: "https://growthenzyme.growthenzymetech.workers.dev/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [websiteName, setWebsiteName] = useState("GrowthEnzyme");
  const [announcementEnabled, setAnnouncementEnabled] = useState(false);
  const [announcementText, setAnnouncementText] = useState("");
  const [announcementLink, setAnnouncementLink] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const compactScrolled = isHome && scrolled;
  const overlayHero = isHome && !scrolled && !menuOpen;

  useEffect(() => {
    let isMounted = true;

    getGeneralSettings()
      .then((settings) => {
        if (!isMounted) return;

        if (settings.websiteName?.trim()) {
          setWebsiteName(settings.websiteName.trim());
        }

        setAnnouncementEnabled(settings.announcementEnabled);
        setAnnouncementText(settings.announcementText?.trim() || "");
        setAnnouncementLink(settings.announcementLink?.trim() || "");
      })
      .catch((error) => {
        console.error("Failed to load website name:", error);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  function isActiveLink(href: string) {
    if (href === "/" || href.endsWith(".dev/")) return pathname === "/";
    if (href.includes("#")) return false;
    try {
      const path = new URL(href).pathname;
      return pathname === path || pathname.startsWith(`${path}/`);
    } catch {
      return pathname === href || pathname.startsWith(`${href}/`);
    }
  }

  return (
    <>
      <div
        className={`fixed top-0 z-50 w-full transition-colors duration-300 ${overlayHero
          ? "bg-transparent"
          : compactScrolled
            ? "bg-[#BEEBFE]/90 backdrop-blur-md"
            : "bg-white"
          }`}
      >
        {announcementEnabled && announcementText && (
          <div className="flex min-h-9 items-center justify-center border-b border-[#29382F]/10 bg-white px-4 py-2 text-center text-xs sm:text-sm font-medium text-[#29382F]">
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
          className={`w-full transition-all duration-300 ${overlayHero
            ? "border-b border-transparent bg-transparent text-white shadow-none"
            : compactScrolled
              ? "border-b border-transparent bg-transparent text-[#151010] shadow-none"
              : "border-b border-[#29382F]/10 bg-white text-[#29382F] shadow-[0_3px_15px_rgba(41,56,47,0.05)]"
            }`}
        >
          <nav className="mx-auto flex h-[84px] sm:h-[94px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
            {/* Logo (white-bordered on hero, dark-bordered pill on scrolled #BEEBFE matching reference) */}
            <Link
              href="https://growthenzyme.growthenzymetech.workers.dev/"
              aria-label={`${websiteName} home`}
              className={`hero-ref-sans relative z-50 flex items-center gap-2.5 transition-transform duration-300 hover:scale-[1.03] ${overlayHero
                ? "rounded-[10px] border-2 border-white bg-transparent px-4 py-2"
                : compactScrolled
                  ? "rounded-[10px] border-2 border-[#151010] bg-transparent px-4 py-2"
                  : "py-1"
                }`}
            >
              <Image
                src="/images/logo.png"
                alt={`${websiteName} Logo`}
                width={80}
                height={80}
                priority
                className={`h-[26px] sm:h-[30px] w-auto object-contain ${overlayHero ? "brightness-125 drop-shadow-[0_1px_6px_rgba(255,255,255,0.65)]" : ""
                  }`}
              />
              <span
                className={`text-[18px] sm:text-[20px] font-extrabold leading-none tracking-[-0.02em] ${overlayHero
                  ? "text-white"
                  : compactScrolled
                    ? "text-[#151010]"
                    : "text-[#29382F]"
                  }`}
              >
                {websiteName}
              </span>
            </Link>

            {/* Full Desktop Navigation (hidden when scrolled on home so 3-line reference pill takes over) */}
            {!compactScrolled && (
              <div className="hero-ref-sans hidden items-center gap-5 lg:gap-7 md:flex">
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
                  href="https://growthenzyme.growthenzymetech.workers.dev/#contact"
                  className="hero-ref-sans ml-1 lg:ml-2 inline-flex shrink-0 whitespace-nowrap items-center justify-center rounded-[10px] bg-[#CEFF00] px-6 py-3 sm:px-7 sm:py-3.5 text-[18px] lg:text-[20px] font-extrabold leading-[1.135] tracking-[-0.015em] text-[#151010] shadow-[0_4px_18px_rgba(13,17,10,0.16)] transition-[transform,background-color] duration-200 hover:scale-[1.03] hover:bg-[#d8ff24]"
                >
                  Let's Talk
                </Link>
              </div>
            )}

            {/* Signature #CEFF00 3-Line Menu Button (mobile always + desktop when scrolled like reference) */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
              className={`relative z-50 flex h-[48px] w-[52px] items-center justify-center rounded-[12px] bg-[#CEFF00] text-[#151010] shadow-[0_4px_16px_rgba(13,17,10,0.14)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98] ${compactScrolled ? "" : "md:hidden"
                }`}
            >
              {menuOpen ? (
                <X size={24} strokeWidth={2.6} />
              ) : (
                <span className="flex flex-col items-start justify-center gap-[5px]" aria-hidden="true">
                  <span className="h-[3px] w-5 rounded-full bg-[#151010]" />
                  <span className="h-[3px] w-7 rounded-full bg-[#151010]" />
                  <span className="h-[3px] w-4 rounded-full bg-[#151010]" />
                </span>
              )}
            </button>
          </nav>

          {/* Dropdown Navigation Drawer (desktop scrolled 3-line toggle + mobile) */}
          {menuOpen && (
            <div
              className={`hero-ref-sans absolute left-0 top-full w-full border-t border-[#151010]/10 bg-[#BEEBFE]/95 px-6 py-6 backdrop-blur-md shadow-[0_14px_28px_rgba(12,24,105,0.12)] ${compactScrolled ? "" : "md:hidden"
                }`}
            >
              <div className="mx-auto flex max-w-[1440px] flex-col gap-5 sm:px-2 lg:px-8">
                {navLinks.map((link) => {
                  const active = isActiveLink(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={`text-[20px] font-extrabold leading-[1.135] tracking-[-0.015em] transition-colors duration-200 ${active
                        ? "text-[#0039FF]"
                        : "text-[#151010] hover:text-[#0039FF]"
                        }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}

                {/* Drawer Let's Talk Button */}
                <Link
                  href="https://growthenzyme.growthenzymetech.workers.dev/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="hero-ref-sans inline-flex w-full sm:w-fit items-center justify-center rounded-[10px] bg-[#CEFF00] px-7 py-3.5 text-[20px] font-extrabold leading-[1.135] tracking-[-0.015em] text-[#151010] shadow-[0_4px_16px_rgba(13,17,10,0.14)] transition-transform duration-200 hover:scale-[1.02]"
                >
                  Let's Talk
                </Link>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Spacer for fixed announcement and navbar on non-home pages */}
      {!isHome && (
        <div
          aria-hidden="true"
          className={
            announcementEnabled && announcementText
              ? "h-[118px] w-full bg-white sm:h-[124px]"
              : "h-[82px] w-full bg-white sm:h-[88px]"
          }
        />
      )}
    </>
  );
}