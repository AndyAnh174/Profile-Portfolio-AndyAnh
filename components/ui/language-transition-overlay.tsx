"use client";

import React, { useEffect, useState } from "react";
import { Locale } from "@/lib/profile-data";
import { FaGlobe, FaTerminal } from "react-icons/fa6";
import { TbBinaryTree, TbCpu } from "react-icons/tb";

interface LanguageTransitionOverlayProps {
  isSwitching: boolean;
  targetLocale: Locale | null;
}

export function LanguageTransitionOverlay({
  isSwitching,
  targetLocale,
}: LanguageTransitionOverlayProps) {
  const [gridCells, setGridCells] = useState<number[]>([]);
  const [stepText, setStepText] = useState<string>("INITIALIZING_HANDSHAKE");

  useEffect(() => {
    // 6x6 grid cells
    setGridCells(Array.from({ length: 36 }, (_, i) => i));
  }, []);

  useEffect(() => {
    if (isSwitching) {
      setStepText("INITIALIZING_HANDSHAKE");
      const t1 = setTimeout(() => {
        setStepText("RE-ROUTING_TELEMETRY_PIPELINE");
      }, 300);
      const t2 = setTimeout(() => {
        setStepText("LOCALE_HOTSWAP_COMPLETE");
      }, 650);

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [isSwitching]);

  // Futuristic Web Audio synth chord
  useEffect(() => {
    if (isSwitching && typeof window !== "undefined") {
      try {
        const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
        if (AudioContext) {
          const ctx = new AudioContext();
          
          // First tone
          const osc1 = ctx.createOscillator();
          const gain1 = ctx.createGain();
          osc1.type = "sine";
          osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
          osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5
          gain1.gain.setValueAtTime(0.04, ctx.currentTime);
          gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
          osc1.connect(gain1);
          gain1.connect(ctx.destination);
          osc1.start();
          osc1.stop(ctx.currentTime + 0.18);

          // Second confirmation tone
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(1174.66, ctx.currentTime + 0.35); // D6
          gain2.gain.setValueAtTime(0.03, ctx.currentTime + 0.35);
          gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.55);
          osc2.connect(gain2);
          gain2.connect(ctx.destination);
          osc2.start(ctx.currentTime + 0.35);
          osc2.stop(ctx.currentTime + 0.55);
        }
      } catch {
        // Ignore audio failures if browser policy restricts
      }
    }
  }, [isSwitching]);

  if (!isSwitching) return null;

  const isVi = targetLocale === "vi";

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center overflow-hidden animate-in fade-in duration-200">
      {/* 1. Flash Glitch Radial Ambient Layer */}
      <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md transition-all duration-300" />

      {/* 2. Full-Screen Matrix Squares Tile Wave (36 interactive cyber tiles) */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-2 p-3 opacity-75">
        {gridCells.map((i) => {
          const delay = (i % 6) * 40 + Math.floor(i / 6) * 35;
          return (
            <div
              key={i}
              className="rounded-xl bg-black/80 border border-emerald-500/40 backdrop-blur-xs transform transition-all duration-500 animate-pulse flex items-center justify-center"
              style={{
                animationDelay: `${delay}ms`,
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)",
              }}
            >
              <span className="text-[8px] font-mono text-emerald-500/30 select-none">
                0x{i.toString(16).padStart(2, "0").toUpperCase()}
              </span>
            </div>
          );
        })}
      </div>

      {/* 3. Cyber Scanline Sweep Laser */}
      <div className="absolute inset-x-0 h-1.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_25px_#22d3ee] animate-[scanline_0.95s_ease-in-out_infinite]" />

      {/* 4. Central HUD Handshake Dialog */}
      <div className="relative z-10 p-6 sm:p-8 rounded-3xl bg-slate-950/95 border-2 border-emerald-500/70 shadow-[0_0_80px_rgba(16,185,129,0.4)] backdrop-blur-2xl flex flex-col items-center text-center max-w-sm sm:max-w-md mx-4 transform animate-in zoom-in-95 duration-300">
        {/* Animated Icon with Spinning Reticle */}
        <div className="relative mb-4">
          <div
            className="absolute -inset-2.5 rounded-full border-2 border-dashed border-emerald-400/70 animate-spin"
            style={{ animationDuration: "2.5s" }}
          />
          <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/60 text-emerald-400 shadow-inner">
            <FaGlobe className="h-9 w-9 text-cyan-400 animate-pulse" />
          </div>
        </div>

        {/* System Terminal Header */}
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-bold mb-1.5 tracking-wider">
          <FaTerminal className="h-3 w-3" />
          <span>CONTROL_PLANE://LOCALE_HOTSWAP</span>
        </div>

        {/* Dynamic Language Title */}
        <div className="text-2xl sm:text-3xl font-bold font-mono text-white mb-2 tracking-tight">
          {isVi ? "🇻🇳 TIẾNG VIỆT (VI)" : "🇬🇧 ENGLISH (US-EN)"}
        </div>

        {/* Subtitle Telemetry Status */}
        <div className="text-xs font-mono text-zinc-400 mb-4 flex items-center gap-1.5">
          <TbBinaryTree className="h-4 w-4 text-cyan-400" />
          <span>
            {isVi
              ? "Đang cấu hình từ điển & luồng dữ liệu..."
              : "Reconfiguring dictionary & telemetry streams..."}
          </span>
        </div>

        {/* Dynamic Step Badge */}
        <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-[10px] font-mono text-emerald-300 font-bold">
          <TbCpu className="h-3 w-3 text-cyan-400 animate-spin" />
          <span>STATUS: {stepText}</span>
        </div>

        {/* Futuristic Loading Bar */}
        <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-white/15 p-0.5 shadow-inner">
          <div className="h-full bg-linear-to-r from-emerald-500 via-cyan-400 to-emerald-400 rounded-full w-full animate-[progress_0.9s_ease-out_forwards]" />
        </div>

        {/* Corner Cyber HUD Accents */}
        <div className="absolute top-2.5 left-3 text-[9px] font-mono text-emerald-500/70">
          [LOCALE_TX: 0x9F42]
        </div>
        <div className="absolute top-2.5 right-3 text-[9px] font-mono text-cyan-500/70">
          [SRE_SYNC: OK]
        </div>
        <div className="absolute bottom-2.5 left-3 text-[9px] font-mono text-zinc-500">
          LATENCY: 0.12ms
        </div>
        <div className="absolute bottom-2.5 right-3 text-[9px] font-mono text-emerald-400 font-bold">
          ACTIVE 100%
        </div>
      </div>
    </div>
  );
}
