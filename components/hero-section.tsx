"use client";

import React, { useState } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import { InfrastructureVisualizer } from "@/components/infrastructure-visualizer";
import { Marquee } from "@/components/ui/marquee";
import { SilkWaves } from "@/components/ui/silk-waves";
import {
  SiKubernetes,
  SiDocker,
  SiProxmox,
  SiJenkins,
  SiSpringboot,
  SiElasticsearch,
  SiPrometheus,
  SiGrafana,
  SiPostgresql,
  SiRedis,
  SiKeycloak,
  SiTypescript,
  SiPython,
  SiLinux,
} from "react-icons/si";
import {
  FaTerminal,
  FaShieldHalved,
  FaArrowRight,
  FaCopy,
  FaCheck,
  FaServer,
  FaMicrochip,
  FaCodeBranch,
} from "react-icons/fa6";
import {
  TbRouter,
  TbShieldCheck,
  TbActivity,
} from "react-icons/tb";

export function HeroSection({
  onOpenTerminal,
}: {
  onOpenTerminal?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const curlCommand = "curl -sSL https://andyanh174.dev/resume.sh | sh";

  const copyCurl = () => {
    navigator.clipboard.writeText(curlCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const techMarquee = [
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
    { name: "Proxmox VE", icon: SiProxmox, color: "#E57000" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "MikroTik", icon: TbRouter, color: "#F59E0B" },
    { name: "Jenkins", icon: SiJenkins, color: "#D24939" },
    { name: "Spring Boot 3.5", icon: SiSpringboot, color: "#6DB33F" },
    { name: "Elasticsearch 8.x", icon: SiElasticsearch, color: "#00BFB3" },
    { name: "Prometheus", icon: SiPrometheus, color: "#E6522C" },
    { name: "Grafana", icon: SiGrafana, color: "#F46800" },
    { name: "CrowdSec IPS", icon: FaShieldHalved, color: "#EF4444" },
    { name: "Keycloak SSO", icon: SiKeycloak, color: "#4B8BF5" },
    { name: "PostgreSQL 17", icon: SiPostgresql, color: "#4169E1" },
    { name: "Redis 7", icon: SiRedis, color: "#DC382D" },
    { name: "Linux Server", icon: SiLinux, color: "#FCC624" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 px-4 sm:px-8">
      {/* Background WebGL Silk Waves */}
      <SilkWaves
        speed={0.5}
        scale={2.0}
        opacity={0.3}
        className="absolute inset-0"
      />

      {/* Cyber Subtle Grid Matrix */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Grid Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
        {/* Left Column: Profile & Mission */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-950/40 text-emerald-400 text-xs font-mono mb-6 backdrop-blur-md shadow-lg shadow-emerald-950/40">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>OPERATING PRODUCTION CLOUD PLATFORMS</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4 font-sans">
            <span>{PROFILE_DATA.personal.name}</span>
            <span className="block text-xl sm:text-2xl font-mono font-medium text-transparent bg-clip-text bg-linear-to-r from-emerald-400 via-cyan-400 to-emerald-300 mt-1">
              ({PROFILE_DATA.personal.nickname}) • @{PROFILE_DATA.personal.handle}
            </span>
          </h1>

          <div className="text-sm font-mono text-cyan-400 font-semibold mb-4">
            Infrastructure & DevOps Engineer | Data Engineering @ HCMUTE
          </div>

          <p className="text-base text-zinc-300 mb-6 leading-relaxed font-light">
            Specialized in <span className="text-white font-medium">on-premise bare-metal provisioning (Proxmox VE & MikroTik)</span>, containerizing <span className="text-emerald-400 font-mono">14+ microservices with Kubernetes & Docker</span>, and automating <span className="text-white font-medium">Jenkins Blue/Green zero-downtime CI/CD</span>.
          </p>

          {/* Quick CLI Trigger Bar */}
          <div className="w-full max-w-md mb-8 flex items-center gap-2 p-2 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl">
            <div className="flex items-center gap-2 px-3 text-xs font-mono text-zinc-400 w-full truncate">
              <span className="text-emerald-400 font-bold">$</span>
              <span className="truncate text-zinc-200">{curlCommand}</span>
            </div>
            <button
              onClick={copyCurl}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 transition-all cursor-pointer shrink-0"
              title="Copy Command"
            >
              {copied ? (
                <FaCheck className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <FaCopy className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              onClick={onOpenTerminal}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition-all cursor-pointer shrink-0"
            >
              <FaTerminal className="h-3 w-3" />
              <span>CLI</span>
            </button>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 w-full max-w-md">
            <div className="p-3 rounded-2xl border border-white/[0.08] bg-black/40 backdrop-blur-md">
              <div className="text-xs font-mono text-zinc-400">SLA Uptime</div>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-0.5">99.999%</div>
            </div>
            <div className="p-3 rounded-2xl border border-white/[0.08] bg-black/40 backdrop-blur-md">
              <div className="text-xs font-mono text-zinc-400">Services</div>
              <div className="text-xl font-bold font-mono text-cyan-400 mt-0.5">14+</div>
            </div>
            <div className="p-3 rounded-2xl border border-white/[0.08] bg-black/40 backdrop-blur-md">
              <div className="text-xs font-mono text-zinc-400">CVEs Disclosed</div>
              <div className="text-xl font-bold font-mono text-red-400 mt-0.5">2</div>
            </div>
          </div>
        </div>

        {/* Right Column: Live Infrastructure Visualizer */}
        <div className="lg:col-span-6 w-full">
          <InfrastructureVisualizer />
        </div>
      </div>

      {/* Infinite Tech Marquee */}
      <div className="relative w-full max-w-7xl mx-auto mt-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee pauseOnHover className="py-2 [--duration:35s]">
          {techMarquee.map((tech, idx) => {
            const TechIcon = tech.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2 mx-2 rounded-2xl bg-black/50 border border-white/[0.06] backdrop-blur-md hover:border-white/20 transition-all cursor-default"
              >
                <TechIcon className="h-4 w-4 shrink-0" style={{ color: tech.color }} />
                <span className="text-xs font-mono text-zinc-200 font-medium whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </Marquee>
      </div>
    </section>
  );
}
