"use client";

import React, { useRef, useEffect } from "react";
import { FaTerminal, FaRotate, FaArrowRight } from "react-icons/fa6";
import { TerminalLine, CommandDefinition } from "./types";
import { TerminalSuggestions } from "./terminal-suggestions";

interface TerminalWindowProps {
  history: TerminalLine[];
  input: string;
  ghostText: string;
  suggestions: CommandDefinition[];
  selectedSuggestionIndex: number;
  onInputChange: (val: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  onSelectSuggestion: (cmd: string) => void;
  onClear: () => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export function TerminalWindow({
  history,
  input,
  ghostText,
  suggestions,
  selectedSuggestionIndex,
  onInputChange,
  onKeyDown,
  onSubmit,
  onSelectSuggestion,
  onClear,
  inputRef,
}: TerminalWindowProps) {
  const consoleBodyRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (consoleBodyRef.current) {
      consoleBodyRef.current.scrollTop = consoleBodyRef.current.scrollHeight;
    }
  }, [history]);

  return (
    <div
      className="relative rounded-3xl border border-white/10 bg-slate-950/95 shadow-2xl overflow-hidden font-mono text-xs backdrop-blur-2xl"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Title Bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08] bg-black/40">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
          <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="ml-2 text-zinc-400 font-mono text-xs hidden sm:inline-block">
            andyanh@control-plane:~ (auto-suggest active)
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onClear();
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors text-[11px] font-mono cursor-pointer"
        >
          <FaRotate className="h-2.5 w-2.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Terminal History Display */}
      <div
        ref={consoleBodyRef}
        className="p-5 sm:p-6 overflow-y-auto max-h-[380px] space-y-3 font-mono"
      >
        {history.map((line, idx) => (
          <div key={idx} className="leading-relaxed">
            {line.type === "command" && (
              <div className="text-emerald-400 font-bold flex items-center gap-2">
                <span>{line.text}</span>
              </div>
            )}
            {line.type === "output" && (
              <pre className="text-zinc-300 font-mono whitespace-pre-wrap pl-3 border-l border-emerald-500/30 text-xs">
                {line.text}
              </pre>
            )}
            {line.type === "system" && (
              <div className="text-cyan-400 font-mono text-xs">
                {line.text}
              </div>
            )}
            {line.type === "error" && (
              <div className="text-red-400 font-mono pl-3 border-l border-red-500/40 text-xs">
                {line.text}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Floating Autocomplete Suggestions Box */}
      <TerminalSuggestions
        suggestions={suggestions}
        selectedIndex={selectedSuggestionIndex}
        onSelect={onSelectSuggestion}
      />

      {/* Real-Time Interactive Command Line Input with Ghost Text */}
      <form
        onSubmit={onSubmit}
        className="relative flex items-center gap-2 px-5 py-3.5 border-t border-white/[0.08] bg-black/60"
      >
        <span className="text-emerald-400 font-bold">$</span>

        {/* Ghost Text Overlay Container */}
        <div className="relative flex-1">
          {/* Ghost text displayed behind user input */}
          <div className="absolute inset-0 text-zinc-600 pointer-events-none flex items-center font-mono text-xs select-none">
            <span className="opacity-0">{input}</span>
            <span>{ghostText}</span>
          </div>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type 'help' or command (e.g. 'kube', 'cve', 'mcp')..."
            className="relative z-10 w-full bg-transparent text-white placeholder:text-zinc-600 focus:outline-none font-mono text-xs caret-emerald-400"
            autoComplete="off"
            spellCheck="false"
          />
        </div>

        <button
          type="submit"
          className="p-1.5 rounded-lg text-zinc-400 hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <FaArrowRight className="h-3 w-3" />
        </button>
      </form>
    </div>
  );
}
