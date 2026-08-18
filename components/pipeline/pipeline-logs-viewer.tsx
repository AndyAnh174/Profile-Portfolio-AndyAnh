"use client";

import React from "react";
import { FaTerminal } from "react-icons/fa6";
import { PipelineStage } from "./types";

interface PipelineLogsViewerProps {
  stage: PipelineStage;
}

export function PipelineLogsViewer({ stage }: PipelineLogsViewerProps) {
  return (
    <div className="space-y-2 font-mono text-xs">
      <div className="text-zinc-500 pb-2 border-b border-white/[0.04]">
        # Stage [{stage.name}] Log Stream — Target: {stage.tool}
      </div>
      {stage.logs.map((log, idx) => (
        <div key={idx} className="text-zinc-300 leading-relaxed font-mono">
          <span className="text-emerald-400 font-bold mr-2">›</span>
          <span>{log}</span>
        </div>
      ))}
      <div className="text-emerald-400 font-bold pt-2 animate-pulse">
        [PROCESS_STATUS: EXIT CODE 0 — STAGE COMPLETED]
      </div>
    </div>
  );
}
