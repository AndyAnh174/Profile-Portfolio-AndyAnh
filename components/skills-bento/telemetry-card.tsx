"use client";

import React from "react";
import { SiPrometheus, SiGrafana } from "react-icons/si";
import { FaBell, FaRobot } from "react-icons/fa6";
import { useLanguage } from "@/context/language-context";

export function TelemetryCard() {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 shadow-xl group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#E6522C]/10 border border-[#E6522C]/30 text-[#E6522C]">
              <SiPrometheus className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider">
                SRE Telemetry & LLMOps
              </div>
              <h3 className="text-lg font-bold text-white">{t.bento.telemetryTitle}</h3>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
            P99: 11.8ms
          </span>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed mb-4">
          {t.bento.telemetryDesc}
        </p>

        {/* Telemetry Waveform */}
        <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">Cluster Response Time:</span>
            <span className="text-amber-400 font-bold">11.8 ms avg</span>
          </div>
          <div className="h-8 flex items-end gap-1 px-1">
            {[40, 65, 30, 80, 45, 90, 35, 70, 50, 85, 40, 60, 95, 30, 75, 45].map((h, hIdx) => (
              <div
                key={hIdx}
                className="flex-1 bg-linear-to-t from-amber-500/20 to-amber-400 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#E6522C]/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#E6522C]/10 text-[#E6522C] flex items-center gap-1">
              <SiPrometheus className="h-3.5 w-3.5" />
              <SiGrafana className="h-3.5 w-3.5 text-[#F46800]" />
            </div>
            <span className="text-white font-medium">Prometheus & Grafana Telemetry</span>
          </div>
          <span className="text-[10px] text-amber-400 font-bold">METRICS</span>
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
  );
}
