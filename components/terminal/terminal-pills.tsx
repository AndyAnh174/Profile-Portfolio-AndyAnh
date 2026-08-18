"use client";

import React from "react";

interface TerminalPillsProps {
  onExecute: (cmd: string) => void;
}

export function TerminalPills({ onExecute }: TerminalPillsProps) {
  const popularPills = [
    { label: "kubectl get pods", icon: "⚡" },
    { label: "cve", icon: "🛡️" },
    { label: "cochannhan", icon: "🔮" },
    { label: "mcp", icon: "🤖" },
    { label: "proxmox status", icon: "🖥️" },
    { label: "hcmute", icon: "🏫" },
    { label: "banthuocsi", icon: "💊" },
    { label: "projects", icon: "📁" },
    { label: "contact", icon: "📞" },
    { label: "help", icon: "❓" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
      {popularPills.map((pill) => (
        <button
          key={pill.label}
          onClick={() => onExecute(pill.label)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 text-zinc-300 hover:text-emerald-400 border border-white/10 hover:border-emerald-500/30 text-xs font-mono transition-all cursor-pointer shadow-sm hover:shadow-emerald-950/40"
        >
          <span>{pill.icon}</span>
          <span>{pill.label}</span>
        </button>
      ))}
    </div>
  );
}
