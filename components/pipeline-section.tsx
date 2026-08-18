"use client";

import React, { useState } from "react";
import {
  SiGithubactions,
  SiDocker,
  SiJenkins,
  SiKubernetes,
  SiPrometheus,
  SiGrafana,
} from "react-icons/si";
import {
  FaShieldHalved,
  FaPlay,
  FaRotate,
  FaClock,
  FaCheck,
  FaCopy,
  FaArrowRight,
  FaTerminal,
  FaCodeBranch,
} from "react-icons/fa6";
import {
  TbShieldCheck,
  TbGauge,
} from "react-icons/tb";

interface PipelineStage {
  id: string;
  name: string;
  subtitle: string;
  icon: React.ElementType;
  iconColor: string;
  duration: string;
  tool: string;
  substeps: string[];
  logs: string[];
}

export function PipelineSection() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"logs" | "manifest" | "metrics">("logs");

  const stages: PipelineStage[] = [
    {
      id: "stage-1",
      name: "Source & Validation",
      subtitle: "Lint, Typecheck & Signature",
      icon: SiGithubactions,
      iconColor: "#2088FF",
      duration: "1.2s",
      tool: "GitHub Actions / Git",
      substeps: [
        "Commit GPG Signature Verified",
        "TypeScript Strict Compile (0 errors)",
        "ESLint & Markdown Linting Passed",
      ],
      logs: [
        "[00:00:01] ⚡ Checking git revision: commit 8f2a1b9 (main branch)",
        "[00:00:01] 👤 Author: Hồ Việt Anh <hovietanh147@gmail.com>",
        "[00:00:02] 🔍 Running TypeScript compiler (tsc --noEmit)...",
        "[00:00:02] ✨ TypeScript check completed in 1.18s with 0 errors.",
      ],
    },
    {
      id: "stage-2",
      name: "Security & SAST",
      subtitle: "Vulnerabilities & CrowdSec",
      icon: FaShieldHalved,
      iconColor: "#EF4444",
      duration: "2.5s",
      tool: "Trivy & CrowdSec",
      substeps: [
        "Secret Leaks & Token Audit: Clean",
        "Trivy Container & Dependency Scan",
        "CrowdSec Dynamic Policy Verification",
      ],
      logs: [
        "[00:00:03] 🛡️  Initializing Trivy security scanner v0.58...",
        "[00:00:04] 🔒 Scanning 24 filesystem layers for secret leaks... 0 detected.",
        "[00:00:05] 🛡️  Auditing dependencies against GitHub Advisory DB & CVE database.",
        "[00:00:05] ✅ Scan Result: 0 Critical, 0 High. Security gate PASSED.",
      ],
    },
    {
      id: "stage-3",
      name: "Container Packaging",
      subtitle: "Multi-Arch Docker Build",
      icon: SiDocker,
      iconColor: "#2496ED",
      duration: "3.8s",
      tool: "Docker Buildx",
      substeps: [
        "Multi-Arch linux/amd64 + arm64",
        "Layer Caching & Size Optimization (84MB)",
        "Digest Push to Harbor Registry",
      ],
      logs: [
        "[00:00:06] 📦 Docker Buildx context initialized.",
        "[00:00:07] ⚙️  Building multi-platform image (linux/amd64, linux/arm64)...",
        "[00:00:08] 🚀 Image compressed: registry.hcmute.edu.vn/app:v3.5 (84.2 MB)",
        "[00:00:09] 🔑 Pushed digest: sha256:8f2a1b9c0d12e34f7819ab23cd45e6",
      ],
    },
    {
      id: "stage-4",
      name: "Blue/Green Deployment",
      subtitle: "Zero-Downtime Hot-Swap",
      icon: SiJenkins,
      iconColor: "#D24939",
      duration: "2.9s",
      tool: "Jenkins & K8s",
      substeps: [
        "Deploy to Green Slot (Spring Boot 3.5)",
        "Liquibase Database Schema Migration",
        "90s Health Check & Nginx Reverse Proxy Hot-Swap",
      ],
      logs: [
        "[00:00:10] 🔄 Jenkins Orchestrator: Triggering Blue/Green deployment...",
        "[00:00:11] 🍃 Green slot spinning up on Kubernetes (k3s / K8s)...",
        "[00:00:12] 🗄️  Liquibase: 4 database changesets executed with 0 rollback.",
        "[00:00:12] 🔀 Nginx reverse proxy hot-swap executed. Zero downtime.",
      ],
    },
    {
      id: "stage-5",
      name: "Telemetry & SRE",
      subtitle: "Prometheus & LangSmith",
      icon: SiPrometheus,
      iconColor: "#E6522C",
      duration: "0.9s",
      tool: "Grafana & LangSmith",
      substeps: [
        "24/24 Pods Probed (100% Healthy)",
        "Alertmanager Connected (Telegram/Slack)",
        "LangSmith LLMOps Latency P99: 11.8ms",
      ],
      logs: [
        "[00:00:13] 📊 Prometheus scraping 24/24 pod endpoints... ALL HEALTHY.",
        "[00:00:14] 📈 Grafana Telemetry: Cluster latency P99 at 11.8ms.",
        "[00:00:14] 🤖 LangSmith LLMOps tracing active for local LLM inference.",
        "[00:00:14] 🟢 Production SLA: 99.999% | PIPELINE RUN COMPLETED SUCCESSFULLY.",
      ],
    },
  ];

  const handleTriggerRun = () => {
    setIsRunning(true);
    setActiveStage(0);

    const interval = setInterval(() => {
      setActiveStage((prev) => {
        if (prev >= stages.length - 1) {
          clearInterval(interval);
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
  };

  const handleCopyLogs = () => {
    const currentLogs = stages[activeStage].logs.join("\n");
    navigator.clipboard.writeText(currentLogs);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="pipeline" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaCodeBranch className="h-3.5 w-3.5" />
          <span>GITOPS AUTOMATION PIPELINE</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          Automated CI/CD & GitOps Flow
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          Real enterprise delivery DAG connecting commit validation, security SAST auditing, Docker multi-arch packaging, Jenkins Blue/Green zero-downtime deployment, and SRE telemetry.
        </p>
      </div>

      {/* Pipeline Visual Container */}
      <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Top Pipeline Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
            </div>
            <div>
              <div className="text-xs font-mono text-zinc-400 flex items-center gap-2">
                <span>PIPELINE #2026.08</span>
                <span className="text-zinc-600">•</span>
                <span className="text-emerald-400 font-semibold">BRANCH: main</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-300">COMMIT: 8f2a1b9</span>
              </div>
              <div className="text-sm font-semibold text-white mt-0.5">
                HCMUTE ERP & B2B Zero-Downtime Release Flow
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleTriggerRun}
              disabled={isRunning}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                isRunning
                  ? "bg-amber-500/20 text-amber-400 border border-amber-500/30 animate-pulse"
                  : "bg-emerald-500 text-black hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
              }`}
            >
              {isRunning ? (
                <>
                  <FaRotate className="h-3.5 w-3.5 animate-spin" />
                  <span>EXECUTING STAGES...</span>
                </>
              ) : (
                <>
                  <FaPlay className="h-3 w-3 fill-current" />
                  <span>TRIGGER PIPELINE RUN</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 5-Stage Interactive DAG Pipeline Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative mb-8">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const isSelected = activeStage === index;
            const isPassed = index < activeStage || (!isRunning && activeStage === stages.length - 1);

            return (
              <div
                key={stage.id}
                onClick={() => setActiveStage(index)}
                className={`relative rounded-2xl p-5 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "bg-slate-800/90 border-emerald-500/60 shadow-xl shadow-emerald-950/40 ring-1 ring-emerald-500/30"
                    : "bg-slate-900/40 border-white/[0.06] hover:bg-slate-800/40 hover:border-white/20"
                }`}
              >
                {/* Stage Header */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2.5 rounded-xl border ${
                        isSelected
                          ? "bg-white/10 border-emerald-500/50 shadow-md"
                          : "bg-white/5 border-white/10"
                      }`}
                    >
                      <Icon className="h-5 w-5" style={{ color: stage.iconColor }} />
                    </div>

                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-400">
                      <FaClock className="h-3 w-3 text-zinc-500" />
                      <span>{stage.duration}</span>
                    </div>
                  </div>

                  <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Stage 0{index + 1}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    {stage.name}
                  </h4>
                  <div className="text-xs font-mono text-emerald-400 mb-3 font-medium">
                    {stage.tool}
                  </div>

                  {/* Sub-steps */}
                  <div className="space-y-1.5">
                    {stage.substeps.map((sub, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-start gap-1.5 text-[11px] text-zinc-300 font-mono leading-snug"
                      >
                        <FaCheck
                          className={`h-2.5 w-2.5 shrink-0 mt-1 ${
                            isPassed || isSelected
                              ? "text-emerald-400"
                              : "text-zinc-600"
                          }`}
                        />
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="pt-3 mt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono">
                  <span
                    className={
                      isSelected
                        ? "text-emerald-400 font-bold"
                        : isPassed
                          ? "text-emerald-500"
                          : "text-zinc-500"
                    }
                  >
                    {isSelected
                      ? isRunning
                        ? "RUNNING..."
                        : "SELECTED"
                      : isPassed
                        ? "PASSED"
                        : "QUEUED"}
                  </span>
                  <FaArrowRight
                    className={`h-2.5 w-2.5 ${
                      isSelected ? "text-emerald-400" : "text-zinc-600"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Terminal & Telemetry Console */}
        <div className="rounded-2xl border border-white/[0.08] bg-black/90 overflow-hidden">
          {/* Console Header Tabs */}
          <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5 mr-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
                <span className="h-3 w-3 rounded-full bg-green-500/80 inline-block" />
              </div>

              <div className="flex gap-1">
                <button
                  onClick={() => setActiveTab("logs")}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    activeTab === "logs"
                      ? "bg-white/10 text-emerald-400 font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Execution Logs
                </button>
                <button
                  onClick={() => setActiveTab("manifest")}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    activeTab === "manifest"
                      ? "bg-white/10 text-emerald-400 font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  GitOps Spec
                </button>
                <button
                  onClick={() => setActiveTab("metrics")}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    activeTab === "metrics"
                      ? "bg-white/10 text-emerald-400 font-bold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  SRE Telemetry
                </button>
              </div>
            </div>

            <button
              onClick={handleCopyLogs}
              className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <FaCheck className="h-3 w-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <FaCopy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Console Body */}
          <div className="p-4 sm:p-6 font-mono text-xs sm:text-sm text-zinc-300 overflow-x-auto min-h-[140px] space-y-2">
            {activeTab === "logs" && (
              <>
                <div className="text-zinc-500 text-xs">
                  # Active Stream: Stage 0{activeStage + 1} — {stages[activeStage].name} ({stages[activeStage].tool})
                </div>
                {stages[activeStage].logs.map((log, lIdx) => (
                  <div key={lIdx} className="leading-relaxed">
                    {log}
                  </div>
                ))}
              </>
            )}

            {activeTab === "manifest" && (
              <div className="text-zinc-300 space-y-1">
                <span className="text-cyan-400">apiVersion:</span> apps/v1<br />
                <span className="text-cyan-400">kind:</span> Deployment<br />
                <span className="text-cyan-400">metadata:</span><br />
                &nbsp;&nbsp;<span className="text-emerald-400">name:</span> hcmute-erp-production-green<br />
                &nbsp;&nbsp;<span className="text-emerald-400">namespace:</span> core-enterprise<br />
                <span className="text-cyan-400">spec:</span><br />
                &nbsp;&nbsp;<span className="text-amber-400">replicas:</span> 3<br />
                &nbsp;&nbsp;<span className="text-amber-400">strategy:</span> BlueGreen<br />
                &nbsp;&nbsp;<span className="text-amber-400">containers:</span><br />
                &nbsp;&nbsp;&nbsp;&nbsp;- <span className="text-emerald-400">image:</span> registry.hcmute.edu.vn/app:v3.5<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">jvm_options:</span> &quot;-XX:+UseZGC -Xms2g -Xmx4g&quot;<br />
              </div>
            )}

            {activeTab === "metrics" && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-zinc-500">P99 Latency</div>
                  <div className="text-base font-bold text-emerald-400 mt-1">11.8 ms</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-zinc-500">Service SLA</div>
                  <div className="text-base font-bold text-emerald-400 mt-1">99.999%</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-zinc-500">Error Budget</div>
                  <div className="text-base font-bold text-cyan-400 mt-1">100.0%</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="text-zinc-500">Pods Running</div>
                  <div className="text-base font-bold text-amber-400 mt-1">24 / 24</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
