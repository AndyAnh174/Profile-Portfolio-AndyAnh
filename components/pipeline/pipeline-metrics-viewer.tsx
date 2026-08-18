"use client";

import React from "react";
import { TbGauge, TbActivity, TbShieldCheck } from "react-icons/tb";

export function PipelineMetricsViewer() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
      <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.08]">
        <div className="flex items-center gap-2 text-zinc-400 mb-1">
          <TbGauge className="h-4 w-4 text-emerald-400" />
          <span>Pipeline Runtime</span>
        </div>
        <div className="text-xl font-bold text-emerald-400">11.8s</div>
        <div className="text-[10px] text-zinc-500 mt-1">Parallelized Buildx + Cache</div>
      </div>

      <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.08]">
        <div className="flex items-center gap-2 text-zinc-400 mb-1">
          <TbShieldCheck className="h-4 w-4 text-cyan-400" />
          <span>Security Score</span>
        </div>
        <div className="text-xl font-bold text-cyan-400">A+ (0 Critical)</div>
        <div className="text-[10px] text-zinc-500 mt-1">Trivy + CrowdSec Verified</div>
      </div>

      <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.08]">
        <div className="flex items-center gap-2 text-zinc-400 mb-1">
          <TbActivity className="h-4 w-4 text-amber-400" />
          <span>Deployment Downtime</span>
        </div>
        <div className="text-xl font-bold text-amber-400">0.00 ms</div>
        <div className="text-[10px] text-zinc-500 mt-1">Nginx Hot-Swap Blue/Green</div>
      </div>
    </div>
  );
}
