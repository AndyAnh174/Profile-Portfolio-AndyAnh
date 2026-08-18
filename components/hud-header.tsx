"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import { MobileNav } from "@/components/header/mobile-nav";
import {
  SiGithub,
} from "react-icons/si";
import {
  FaMicrochip,
  FaTerminal,
  FaEnvelope,
  FaLinkedin,
  FaMagnifyingGlass,
  FaGlobe,
  FaBars,
} from "react-icons/fa6";

export function HudHeader({
  onOpenTerminal,
  onOpenSearch,
}: {
  onOpenTerminal?: () => void;
  onOpenSearch?: () => void;
}) {
  const { locale, toggleLocale, t } = useLanguage();
  const [latency, setLatency] = useState(12);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Simulate real-time network latency variance (11ms - 18ms)
    const interval = setInterval(() => {
      setLatency(Math.floor(11 + Math.random() * 7));
    }, 4000);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 md:px-8 py-3.5 transition-all duration-300">
        <div
          className={`w-full max-w-[1440px] mx-auto flex items-center justify-between px-3.5 sm:px-6 py-2.5 rounded-full border transition-all duration-300 ${
            isScrolled
              ? "bg-black/90 backdrop-blur-xl border-emerald-500/25 shadow-2xl shadow-emerald-950/20"
              : "bg-black/60 backdrop-blur-md border-white/10"
          }`}
        >
          {/* Left: Brand Identifier */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-mono font-bold text-white group shrink-0"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
                <FaMicrochip className="h-4 w-4" />
              </span>
              <span className="font-sans font-bold text-sm sm:text-base tracking-tight text-white truncate max-w-[120px] sm:max-w-none">
                {PROFILE_DATA.personal.handle}
              </span>
              <span className="text-zinc-500 font-normal hidden lg:inline text-xs">
                /control
              </span>
            </Link>

            {/* Live System Status HUD Badge (Visible on Desktop) */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-400 font-medium">{t.hud.sysNominal}</span>
              <span className="text-zinc-600">|</span>
              <span>{t.hud.sla} {PROFILE_DATA.personal.metrics.uptime}</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400">{latency}ms</span>
            </div>
          </div>

          {/* Center: Desktop Navigation Anchors */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-mono tracking-wide text-zinc-300">
            <a
              href="#pipeline"
              className="hover:text-emerald-400 transition-colors"
            >
              {t.hud.pipeline}
            </a>
            <a
              href="#skills"
              className="hover:text-emerald-400 transition-colors"
            >
              {t.hud.architecture}
            </a>
            <a
              href="#experience"
              className="hover:text-emerald-400 transition-colors"
            >
              {t.hud.experience}
            </a>
            <a
              href="#projects"
              className="hover:text-emerald-400 transition-colors"
            >
              {t.hud.projects}
            </a>
          </nav>

          {/* Right: Actions, Language Switcher, Search & Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Language Switcher Pill (Always visible & responsive) */}
            <button
              onClick={toggleLocale}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-mono bg-white/[0.06] hover:bg-white/10 text-zinc-100 border border-white/15 transition-all cursor-pointer shadow-xs"
              title={locale === "vi" ? "Chuyển sang Tiếng Anh (English)" : "Switch to Vietnamese (Tiếng Việt)"}
            >
              <FaGlobe className="h-3 w-3 text-cyan-400 shrink-0" />
              <span className="font-bold">{locale === "vi" ? "VI" : "EN"}</span>
            </button>

            {/* Search Trigger */}
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                className="flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs font-mono bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-all cursor-pointer"
                title="Search Palette (Ctrl+K)"
              >
                <FaMagnifyingGlass className="h-3 w-3 text-emerald-400" />
                <span className="hidden sm:inline">{t.hud.search}</span>
                <kbd className="hidden lg:inline px-1.5 py-0.2 rounded bg-white/10 text-[9px] text-zinc-400">
                  ⌘K
                </kbd>
              </button>
            )}

            {/* Desktop Only Actions */}
            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all cursor-pointer"
                title="Open Interactive Terminal"
              >
                <FaTerminal className="h-3 w-3" />
                <span>{t.hud.cli}</span>
              </button>
            )}

            <a
              href={PROFILE_DATA.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="GitHub Profile"
            >
              <SiGithub className="h-4 w-4" />
            </a>

            <a
              href={PROFILE_DATA.personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin className="h-4 w-4 text-[#0A66C2]" />
            </a>

            <a
              href={`mailto:${PROFILE_DATA.personal.socials.email}`}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
            >
              <FaEnvelope className="h-3 w-3" />
              <span className="hidden md:inline">{t.hud.connect}</span>
            </a>

            {/* Mobile Menu Hamburger Button (Only on Mobile) */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-full text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Open mobile navigation menu"
            >
              <FaBars className="h-4 w-4 text-emerald-400" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenTerminal={onOpenTerminal}
        latency={latency}
      />
    </>
  );
}
