"use client";

import React, { useState } from "react";
import {
  SiKubernetes,
  SiDocker,
  SiSpringboot,
  SiPostgresql,
  SiRedis,
  SiElasticsearch,
  SiPrometheus,
  SiKeycloak,
} from "react-icons/si";
import {
  FaCheck,
  FaXmark,
  FaTerminal,
  FaServer,
  FaMicrochip,
  FaRotate,
  FaShieldHalved,
  FaNetworkWired,
  FaClock,
} from "react-icons/fa6";

export interface PodDetail {
  id: string;
  name: string;
  namespace: string;
  node: string;
  ip: string;
  status: "Running" | "Ready" | "Standby";
  cpuUsage: string;
  memoryUsage: string;
  cpuLimit: string;
  memLimit: string;
  restarts: number;
  uptime: string;
  image: string;
  ports: string[];
  env: string[];
  events: string[];
}

interface PodInspectorModalProps {
  pod: PodDetail | null;
  onClose: () => void;
}

export function PodInspectorModal({ pod, onClose }: PodInspectorModalProps) {
  const [activeTab, setActiveTab] = useState<"spec" | "metrics" | "events">("spec");

  if (!pod) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-950/95 shadow-2xl overflow-hidden font-sans backdrop-blur-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-black/40">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#326CE5]/15 border border-[#326CE5]/30 text-[#326CE5]">
              <SiKubernetes className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-white">
                  {pod.name}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  {pod.status}
                </span>
              </div>
              <div className="text-[11px] font-mono text-zinc-400">
                namespace: <span className="text-cyan-400">{pod.namespace}</span> • node: <span className="text-amber-400">{pod.node}</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <FaXmark className="h-4 w-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-white/[0.06] bg-black/20 text-xs font-mono">
          <button
            onClick={() => setActiveTab("spec")}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              activeTab === "spec"
                ? "bg-white/10 text-emerald-400 font-bold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Pod Specifications
          </button>
          <button
            onClick={() => setActiveTab("metrics")}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              activeTab === "metrics"
                ? "bg-white/10 text-emerald-400 font-bold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Resource Telemetry
          </button>
          <button
            onClick={() => setActiveTab("events")}
            className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
              activeTab === "events"
                ? "bg-white/10 text-emerald-400 font-bold"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            Kubectl Events (0 errors)
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto max-h-[60vh] space-y-4 font-mono text-xs text-zinc-300">
          {activeTab === "spec" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-[10px] text-zinc-500">CONTAINER IMAGE</div>
                  <div className="text-xs text-emerald-400 font-bold mt-1 truncate">
                    {pod.image}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-[10px] text-zinc-500">POD IP ADDRESS</div>
                  <div className="text-xs text-cyan-400 font-bold mt-1">
                    {pod.ip}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-[10px] text-zinc-500">RESTART COUNT</div>
                  <div className="text-xs text-emerald-400 font-bold mt-1">
                    {pod.restarts} (Healthy)
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-[10px] text-zinc-500">UPTIME</div>
                  <div className="text-xs text-white font-bold mt-1">
                    {pod.uptime}
                  </div>
                </div>
              </div>

              {/* Ports & Environment Variables */}
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] space-y-2">
                <div className="text-[10px] text-zinc-500">EXPOSED CONTAINER PORTS</div>
                <div className="flex flex-wrap gap-1.5">
                  {pod.ports.map((p, pIdx) => (
                    <span
                      key={pIdx}
                      className="px-2.5 py-0.5 rounded-md bg-white/10 text-white font-bold text-[11px]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] space-y-2">
                <div className="text-[10px] text-zinc-500">INJECTED ENVIRONMENT VARIABLES</div>
                <div className="space-y-1 text-[11px] text-zinc-300">
                  {pod.env.map((env, eIdx) => (
                    <div key={eIdx} className="truncate">
                      <span className="text-emerald-400">{env.split("=")[0]}</span>=
                      <span className="text-zinc-400">{env.split("=")[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "metrics" && (
            <div className="space-y-4">
              {/* CPU & Memory Gauges */}
              <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.06] space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-400">CPU Usage:</span>
                    <span className="text-emerald-400 font-bold">{pod.cpuUsage} / {pod.cpuLimit}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full w-2/5" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-400">Memory Footprint:</span>
                    <span className="text-cyan-400 font-bold">{pod.memoryUsage} / {pod.memLimit}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full w-3/5" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-[10px] text-zinc-500">READINESS PROBE</div>
                  <div className="text-xs text-emerald-400 font-bold mt-1">HTTP /health 200 OK</div>
                </div>
                <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <div className="text-[10px] text-zinc-500">LIVENESS PROBE</div>
                  <div className="text-xs text-emerald-400 font-bold mt-1">TCP socket passed</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "events" && (
            <div className="p-4 rounded-2xl bg-black/80 border border-white/[0.06] space-y-2 text-zinc-300">
              {pod.events.map((ev, evIdx) => (
                <div key={evIdx} className="flex items-start gap-2 text-[11px] leading-relaxed">
                  <FaCheck className="h-3 w-3 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{ev}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Close */}
        <div className="px-6 py-3 border-t border-white/[0.08] bg-black/60 flex items-center justify-between">
          <div className="text-[10px] font-mono text-zinc-500">
            Source: Kubernetes API Server (k3s Cluster)
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-mono font-bold transition-colors cursor-pointer"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
}
