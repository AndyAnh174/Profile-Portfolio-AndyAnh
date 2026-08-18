"use client";

import React, { useState } from "react";
import {
  SiKubernetes,
  SiDocker,
  SiPortainer,
  SiProxmox,
  SiLinux,
  SiDebian,
  SiUbuntu,
  SiNginx,
  SiJenkins,
  SiGithubactions,
  SiGitlab,
  SiLiquibase,
  SiPrometheus,
  SiGrafana,
  SiElasticsearch,
  SiSpringboot,
  SiPostgresql,
  SiRedis,
  SiRabbitmq,
  SiKeycloak,
  SiPython,
  SiFastapi,
  SiNextdotjs,
  SiTypescript,
  SiGooglecloud,
} from "react-icons/si";
import {
  FaServer,
  FaNetworkWired,
  FaShieldHalved,
  FaMicrochip,
  FaTerminal,
  FaRotate,
  FaCodeBranch,
  FaHardDrive,
  FaLock,
  FaBell,
  FaChartLine,
  FaDatabase,
  FaCheck,
  FaRobot,
  FaAws,
} from "react-icons/fa6";
import {
  TbRouter,
  TbShieldLock,
  TbCpu,
  TbTopologyStar3,
  TbGauge,
} from "react-icons/tb";

export function SkillsBento() {
  const [blueGreenSlot, setBlueGreenSlot] = useState<"GREEN" | "BLUE">("GREEN");

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaMicrochip className="h-3.5 w-3.5" />
          <span>ENTERPRISE TECH STACK & ARCHITECTURE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          Technical Skills & Architecture Matrix
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          Production capabilities across Bare-Metal provisioning, Kubernetes cluster orchestration, Jenkins Blue/Green automation, LLMOps observability, and security hardening.
        </p>
      </div>

      {/* Asymmetrical High-Impact Bento Grid with Authentic React Icons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. Containers & Kubernetes Mesh (Span 2 on large screens) */}
        <div className="lg:col-span-2 rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300 shadow-xl group">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <SiKubernetes className="h-6 w-6 text-[#326CE5]" />
                </div>
                <div>
                  <div className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
                    Container Mesh & Workloads
                  </div>
                  <h3 className="text-xl font-bold text-white">Kubernetes & Container Orchestration</h3>
                </div>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                14+ Container Services Live
              </span>
            </div>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-light">
              Containerizing 14+ services with Docker across a 3-tier isolated network (edge → app → data) and managing Kubernetes (K8s / k3s) clusters with HPA autoscaling and zero-downtime rolling updates.
            </p>

            {/* Live Pod Matrix Bar */}
            <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.06] mb-6">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2.5">
                <span className="flex items-center gap-1.5 text-zinc-300">
                  <TbGauge className="h-4 w-4 text-cyan-400" />
                  HCMUTE & Production Cluster Pod Health
                </span>
                <span className="text-emerald-400 font-bold">12/12 READY (100% HEALTHY)</span>
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-2">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-4 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center group/pod"
                    title={`Pod #${i + 1}: Healthy • 0 Restarts`}
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Distinct Capability Tiles with Brand React Icons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-white/[0.06]">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#326CE5]/10 border border-[#326CE5]/20 text-[#326CE5]">
                  <SiKubernetes className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white">Kubernetes (K8s / k3s)</div>
                  <div className="text-[11px] font-mono text-zinc-400">Deployments, Services & HPA</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20">
                K8S
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#2496ED]/10 border border-[#2496ED]/20 text-[#2496ED]">
                  <SiDocker className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white">Docker & Portainer</div>
                  <div className="text-[11px] font-mono text-zinc-400">Multi-Arch Buildx & Compose</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20">
                PROD
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <FaShieldHalved className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white">3-Tier Network Isolation</div>
                  <div className="text-[11px] font-mono text-zinc-400">Edge → App → Data Layers</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                SECURE
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] hover:border-cyan-500/30 transition-all">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#FF9900]/10 border border-[#FF9900]/20 text-[#FF9900] flex items-center gap-1.5">
                  <FaAws className="h-4 w-4" />
                  <SiGooglecloud className="h-4 w-4 text-[#4285F4]" />
                </div>
                <div>
                  <div className="text-xs font-mono font-bold text-white">Multi-Cloud (AWS & GCP)</div>
                  <div className="text-[11px] font-mono text-zinc-400">Hybrid Bare-Metal & Cloud</div>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 font-bold border border-amber-500/20">
                HYBRID
              </span>
            </div>
          </div>
        </div>

        {/* 2. Bare-Metal & MikroTik Gateway (Span 1) */}
        <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 flex flex-col justify-between hover:border-orange-500/40 transition-all duration-300 shadow-xl group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#E57000]/10 border border-[#E57000]/30 text-[#E57000]">
                  <SiProxmox className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-[#E57000] font-semibold uppercase tracking-wider">
                    Hypervisors & Edge
                  </div>
                  <h3 className="text-lg font-bold text-white">Bare-Metal & Networking</h3>
                </div>
              </div>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              On-premise bare-metal server provisioning, high-availability Proxmox virtualization, MikroTik RouterOS edge routing, and isolated VLAN segmentation.
            </p>

            {/* Gauge Box */}
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Proxmox Bare-Metal:</span>
                <span className="text-[#E57000] font-bold">Dual E5-2680 v4</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">ECC DDR4 Memory:</span>
                <span className="text-emerald-400 font-bold">196 GB RAM</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full bg-linear-to-r from-[#E57000] to-emerald-400 rounded-full w-4/5" />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
                <span>28 Cores / 56 Threads</span>
                <span>VLAN 10/20/30 Isolated</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#E57000]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#E57000]/10 text-[#E57000]">
                  <SiProxmox className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">Proxmox VE (HA VMs / LXCs)</span>
              </div>
              <span className="text-[10px] text-[#E57000] font-bold">HYPERVISOR</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-orange-500/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400">
                  <TbRouter className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">MikroTik RouterOS (VLANs)</span>
              </div>
              <span className="text-[10px] text-orange-400 font-bold">GATEWAY</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-emerald-500/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#E95420]/10 text-[#E95420] flex items-center gap-1">
                  <SiDebian className="h-3.5 w-3.5 text-[#A81D33]" />
                  <SiUbuntu className="h-3.5 w-3.5 text-[#E95420]" />
                </div>
                <span className="text-white font-medium">Linux (Debian / Ubuntu Server)</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">OS</span>
            </div>
          </div>
        </div>

        {/* 3. CI/CD & Blue/Green Automation */}
        <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 shadow-xl group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#D24939]/10 border border-[#D24939]/30 text-[#D24939]">
                  <SiJenkins className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                    Zero-Downtime Engine
                  </div>
                  <h3 className="text-lg font-bold text-white">CI/CD & Blue/Green</h3>
                </div>
              </div>
              <button
                onClick={() => setBlueGreenSlot(blueGreenSlot === "GREEN" ? "BLUE" : "GREEN")}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 cursor-pointer hover:bg-emerald-500/30 transition-all flex items-center gap-1.5 font-bold"
              >
                <FaRotate className="h-3 w-3 animate-spin" />
                SLOT: {blueGreenSlot}
              </button>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              Jenkins pipelines with Blue/Green zero-downtime deployment, self-hosted GitHub Actions runners, GitLab CI, and Liquibase database migrations.
            </p>

            {/* Interactive Slot Box */}
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Nginx Reverse Proxy:</span>
                <span className="text-emerald-400 font-bold">HOT-SWAP ACTIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono">
                <div className={`p-2 rounded-xl border transition-all ${blueGreenSlot === "GREEN" ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400 font-bold shadow-lg shadow-emerald-950/50" : "bg-white/5 border-white/5 text-zinc-500"}`}>
                  GREEN (Live)
                </div>
                <div className={`p-2 rounded-xl border transition-all ${blueGreenSlot === "BLUE" ? "bg-cyan-500/20 border-cyan-500/50 text-cyan-400 font-bold shadow-lg shadow-cyan-950/50" : "bg-white/5 border-white/5 text-zinc-500"}`}>
                  BLUE (Standby)
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#D24939]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#D24939]/10 text-[#D24939]">
                  <SiJenkins className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">Jenkins (Blue/Green Deploy)</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">PROD</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#2088FF]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#2088FF]/10 text-[#2088FF] flex items-center gap-1">
                  <SiGithubactions className="h-3.5 w-3.5" />
                  <SiGitlab className="h-3.5 w-3.5 text-[#FC6D26]" />
                </div>
                <span className="text-white font-medium">GitHub Actions & GitLab CI</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">CI/CD</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#29A3DF]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#29A3DF]/10 text-[#29A3DF]">
                  <SiLiquibase className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">Liquibase & Flyway DB Migrations</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">MIGRATE</span>
            </div>
          </div>
        </div>

        {/* 4. Observability, Alerting & LLMOps */}
        <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 shadow-xl group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#E6522C]/10 border border-[#E6522C]/30 text-[#E6522C]">
                  <SiPrometheus className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider">
                    Full-Stack SRE
                  </div>
                  <h3 className="text-lg font-bold text-white">Observability & LLMOps</h3>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30">
                Alertmanager
              </span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              Full-stack metrics with Prometheus, Grafana, Alertmanager routing to Telegram/Slack, Loki, and LangSmith tracing for local LLM inference.
            </p>

            {/* Sparkline Curve */}
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-1">
                <span>Cluster P99 Latency:</span>
                <span className="text-emerald-400 font-bold">11.8 ms</span>
              </div>
              <svg className="w-full h-8 stroke-amber-400 fill-none" viewBox="0 0 200 30">
                <path
                  d="M0,25 Q30,18 60,22 T120,8 T160,14 T200,6"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#F46800]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#F46800]/10 text-[#F46800] flex items-center gap-1">
                  <SiPrometheus className="h-3.5 w-3.5 text-[#E6522C]" />
                  <SiGrafana className="h-3.5 w-3.5 text-[#F46800]" />
                </div>
                <span className="text-white font-medium">Prometheus, Grafana & Loki</span>
              </div>
              <span className="text-[10px] text-amber-400 font-bold">TELEMETRY</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-amber-500/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400">
                  <FaBell className="h-3.5 w-3.5" />
                </div>
                <span className="text-white font-medium">Alertmanager (Telegram / Slack)</span>
              </div>
              <span className="text-[10px] text-amber-400 font-bold">ALERTS</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-violet-500/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-400">
                  <FaRobot className="h-3.5 w-3.5" />
                </div>
                <span className="text-white font-medium">LangSmith LLMOps & Ollama GPU</span>
              </div>
              <span className="text-[10px] text-violet-400 font-bold">LLMOPS</span>
            </div>
          </div>
        </div>

        {/* 5. Security Hardening & Published CVEs */}
        <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 flex flex-col justify-between hover:border-red-500/40 transition-all duration-300 shadow-xl group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400">
                  <FaShieldHalved className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-red-400 font-semibold uppercase tracking-wider">
                    Published CVEs
                  </div>
                  <h3 className="text-lg font-bold text-white">Security Hardening</h3>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-red-500/10 text-red-400 border border-red-500/30">
                2 CVE Disclosures
              </span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              CrowdSec intrusion prevention, Keycloak SSO/OAuth2, ClamAV antivirus file scanning, Restic backups, and security vulnerability research.
            </p>

            {/* CVE Disclosure Box */}
            <div className="p-3.5 rounded-2xl bg-red-950/20 border border-red-500/30 mb-4 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-white">CVE-2026-22706</span>
                <span className="text-[10px] text-red-400 font-semibold">Strapi CMS</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="font-bold text-white">CVE-2026-47380</span>
                <span className="text-[10px] text-red-400 font-semibold">NocoDB</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-red-500/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400">
                  <TbShieldLock className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">CrowdSec IPS & Bot Defense</span>
              </div>
              <span className="text-[10px] text-red-400 font-bold">IPS/WAF</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#4B8BF5]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#4B8BF5]/10 text-[#4B8BF5]">
                  <SiKeycloak className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">Keycloak SSO & OAuth2 / OIDC</span>
              </div>
              <span className="text-[10px] text-[#4B8BF5] font-bold">IAM</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-emerald-500/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <FaDatabase className="h-3.5 w-3.5" />
                </div>
                <span className="text-white font-medium">Restic Daily Incremental Backups</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">BACKUP</span>
            </div>
          </div>
        </div>

        {/* 6. Distributed Backend, Search & AI MCP */}
        <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 flex flex-col justify-between hover:border-violet-500/40 transition-all duration-300 shadow-xl group">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-[#6DB33F]/10 border border-[#6DB33F]/30 text-[#6DB33F]">
                  <SiSpringboot className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-violet-400 font-semibold uppercase tracking-wider">
                    Enterprise Stack
                  </div>
                  <h3 className="text-lg font-bold text-white">Backend & Search DB</h3>
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#6DB33F]/10 text-[#6DB33F] border border-[#6DB33F]/30 font-semibold">
                Spring Boot 3.5
              </span>
            </div>

            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              Java Spring Boot 3.5 (JVM ZGC), Elasticsearch 8.x Vietnamese full-text search, PostgreSQL 17 / PostGIS, Redis 7, RabbitMQ, and MCP AI servers.
            </p>

            {/* Microservice Tech Tags with React Icons */}
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400 flex items-center gap-1.5">
                  <SiElasticsearch className="h-3.5 w-3.5 text-[#005571]" />
                  Search & DB Architecture:
                </span>
                <span className="text-violet-400 font-bold">Elasticsearch 8.x</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-zinc-300 border border-white/10">
                  <SiPostgresql className="h-3 w-3 text-[#4169E1]" /> PostgreSQL 17
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-zinc-300 border border-white/10">
                  <SiRedis className="h-3 w-3 text-[#DC382D]" /> Redis 7
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-zinc-300 border border-white/10">
                  <SiRabbitmq className="h-3 w-3 text-[#FF6600]" /> RabbitMQ
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#6DB33F]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#6DB33F]/10 text-[#6DB33F]">
                  <SiSpringboot className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">Java Spring Boot 3.5 (JVM ZGC)</span>
              </div>
              <span className="text-[10px] text-[#6DB33F] font-bold">JAVA</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#005571]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#005571]/10 text-[#005571]">
                  <SiElasticsearch className="h-4 w-4" />
                </div>
                <span className="text-white font-medium">Elasticsearch 8.x (VN Analyzer)</span>
              </div>
              <span className="text-[10px] text-cyan-400 font-bold">SEARCH</span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#3178C6]/30 transition-all">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-[#3178C6]/10 text-[#3178C6] flex items-center gap-1">
                  <SiTypescript className="h-3.5 w-3.5" />
                  <SiNextdotjs className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="text-white font-medium">Model Context Protocol (MCP Server)</span>
              </div>
              <span className="text-[10px] text-[#3178C6] font-bold">AI MCP</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
