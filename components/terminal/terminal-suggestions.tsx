"use client";

import React from "react";
import { CommandDefinition } from "./types";

interface TerminalSuggestionsProps {
  suggestions: CommandDefinition[];
  selectedIndex: number;
  onSelect: (cmd: string) => void;
}

export function TerminalSuggestions({
  suggestions,
  selectedIndex,
  onSelect,
}: TerminalSuggestionsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="absolute left-4 right-4 bottom-14 max-h-56 overflow-y-auto rounded-2xl bg-black/95 border border-emerald-500/30 p-2 shadow-2xl backdrop-blur-xl z-20 font-mono text-xs divide-y divide-white/[0.05]">
      <div className="text-[10px] text-zinc-500 px-3 py-1 font-bold tracking-wider">
        COMMAND SUGGESTIONS (Press Tab / ➔ to autocomplete, ↑/↓ to navigate)
      </div>
      {suggestions.map((s, sIdx) => (
        <div
          key={s.command}
          onClick={() => onSelect(s.command)}
          className={`flex items-center justify-between px-3 py-2 rounded-xl cursor-pointer transition-colors ${
            selectedIndex === sIdx
              ? "bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/40"
              : "text-zinc-300 hover:bg-white/5 border border-transparent"
          }`}
        >
          <div className="flex items-center gap-2 truncate">
            <span className="text-emerald-400">$</span>
            <span className="text-white font-bold">{s.command}</span>
            <span className="text-zinc-400 text-[11px] truncate hidden sm:inline">
              — {s.description}
            </span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-zinc-300 font-bold shrink-0 ml-2">
            {s.badge}
          </span>
        </div>
      ))}
    </div>
  );
}
