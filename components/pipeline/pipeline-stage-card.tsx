"use client";

import React from "react";
import { FaCheck, FaRotate } from "react-icons/fa6";
import { PipelineStage } from "./types";

interface PipelineStageCardProps {
  stage: PipelineStage;
  index: number;
  isActive: boolean;
  isRunning: boolean;
  onSelect: () => void;
}

export function PipelineStageCard({
  stage,
  index,
  isActive,
  isRunning,
  onSelect,
}: PipelineStageCardProps) {
  const Icon = stage.icon;

  return (
    <div
      onClick={onSelect}
      className={`group relative rounded-3xl border p-5 sm:p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between backdrop-blur-xl ${
        isActive
          ? "bg-slate-900/90 border-emerald-500 shadow-xl shadow-emerald-950/40 scale-[1.02]"
          : "bg-black/50 border-white/[0.08] hover:border-white/20 hover:bg-slate-950/60"
      }`}
    >
      {/* Top Header Row */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div
            className={`p-3 rounded-2xl border transition-all ${
              isActive
                ? "bg-emerald-500/20 border-emerald-500/50"
                : "bg-white/5 border-white/10 group-hover:border-white/20"
            }`}
          >
            <Icon className="h-5 w-5" style={{ color: stage.iconColor }} />
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-mono">
            {isActive && isRunning ? (
              <span className="flex items-center gap-1 text-cyan-400 font-bold px-2 py-0.5 rounded-full bg-cyan-950/50 border border-cyan-500/30">
                <FaRotate className="h-2.5 w-2.5 animate-spin" />
                RUNNING
              </span>
            ) : (
              <span className="flex items-center gap-1 text-emerald-400 font-bold px-2 py-0.5 rounded-full bg-emerald-950/50 border border-emerald-500/30">
                <FaCheck className="h-2.5 w-2.5" />
                {stage.duration}
              </span>
            )}
          </div>
        </div>

        <h3 className="text-base font-bold text-white mb-0.5 font-sans">
          {stage.name}
        </h3>
        <p className="text-xs font-mono text-zinc-400 mb-4">
          {stage.subtitle}
        </p>

        {/* Sub-steps Checklist */}
        <div className="space-y-2 mb-4 pt-3 border-t border-white/[0.06]">
          {stage.substeps.map((step, sIdx) => (
            <div
              key={sIdx}
              className="flex items-start gap-2 text-xs font-mono text-zinc-300"
            >
              <FaCheck className="h-3 w-3 text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-tight">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tool Badge Bottom */}
      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span>Tool: {stage.tool}</span>
        <span className={`text-xs ${isActive ? "text-emerald-400" : "text-zinc-600"}`}>
          ➔
        </span>
      </div>
    </div>
  );
}
