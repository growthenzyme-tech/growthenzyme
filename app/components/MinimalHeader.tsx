"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Works", href: "/#work" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Process", href: "/#process" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Blog", href: "/blog" },
];

export default function MinimalHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 z-50 w-full border-b border-[#29382F]/10 bg-white text-[#29382F] shadow-[0_3px_15px_rgba(41,56,47,0.05)]">
        <nav className="mx-auto flex h-[96px] sm:h-[108px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <Link href="/" aria-label="Growth Enzyme home" className="flex items-center gap-2.5">
            <Image src="/images/logo.png" alt="Growth Enzyme Logo" width={100} height={100} priority className="h-[30px] sm:h-[36px] w-auto object-contain" />
            <span className="text-[20px] sm:text-[24px] font-extrabold leading-none tracking-[-0.02em] text-[#151010]">
              Growth Enzyme
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative whitespace-nowrap py-1 text-[17px] xl:text-[18px] font-extrabold leading-[1.135] tracking-[-0.015em] transition-colors duration-200 text-[#29382F] hover:text-[#D78359]"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex h-[48px] w-[52px] cursor-pointer items-center justify-center rounded-[12px] bg-[#CEFF00] text-[#151010] shadow-[0_4px_16px_rgba(13,17,10,0.14)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
          >
            {menuOpen ? (
              <X size={22} strokeWidth={2.5} />
            ) : (
              <Menu size={22} strokeWidth={2.5} />
            )}
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end bg-[#0039FF]/95 backdrop-blur-xl">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="hidden flex-1 cursor-default sm:block"
          />
          <div className="relative flex h-full w-full flex-col justify-between overflow-y-auto px-8 pt-6 pb-8 sm:w-[460px] sm:px-11 sm:pt-7 sm:pb-10">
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
            <nav aria-label="Drawer navigation" className="my-auto flex flex-col gap-2 py-4 sm:gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="w-fit whitespace-nowrap text-[44px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white transition-all duration-150 hover:translate-x-1.5 hover:text-[#CEFF00] sm:text-[52px]"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
