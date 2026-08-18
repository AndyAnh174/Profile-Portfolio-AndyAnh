"use client";

import React, { useRef } from "react";
import { HudHeader } from "@/components/hud-header";
import { HeroSection } from "@/components/hero-section";
import { PipelineSection } from "@/components/pipeline-section";
import { SkillsBento } from "@/components/skills-bento";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { TerminalPlayground } from "@/components/terminal-playground";
import { FooterSection } from "@/components/footer-section";

export default function Page() {
  const terminalRef = useRef<HTMLDivElement>(null);

  const scrollToTerminal = () => {
    const el = document.getElementById("terminal");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#08090C] text-zinc-100 selection:bg-emerald-500 selection:text-black font-sans relative overflow-x-hidden">
      {/* Floating HUD Navigation Bar */}
      <HudHeader onOpenTerminal={scrollToTerminal} />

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
