"use client";

import React, { useState, useEffect } from "react";
import { HudHeader } from "@/components/hud-header";
import { HeroSection } from "@/components/hero-section";
import { PipelineSection } from "@/components/pipeline-section";
import { SkillsBento } from "@/components/skills-bento";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { TerminalPlayground } from "@/components/terminal-playground";
import { FooterSection } from "@/components/footer-section";
import { CommandPalette } from "@/components/command-palette";

export default function Page() {
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  const scrollToTerminal = () => {
    const el = document.getElementById("terminal");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Trigger Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#08090C] text-zinc-100 selection:bg-emerald-500 selection:text-black font-sans relative overflow-x-hidden">
      {/* Global Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onOpenTerminal={scrollToTerminal}
      />

      {/* Floating HUD Navigation Bar */}
      <HudHeader
        onOpenTerminal={scrollToTerminal}
        onOpenSearch={() => setIsPaletteOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection onOpenTerminal={scrollToTerminal} />
        <PipelineSection />
        <SkillsBento />
        <ProjectsSection />
        <ExperienceSection />
        <TerminalPlayground />
      </main>

      {/* Footer & Contact Bridge */}
      <FooterSection />
    </div>
  );
}
