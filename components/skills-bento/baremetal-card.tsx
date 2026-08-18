"use client";

import React from "react";
import { SiProxmox, SiDebian, SiUbuntu } from "react-icons/si";
import { TbRouter } from "react-icons/tb";
import { useLanguage } from "@/context/language-context";

export function BaremetalCard() {
  const { t } = useLanguage();

  return (
    <div className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-orange-500/40 transition-all duration-300 shadow-xl group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#E57000]/10 border border-[#E57000]/30 text-[#E57000]">
              <SiProxmox className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#E57000] font-semibold uppercase tracking-wider">
                Hypervisors & Edge
              </div>
              <h3 className="text-lg font-bold text-white">{t.bento.proxmoxTitle}</h3>
            </div>
          </div>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed mb-4">
          {t.bento.proxmoxDesc}
        </p>

        {/* Gauge Box */}
        <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.06] mb-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">Proxmox Bare-Metal:</span>
            <span className="text-[#E57000] font-bold">Dual E5-2680 v4</span>
          </div>
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-zinc-400">ECC DDR4 Memory:</span>
            <span className="text-emerald-400 font-bold">196 GB RAM</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full bg-linear-to-r from-[#E57000] to-emerald-400 rounded-full w-4/5" />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
            <span>28 Cores / 56 Threads</span>
            <span>VLAN 10/20/30 Isolated</span>
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t border-white/[0.06] text-xs font-mono">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-[#E57000]/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#E57000]/10 text-[#E57000]">
              <SiProxmox className="h-4 w-4" />
            </div>
            <span className="text-white font-medium">Proxmox VE (HA VMs / LXCs)</span>
          </div>
          <span className="text-[10px] text-[#E57000] font-bold">HYPERVISOR</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-orange-500/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400">
              <TbRouter className="h-4 w-4" />
            </div>
            <span className="text-white font-medium">MikroTik RouterOS (VLANs)</span>
          </div>
          <span className="text-[10px] text-orange-400 font-bold">GATEWAY</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:border-emerald-500/30 transition-all">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#E95420]/10 text-[#E95420] flex items-center gap-1">
              <SiDebian className="h-3.5 w-3.5 text-[#A81D33]" />
              <SiUbuntu className="h-3.5 w-3.5 text-[#E95420]" />
            </div>
            <span className="text-white font-medium">Linux (Debian / Ubuntu Server)</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-bold">OS</span>
        </div>
      </div>
    </div>
  );
}
