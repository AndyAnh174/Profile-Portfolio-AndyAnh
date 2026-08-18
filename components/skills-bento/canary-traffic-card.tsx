"use client";

import React, { useState } from "react";
import { SiJenkins, SiGithubactions, SiGitlab, SiLiquibase } from "react-icons/si";
import { FaRotate } from "react-icons/fa6";
import { useLanguage } from "@/context/language-context";

export function CanaryTrafficCard() {
  const { t } = useLanguage();
  const [blueGreenSlot, setBlueGreenSlot] = useState<"GREEN" | "BLUE">("GREEN");
  const [canaryPercent, setCanaryPercent] = useState<number>(90);

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-emerald-500/40 transition-all duration-300 shadow-xl group">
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
              <h3 className="text-lg font-bold text-white">{t.bento.cicdTitle}</h3>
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
          {t.bento.cicdDesc}
        </p>

        {/* Interactive Canary Traffic Splitter Slider */}
        <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">{t.bento.canarySplit}:</span>
            <span className="text-emerald-400 font-bold">
              {canaryPercent}% Green / {100 - canaryPercent}% Blue
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={canaryPercent}
            onChange={(e) => setCanaryPercent(parseInt(e.target.value, 10))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
          />
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span className="text-emerald-400">Green: v3.5 (Prod)</span>
            <span className="text-cyan-400">Blue: v3.6 (Canary)</span>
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
  );
}
