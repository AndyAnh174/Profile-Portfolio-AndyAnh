"use client";

import React, { useState } from "react";
import { FaCodeBranch, FaPlay, FaRotate, FaCopy, FaCheck, FaTerminal } from "react-icons/fa6";
import { useLanguage } from "@/context/language-context";
import { PIPELINE_STAGES } from "./pipeline/pipeline-stages-data";
import { PipelineStageCard } from "./pipeline/pipeline-stage-card";
import { PipelineLogsViewer } from "./pipeline/pipeline-logs-viewer";
import { PipelineManifestViewer } from "./pipeline/pipeline-manifest-viewer";
import { PipelineMetricsViewer } from "./pipeline/pipeline-metrics-viewer";
import { RisingLines } from "@/components/ui/rising-lines";

export function PipelineSection() {
  const { t } = useLanguage();
  const [activeStage, setActiveStage] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"logs" | "manifest" | "metrics">("logs");

  const handleTriggerRun = () => {
    setIsRunning(true);
    setActiveStage(0);

    const interval = setInterval(() => {
      setActiveStage((prev) => {
        if (prev >= PIPELINE_STAGES.length - 1) {
          clearInterval(interval);
          setIsRunning(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
  };

  const handleCopyLogs = () => {
    const currentLogs = PIPELINE_STAGES[activeStage].logs.join("\n");
    navigator.clipboard.writeText(currentLogs);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="pipeline" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background Ascending Laser Particle Flow */}
      <RisingLines
        color="#10B981"
        haloColor="#06B6D4"
        horizonColor="#064E3B"
        riseSpeed={0.12}
        brightness={0.7}
        className="opacity-45"
      />
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaCodeBranch className="h-3.5 w-3.5" />
          <span>{t.pipeline.badge}</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          {t.pipeline.title}
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          {t.pipeline.description}
        </p>

        {/* Trigger Interactive Execution Button */}
        <div className="mt-8 flex items-center gap-4">
          <button
            onClick={handleTriggerRun}
            disabled={isRunning}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-xs font-mono font-bold transition-all cursor-pointer shadow-lg ${
              isRunning
                ? "bg-emerald-600/50 text-white cursor-wait"
                : "bg-emerald-500 hover:bg-emerald-400 text-black shadow-emerald-500/20"
            }`}
          >
            {isRunning ? (
              <>
                <FaRotate className="h-3.5 w-3.5 animate-spin" />
                <span>EXECUTING GITOPS DAG...</span>
              </>
            ) : (
              <>
                <FaPlay className="h-3 w-3" />
                <span>TRIGGER SIMULATED GITOPS RUN</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 5 Pipeline Stages DAG Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {PIPELINE_STAGES.map((stage, idx) => (
          <PipelineStageCard
            key={stage.id}
            stage={stage}
            index={idx}
            isActive={activeStage === idx}
            isRunning={isRunning && activeStage === idx}
            onSelect={() => setActiveStage(idx)}
          />
        ))}
      </div>

      {/* Interactive Logs / Manifest / Telemetry Viewer Box */}
      <div className="rounded-3xl border border-white/10 bg-slate-950/90 backdrop-blur-2xl overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-white/[0.08] bg-black/40">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="ml-2 text-xs font-mono text-zinc-400 flex items-center gap-1.5">
              <FaTerminal className="h-3 w-3 text-emerald-400" />
              <span>pipeline-runner:~/output</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-mono">
              <button
                onClick={() => setActiveTab("logs")}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === "logs"
                    ? "bg-white/10 text-emerald-400 font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Logs
              </button>
              <button
                onClick={() => setActiveTab("manifest")}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === "manifest"
                    ? "bg-white/10 text-emerald-400 font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Manifest (YAML)
              </button>
              <button
                onClick={() => setActiveTab("metrics")}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  activeTab === "metrics"
                    ? "bg-white/10 text-emerald-400 font-bold"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Metrics
              </button>
            </div>

            {activeTab === "logs" && (
              <button
                onClick={handleCopyLogs}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
                title="Copy Logs"
              >
                {copied ? (
                  <FaCheck className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <FaCopy className="h-3.5 w-3.5" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Tab Content Display Area */}
        <div className="p-6 overflow-x-auto min-h-[160px] max-h-[300px]">
          {activeTab === "logs" && (
            <PipelineLogsViewer stage={PIPELINE_STAGES[activeStage]} />
          )}
          {activeTab === "manifest" && <PipelineManifestViewer />}
          {activeTab === "metrics" && <PipelineMetricsViewer />}
        </div>
      </div>
    </section>
  );
}
