"use client";

import React from "react";
import Link from "next/link";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import {
  SiGithub,
} from "react-icons/si";
import {
  FaMicrochip,
  FaTerminal,
  FaEnvelope,
  FaLinkedin,
  FaXmark,
  FaCodeBranch,
  FaServer,
  FaGlobe,
  FaBriefcase,
} from "react-icons/fa6";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal?: () => void;
  latency: number;
}

export function MobileNav({
  isOpen,
  onClose,
  onOpenTerminal,
  latency,
}: MobileNavProps) {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const navLinks = [
    { href: "#pipeline", label: t.hud.pipeline, icon: FaCodeBranch },
    { href: "#skills", label: t.hud.architecture, icon: FaServer },
    { href: "#experience", label: t.hud.experience, icon: FaBriefcase },
    { href: "#projects", label: t.hud.projects, icon: FaGlobe },
  ];

  return (
    <div className="fixed inset-0 z-50 md:hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        onClick={onClose}
      />

      {/* Slide-down Menu Container */}
      <div
        className="relative z-10 w-[94%] max-w-md mx-auto mt-4 rounded-3xl border border-emerald-500/30 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl flex flex-col space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar inside Drawer */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <FaMicrochip className="h-4 w-4" />
            </span>
            <span className="font-mono font-bold text-sm text-white">
              {PROFILE_DATA.personal.handle}
            </span>
            <span className="text-zinc-500 text-xs">/control</span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close menu"
          >
            <FaXmark className="h-4 w-4" />
          </button>
        </div>

        {/* Live Status Badge */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-black/60 border border-white/[0.08] text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-bold">{t.hud.sysNominal}</span>
          </div>
          <div className="text-zinc-400 text-[11px]">
            SLA: <span className="text-white font-bold">{PROFILE_DATA.personal.metrics.uptime}</span> • {latency}ms
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col space-y-1">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between px-4 py-3 rounded-2xl text-zinc-200 hover:text-emerald-400 hover:bg-white/5 font-mono text-sm transition-all"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-emerald-400" />
                  <span>{item.label}</span>
                </div>
                <span className="text-zinc-600 text-xs">➔</span>
              </a>
            );
          })}

          <button
            onClick={() => {
              onClose();
              if (onOpenTerminal) onOpenTerminal();
            }}
            className="flex items-center justify-between px-4 py-3 rounded-2xl text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 font-mono text-sm transition-all text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <FaTerminal className="h-4 w-4" />
              <span className="font-bold">{t.hud.cli} Terminal</span>
            </div>
            <span className="text-emerald-400 text-xs">➔</span>
          </button>
        </nav>

        {/* Social & Contact Actions */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <a
              href={PROFILE_DATA.personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 text-zinc-300 hover:text-white border border-white/10"
              aria-label="GitHub"
            >
              <SiGithub className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_DATA.personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 text-[#0A66C2] hover:text-white border border-white/10"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
          </div>

          <a
            href={`mailto:${PROFILE_DATA.personal.socials.email}`}
            onClick={onClose}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-black font-mono text-xs font-bold hover:bg-zinc-200 transition-colors"
          >
            <FaEnvelope className="h-3.5 w-3.5" />
            <span>{t.hud.connect}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
