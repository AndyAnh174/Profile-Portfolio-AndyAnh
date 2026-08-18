"use client";

import React from "react";
import { SiKubernetes, SiDocker, SiGooglecloud } from "react-icons/si";
import { FaShieldHalved, FaAws } from "react-icons/fa6";
import { TbGauge } from "react-icons/tb";
import { PodDetail } from "@/components/pod-inspector-modal";
import { CLUSTER_PODS } from "./cluster-pods-data";
import { useLanguage } from "@/context/language-context";

interface PodMatrixCardProps {
  onSelectPod: (pod: PodDetail) => void;
}

export function PodMatrixCard({ onSelectPod }: PodMatrixCardProps) {
  const { t } = useLanguage();

  return (
    <div className="lg:col-span-2 rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-cyan-500/40 transition-all duration-300 shadow-xl group">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <SiKubernetes className="h-6 w-6 text-[#326CE5]" />
            </div>
            <div>
              <div className="text-xs font-mono text-cyan-400 font-semibold uppercase tracking-wider">
                {t.bento.k8sSubtitle}
              </div>
              <h3 className="text-xl font-bold text-white">{t.bento.k8sTitle}</h3>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            12 Live Pods (Click to Inspect)
          </span>
        </div>

        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-light">
          {t.bento.k8sDesc}
        </p>

        {/* Interactive Live Pod Matrix Bar with Click to Inspect */}
        <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.06] mb-6">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2.5">
            <span className="flex items-center gap-1.5 text-zinc-300">
              <TbGauge className="h-4 w-4 text-cyan-400" />
              {t.bento.podMatrixTitle}
            </span>
            <span className="text-emerald-400 font-bold">{t.bento.podReady}</span>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2">
            {CLUSTER_PODS.map((pod, i) => (
              <button
                key={pod.id}
                onClick={() => onSelectPod(pod)}
                className="h-9 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/40 hover:border-emerald-400 flex flex-col items-center justify-center cursor-pointer transition-all group/pod"
                title={`Click to inspect ${pod.name}`}
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse group-hover/pod:scale-125 transition-transform" />
                <span className="text-[9px] font-mono text-zinc-400 group-hover/pod:text-white mt-0.5">
                  P{i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Distinct Capability Tiles */}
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
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 font-bold border border-blue-500/20">
            CONTAINER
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
  );
}
