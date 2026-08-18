"use client";

import React from "react";
import { SiSpringboot, SiElasticsearch, SiPostgresql, SiRedis, SiRabbitmq } from "react-icons/si";
import { useLanguage } from "@/context/language-context";

export function DistributedBackendCard() {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-violet-500/40 transition-all duration-300 shadow-xl group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#6DB33F]/10 border border-[#6DB33F]/30 text-[#6DB33F]">
              <SiSpringboot className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-violet-400 font-semibold uppercase tracking-wider">
                Distributed Core & MCP
              </div>
              <h3 className="text-lg font-bold text-white">{t.bento.backendTitle}</h3>
            </div>
          </div>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed mb-4">
          {t.bento.backendDesc}
        </p>

        {/* Architecture Highlights Pill Box */}
        <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">JVM GC Algorithm:</span>
            <span className="text-[#6DB33F] font-bold">ZGC (Sub-ms Pauses)</span>
          </div>
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">Search Engine:</span>
            <span className="text-[#00BFB3] font-bold">Elasticsearch 8.x VN</span>
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>Redis 7 Cache + RabbitMQ</span>
            <span>MCP Protocol 22 Tools</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#6DB33F]/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#6DB33F]/10 text-[#6DB33F]">
              <SiSpringboot className="h-4 w-4" />
            </div>
            <span className="text-white font-medium">Spring Boot 3.5 (JVM ZGC)</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-bold">JAVA</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#00BFB3]/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#00BFB3]/10 text-[#00BFB3]">
              <SiElasticsearch className="h-4 w-4" />
            </div>
            <span className="text-white font-medium">Elasticsearch 8.x (VN Analyzer)</span>
          </div>
          <span className="text-[10px] text-cyan-400 font-bold">SEARCH</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#4169E1]/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#4169E1]/10 text-[#4169E1] flex items-center gap-1">
              <SiPostgresql className="h-3.5 w-3.5" />
              <SiRedis className="h-3.5 w-3.5 text-[#DC382D]" />
              <SiRabbitmq className="h-3.5 w-3.5 text-[#FF6600]" />
            </div>
            <span className="text-white font-medium">PostgreSQL 17, Redis 7 & RabbitMQ</span>
          </div>
          <span className="text-[10px] text-blue-400 font-bold">DB / MQ</span>
        </div>
      </div>
    </div>
  );
}
