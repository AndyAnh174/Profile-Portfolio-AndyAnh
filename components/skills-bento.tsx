"use client";

import React, { useState } from "react";
import { FaMicrochip } from "react-icons/fa6";
import { PodInspectorModal, PodDetail } from "@/components/pod-inspector-modal";
import { useLanguage } from "@/context/language-context";
import { PodMatrixCard } from "./skills-bento/pod-matrix-card";
import { BaremetalCard } from "./skills-bento/baremetal-card";
import { CanaryTrafficCard } from "./skills-bento/canary-traffic-card";
import { TelemetryCard } from "./skills-bento/telemetry-card";
import { SecurityCveCard } from "./skills-bento/security-cve-card";
import { DistributedBackendCard } from "./skills-bento/distributed-backend-card";

export function SkillsBento() {
  const { t } = useLanguage();
  const [selectedPod, setSelectedPod] = useState<PodDetail | null>(null);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Pod Inspector Modal */}
      <PodInspectorModal
        pod={selectedPod}
        onClose={() => setSelectedPod(null)}
      />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaMicrochip className="h-3.5 w-3.5" />
          <span>{t.bento.badge}</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          {t.bento.title}
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          {t.bento.description}
        </p>
      </div>

      {/* Asymmetrical High-Impact Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. Containers & Kubernetes Mesh */}
        <PodMatrixCard onSelectPod={setSelectedPod} />

        {/* 2. Bare-Metal & MikroTik Gateway */}
        <BaremetalCard />

        {/* 3. CI/CD & Canary Traffic Splitter */}
        <CanaryTrafficCard />

        {/* 4. Observability, Alerting & LLMOps */}
        <TelemetryCard />

        {/* 5. Security Hardening & Published CVEs */}
        <SecurityCveCard />

        {/* 6. Distributed Backend & AI Search */}
        <DistributedBackendCard />
      </div>
    </section>
  );
}
