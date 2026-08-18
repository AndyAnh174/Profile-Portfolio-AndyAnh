"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PROFILE_DATA } from "@/lib/profile-data";
import {
  SiGithub,
} from "react-icons/si";
import {
  FaMicrochip,
  FaTerminal,
  FaEnvelope,
  FaLinkedin,
} from "react-icons/fa6";

export function HudHeader({
  onOpenTerminal,
}: {
  onOpenTerminal?: () => void;
}) {
  const [latency, setLatency] = useState(12);
  const [isScrolled, setIsScrolled] = useState(false);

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
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full border transition-all duration-300 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-xl border-emerald-500/20 shadow-2xl shadow-emerald-950/20"
            : "bg-black/40 backdrop-blur-md border-white/10"
        }`}
      >
        {/* Brand / Identifier */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-mono font-bold text-white group"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/20 transition-all">
              <FaMicrochip className="h-4 w-4" />
            </span>
            <span className="hidden sm:inline-block">
              {PROFILE_DATA.personal.handle}
            </span>
            <span className="text-zinc-500 font-normal hidden md:inline">
              /devops-control
            </span>
          </Link>

          {/* Live System Status HUD Badge */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 font-medium">SYS NOMINAL</span>
            <span className="text-zinc-600">|</span>
            <span>SLA {PROFILE_DATA.personal.metrics.uptime}</span>
            <span className="text-zinc-600">|</span>
            <span className="text-zinc-400">{latency}ms</span>
          </div>
        </div>

        {/* Navigation Anchors */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono tracking-wide text-zinc-300">
          <a
            href="#pipeline"
            className="hover:text-emerald-400 transition-colors"
          >
            Pipeline
          </a>
          <a
            href="#skills"
            className="hover:text-emerald-400 transition-colors"
          >
            Architecture
          </a>
          <a
            href="#experience"
            className="hover:text-emerald-400 transition-colors"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="hover:text-emerald-400 transition-colors"
          >
            Projects
          </a>
          <a
            href="#terminal"
            className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
          >
            <FaTerminal className="h-3 w-3 text-emerald-400" />
            CLI
          </a>
        </nav>

        {/* Actions & Socials */}
        <div className="flex items-center gap-2">
          {onOpenTerminal && (
            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-500/50 transition-all cursor-pointer"
              title="Open Interactive Terminal"
            >
              <FaTerminal className="h-3 w-3" />
              <span className="hidden sm:inline">CLI</span>
            </button>
          )}

          <a
            href={PROFILE_DATA.personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="GitHub Profile"
          >
            <SiGithub className="h-4 w-4" />
          </a>

          <a
            href={PROFILE_DATA.personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin className="h-4 w-4 text-[#0A66C2]" />
          </a>

          <a
            href={`mailto:${PROFILE_DATA.personal.socials.email}`}
            className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
          >
            <FaEnvelope className="h-3 w-3" />
            <span>Connect</span>
          </a>
        </div>
      </div>
    </header>
  );
}
