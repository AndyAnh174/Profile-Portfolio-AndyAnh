"use client";

import React, { useState, useRef, useEffect } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import {
  FaTerminal,
  FaRotate,
  FaArrowRight,
  FaCode,
  FaAngleRight,
  FaCheck,
} from "react-icons/fa6";
import {
  SiKubernetes,
  SiProxmox,
} from "react-icons/si";

interface TerminalLine {
  type: "command" | "output" | "error" | "system";
  text: string;
}

interface CommandDefinition {
  command: string;
  aliases?: string[];
  description: string;
  badge: string;
}

const COMMAND_LIST: CommandDefinition[] = [
  {
    command: "kubectl get pods",
    aliases: ["kubectl", "kube", "k8s", "pods", "get pods"],
    description: "Query production Kubernetes & k3s pods",
    badge: "K8s",
  },
  {
    command: "proxmox status",
    aliases: ["proxmox", "pve", "baremetal", "cluster"],
    description: "Query bare-metal hypervisor cluster health (Dual Xeon E5-2680v4, 196GB RAM)",
    badge: "Bare-Metal",
  },
  {
    command: "cve",
    aliases: ["security", "vuln", "cves", "advisories"],
    description: "View discovered CVE-2026-22706 & CVE-2026-47380 disclosures",
    badge: "AppSec",
  },
  {
    command: "hcmute",
    aliases: ["erp", "university", "beta.hcmute.edu.vn"],
    description: "Inspect HCMUTE ERP Platform & 14 microservice architecture",
    badge: "Enterprise",
  },
  {
    command: "banthuocsi",
    aliases: ["pharma", "ecommerce", "banthuocsi.vn"],
    description: "Inspect Pharma B2B E-Commerce (Elasticsearch 8.x + k3s)",
    badge: "B2B",
  },
  {
    command: "inphulong",
    aliases: ["printing", "phulong", "inphulong.com"],
    description: "Inspect In Phu Long Online Printing Platform (Next.js 14 + FastAPI)",
    badge: "Fullstack",
  },
  {
    command: "mcp",
    aliases: ["vibe", "hnindex", "hnindex.cloud", "tools"],
    description: "Inspect vibe-hnindex 22-tool Model Context Protocol server",
    badge: "AI / MCP",
  },
  {
    command: "cochannhan",
    aliases: ["ccn", "cochan", "reverend", "insanity", "ccn.andyanh.id.vn"],
    description: "Inspect Cổ Chân Nhân AI Agentic Hybrid RAG (DeepSeek V4, Neo4j, Qdrant)",
    badge: "Agentic RAG",
  },
  {
    command: "projects",
    aliases: ["all-projects", "repos", "list"],
    description: "List all 8 production projects and live domains",
    badge: "Projects",
  },
  {
    command: "skills",
    aliases: ["stack", "tech", "technologies"],
    description: "Display full-stack DevOps & Engineering skill matrix",
    badge: "Skills",
  },
  {
    command: "bio",
    aliases: ["about", "andy", "whoami", "education"],
    description: "View personal background, education & RTIC leadership",
    badge: "Bio",
  },
  {
    command: "contact",
    aliases: ["email", "phone", "socials", "reach"],
    description: "Print phone, email & social coordinates",
    badge: "Contact",
  },
  {
    command: "help",
    aliases: ["?", "man", "commands"],
    description: "Display list of all available commands",
    badge: "Help",
  },
  {
    command: "clear",
    aliases: ["cls", "reset"],
    description: "Clear terminal buffer",
    badge: "Clean",
  },
];

export function TerminalPlayground() {
  const [input, setInput] = useState("");
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      type: "system",
      text: "⚡ AndyAnh174 Cloud & DevOps Control Plane v2.4 (x86_64-linux-gnu)",
    },
    {
      type: "system",
      text: "💡 Tip: Start typing (e.g. 'kube', 'cve', 'mcp') or click quick pills below to auto-complete.",
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const consoleBodyRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  // Filter commands matching input
  const query = input.trim().toLowerCase();
  const suggestions = query
    ? COMMAND_LIST.filter(
        (cmd) =>
          cmd.command.toLowerCase().includes(query) ||
          cmd.aliases?.some((alias) => alias.toLowerCase().startsWith(query))
      )
    : [];

  // Top Ghost Suggestion (for inline tab completion)
  const topMatch = suggestions.length > 0 ? suggestions[0].command : null;
  const ghostText =
    topMatch && topMatch.toLowerCase().startsWith(input.toLowerCase())
      ? topMatch.slice(input.length)
      : "";

  useEffect(() => {
    setSelectedSuggestionIndex(0);
  }, [input]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (consoleBodyRef.current) {
      consoleBodyRef.current.scrollTop = consoleBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmdString: string) => {
    const trimmed = cmdString.trim();
    if (!trimmed) return;

    const newHistory: TerminalLine[] = [
      ...history,
      { type: "command", text: `$ ${trimmed}` },
    ];

    const raw = trimmed.toLowerCase();

    // Map alias to canonical command if found
    const matchedDef = COMMAND_LIST.find(
      (c) => c.command.toLowerCase() === raw || c.aliases?.includes(raw)
    );
    const cmd = matchedDef ? matchedDef.command : raw;

    switch (cmd) {
      case "help":
        newHistory.push({
          type: "output",
          text: `Available Commands:
  kubectl get pods    - Query production Kubernetes & k3s pods
  proxmox status      - Query bare-metal hypervisor cluster health (Dual E5-2680v4, 196GB RAM)
  cve                 - View discovered security vulnerabilities (CVE-2026-22706, CVE-2026-47380)
  hcmute              - Inspect HCMUTE ERP Platform (beta.hcmute.edu.vn)
  banthuocsi          - Inspect Pharma B2B Platform (banthuocsi.vn)
  mcp                 - Inspect vibe-hnindex MCP server (hnindex.cloud)
  projects            - List all 8 production projects and live domains
  skills              - List technical stack (Proxmox, K8s, Spring Boot, MikroTik)
  bio                 - View personal background, education & RTIC leadership
  contact             - Print phone, email & social coordinates
  clear               - Reset terminal buffer`,
        });
        break;

      case "bio":
        newHistory.push({
          type: "output",
          text: `[PROFILE]   ${PROFILE_DATA.personal.name} (${PROFILE_DATA.personal.nickname})
[HANDLE]    @${PROFILE_DATA.personal.handle}
[TITLE]     ${PROFILE_DATA.personal.title}
[EDUCATION] ${PROFILE_DATA.personal.university}
            Bachelor of Engineering in Data Engineering (GPA: 3.01/4.0)
[LEADER]    Founder & Leader @ HCM UTE RTIC Club
[EMAIL]     ${PROFILE_DATA.personal.email} | Tel: ${PROFILE_DATA.personal.phone}`,
        });
        break;

      case "skills":
        newHistory.push({
          type: "output",
          text: `INFRAS & NET:  Docker, Kubernetes (K8s/k3s), Linux (Debian/Ubuntu), Proxmox VE, MikroTik (VLANs, PPPoE)
CI/CD:         Jenkins (Blue/Green Deployment), GitHub Actions (Self-hosted), GitLab CI
MONITORING:    Prometheus, Grafana, Loki, ELK Stack, LangSmith (LLMOps)
SECURITY:      CrowdSec IPS, ClamAV, Keycloak SSO/OAuth2, Rate Limiting, Restic
BACKEND & DB:  Java Spring Boot 3.5, FastAPI, PostgreSQL 17/PostGIS, Elasticsearch 8.x, Redis 7, RabbitMQ
AI & MCP:      Model Context Protocol (MCP Server), Ollama Local LLM, Qdrant Vector DB`,
        });
        break;

      case "projects":
        newHistory.push({
          type: "output",
          text: `PRODUCTION PROJECTS & LIVE DOMAINS:
  1. HCMUTE ERP Platform:       https://beta.hcmute.edu.vn (Spring Boot 3.5, 14 microservices, K8s)
  2. Pharma B2B E-Commerce:     https://banthuocsi.vn (k3s, Elasticsearch 8.x, VNPay, GHN)
  3. Cổ Chân Nhân AI (RAG):     https://ccn.andyanh.id.vn (DeepSeek V4, Neo4j, Qdrant, MCP)
  4. In Phu Long Printing:      https://inphulong.com (Next.js 14 SSR, FastAPI, PostgreSQL JSONB)
  5. vibe-hnindex MCP Server:   https://hnindex.cloud (MCP 22 tools, Qdrant, npm package)
  6. Dong Thap Cemetery GIS:    http://sohoanghiatranglietsi.dongthap.gov.vn (PostGIS, .gov.vn)
  7. HCMUTE RAG Chatbot:        https://chatbot.hcmute.edu.vn (LangSmith, Docker, GitLab CI)
  8. Bare-Metal Cloud Infras:   https://server.andyanh.id.vn (Proxmox VE, MikroTik RouterOS)
  9. Din Ky Binh Duong:         https://dinkybinhduong.vn (3 restaurant branches, PostgreSQL 15)
  10. Security Research:        CVE-2026-22706 (Strapi CMS) & CVE-2026-47380 (NocoDB)`,
        });
        break;

      case "hcmute":
        newHistory.push({
          type: "output",
          text: `[HCMUTE ERP & Website Platform] (beta.hcmute.edu.vn)
- Role: Infras & DevOps Engineer
- Stack: Java Spring Boot 3.5, PostgreSQL 17, Redis 7, RabbitMQ, Keycloak SSO
- Infras: 14 containerized Docker services, 3-tier isolated network (edge -> app -> data)
- CI/CD: Jenkins Blue/Green zero-downtime deployment, Nginx hot-swap, Liquibase migrations
- SRE: Prometheus + Grafana + Loki, ELK Stack, CrowdSec IPS, ClamAV, Restic backups
- AI: Self-hosted local LLM (Ollama) with LangSmith tracing`,
        });
        break;

      case "banthuocsi":
        newHistory.push({
          type: "output",
          text: `[Pharmaceutical B2B E-Commerce] (banthuocsi.vn)
- Role: Backend & DevOps Engineer
- Stack: Kubernetes (k3s), Jenkins CI/CD, Elasticsearch 8.x (custom VN analyzer), Redis, MinIO S3
- Security: Custom rate limiting, JWT token rotation with safe-fallback
- Fulfillment: Integrated VNPay, GHN, ViettelPost webhook synchronization`,
        });
        break;

      case "inphulong":
        newHistory.push({
          type: "output",
          text: `[In Phu Long - Online Printing Platform] (inphulong.com)
- Role: Full-Stack & DevOps Engineer
- Frontend: Next.js 14+ with Server-Side Rendering (SSR) for ultra-fast page loads & SEO
- Backend & API: FastAPI asynchronous high-performance API for order processing & business logic
- Database: PostgreSQL architecture with JSONB for dynamic article publishing & RESTful API integration`,
        });
        break;

      case "mcp":
        newHistory.push({
          type: "output",
          text: `[vibe-hnindex — Codebase Knowledge MCP Server] (hnindex.cloud)
- Role: Creator & DevOps Engineer
- Features: 22 MCP tools for AI coding assistants (Claude Code marketplace)
- Hybrid Search: SQLite FTS5 (BM25) + Qdrant vector DB (Ollama embeddings) via RRF
- Performance: Worker threads parallel indexing (3-4x speedup) across 40+ programming languages
- CI/CD: Matrix GitHub Actions build (Node 20/22/24) with auto-publish to npm`,
        });
        break;

      case "cochannhan":
        newHistory.push({
          type: "output",
          text: `[Cổ Chân Nhân AI — Agentic Hybrid RAG Assistant] (ccn.andyanh.id.vn)
- Role: Creator & AI/DevOps Engineer | Repo: https://github.com/AndyAnh174/chatbot-cochannhan
- Core: DeepSeek V4 Flash with Thinking Multi-Layer Reasoning Mode & Anti-Hallucination
- Vector DB: Qdrant (30,214 text chunks, Qwen3-8B 4096-dims embeddings) + Voyage AI Reranker (rerank-2.5)
- Knowledge Graph: Neo4j (6,800+ entities & relationships) with Text-to-Cypher AI query engine
- MCP Server: Remote SSE/HTTP Model Context Protocol server exposing 5 tools for Claude Code, Cursor, Antigravity
- Infras: RabbitMQ 4 async message broker, Redis semantic cache, MongoDB, Docker, and Nginx SSE stream proxy`,
        });
        break;

      case "proxmox status":
        newHistory.push({
          type: "output",
          text: `[PROXMOX VE HYPERVISOR CLUSTER STATUS] (server.andyanh.id.vn)
- Nodes:         pve-node-01 (Online), pve-node-02 (Online)
- CPU:           Dual Intel Xeon E5-2680 v4 (28 Cores / 56 Threads @ 2.40GHz)
- Memory:        196 GB ECC DDR4 (Usage: 36.4%)
- Storage:       ZFS Pool 4TB NVMe High-IOPS (Health: ONLINE)
- VMs / LXCs:    14 Running (Keycloak, K8s, Ollama GPU, PostgreSQL)
- Gateway:       MikroTik hEX (E50UG) RouterOS v7.14 (VLAN 10/20/30 Isolated)`,
        });
        break;

      case "cve":
        newHistory.push({
          type: "output",
          text: `[SECURITY RESEARCH & CVE DISCLOSURES]
✔ CVE-2026-22706 (May 13, 2026): Strapi Open-source CMS Session Expiration & Token Revocation
✔ CVE-2026-47380 (May 19, 2026): NocoDB User Enumeration via Sign-In Timing
Published on GitHub Advisory Database and CVE.org official vulnerability records.`,
        });
        break;

      case "kubectl get pods":
        newHistory.push({
          type: "output",
          text: `NAME                                  READY   STATUS    RESTARTS   AGE
hcmute-erp-gateway-7f98d6c8b-x2k4     1/1     Running   0          42d
hcmute-spring-api-green-589fc-9pq2    1/1     Running   0          18d
keycloak-sso-auth-8f7b2-jkl9          1/1     Running   0          94d
pharma-search-elasticsearch-8-x2      1/1     Running   0          120d
langsmith-llm-trace-runner-5rt9       1/1     Running   0          65d
crowdsec-security-agent-77a1          1/1     Running   0          120d
prometheus-k8s-exporter-99c3          1/1     Running   0          120d`,
        });
        break;

      case "contact":
        newHistory.push({
          type: "output",
          text: `Name:     ${PROFILE_DATA.personal.name} (${PROFILE_DATA.personal.nickname})
Email:    ${PROFILE_DATA.personal.email}
Phone:    ${PROFILE_DATA.personal.phone}
LinkedIn: ${PROFILE_DATA.personal.socials.linkedin}
GitHub:   ${PROFILE_DATA.personal.socials.github}
Club:     ${PROFILE_DATA.personal.socials.facebookClub}`,
        });
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        newHistory.push({
          type: "error",
          text: `command not found: '${trimmed}'. Type 'help' to see valid CLI commands.`,
        });
        break;
    }

    setHistory(newHistory);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Tab key or Right arrow for autocomplete
    if (e.key === "Tab" || (e.key === "ArrowRight" && input.length === inputRef.current?.selectionStart)) {
      if (topMatch) {
        e.preventDefault();
        setInput(topMatch);
        return;
      }
    }

    // Arrow down in suggestions
    if (e.key === "ArrowDown" && suggestions.length > 0) {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) => (prev + 1) % suggestions.length);
      return;
    }

    // Arrow up in suggestions
    if (e.key === "ArrowUp" && suggestions.length > 0) {
      e.preventDefault();
      setSelectedSuggestionIndex((prev) =>
        prev === 0 ? suggestions.length - 1 : prev - 1
      );
      return;
    }

    // Enter with active suggestion selected
    if (e.key === "Enter" && suggestions.length > 0 && selectedSuggestionIndex >= 0) {
      e.preventDefault();
      executeCommand(suggestions[selectedSuggestionIndex].command);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const handleClear = () => {
    setHistory([
      {
        type: "system",
        text: "⚡ Terminal buffer cleared. Type 'help' for command list.",
      },
    ]);
  };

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
    <section id="terminal" className="relative py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
          <FaTerminal className="h-3.5 w-3.5" />
          <span>INTERACTIVE CLI PLAYGROUND</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-sans">
          DevOps Terminal
        </h2>
        <p className="max-w-xl text-sm text-zinc-400 mt-2 font-light">
          Simulated UNIX control shell with <span className="text-emerald-400 font-mono">real-time command auto-suggestions</span> and 1-click execution.
        </p>

        {/* Quick Command Pills Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {popularPills.map((pill) => (
            <button
              key={pill.label}
              onClick={() => executeCommand(pill.label)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 text-zinc-300 hover:text-emerald-400 border border-white/10 hover:border-emerald-500/30 text-xs font-mono transition-all cursor-pointer shadow-sm hover:shadow-emerald-950/40"
            >
              <span>{pill.icon}</span>
              <span>{pill.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Shell Window */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="rounded-3xl border border-white/10 bg-black/95 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl font-mono text-xs cursor-text overflow-hidden relative"
      >
        {/* Titlebar */}
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 select-none">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            <span className="text-zinc-500 text-[11px] ml-2">
              andyanh@control-plane:~ (auto-suggest active)
            </span>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClear();
            }}
            className="flex items-center gap-1 text-[11px] text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
          >
            <FaRotate className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Console Body */}
        <div
          ref={consoleBodyRef}
          className="min-h-[260px] max-h-[380px] overflow-y-auto space-y-2 text-zinc-300 leading-relaxed font-mono"
        >
          {history.map((line, idx) => (
            <div
              key={idx}
              className={
                line.type === "command"
                  ? "text-emerald-400 font-bold"
                  : line.type === "system"
                    ? "text-cyan-400"
                    : line.type === "error"
                      ? "text-red-400"
                      : "text-zinc-300 whitespace-pre-wrap pl-2"
              }
            >
              {line.text}
            </div>
          ))}
        </div>

        {/* Real-time Dynamic Autocomplete Dropdown Popup */}
        {suggestions.length > 0 && (
          <div className="mt-3 p-2 rounded-2xl bg-slate-950/95 border border-emerald-500/30 shadow-2xl backdrop-blur-xl space-y-1 z-20">
            <div className="flex items-center justify-between px-2 py-1 text-[10px] font-mono text-zinc-500 border-b border-white/5">
              <span>COMMAND SUGGESTIONS [Press TAB to complete or Enter to run]</span>
              <span className="text-emerald-400 font-semibold">{suggestions.length} match(es)</span>
            </div>
            <div className="max-h-40 overflow-y-auto space-y-1">
              {suggestions.map((item, sIdx) => {
                const isSelected = selectedSuggestionIndex === sIdx;
                return (
                  <div
                    key={item.command}
                    onClick={(e) => {
                      e.stopPropagation();
                      executeCommand(item.command);
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                        : "hover:bg-white/5 text-zinc-300 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <FaAngleRight className={`h-2.5 w-2.5 ${isSelected ? "text-emerald-400" : "text-zinc-600"}`} />
                      <span className="font-bold text-white">{item.command}</span>
                      <span className="text-[11px] text-zinc-400 hidden sm:inline">— {item.description}</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-cyan-400 font-bold">
                      {item.badge}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Input Prompt with Ghost Text */}
        <form
          onSubmit={handleFormSubmit}
          className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 relative"
        >
          <span className="text-emerald-400 font-bold">$</span>

          <div className="flex-1 relative flex items-center">
            {/* Real Input */}
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type 'help' or command (e.g. 'kube', 'cve', 'mcp')..."
              className="w-full bg-transparent text-white focus:outline-none font-mono text-xs placeholder:text-zinc-600 relative z-10"
              autoComplete="off"
              spellCheck={false}
            />

            {/* Ghost text for Tab completion */}
            {ghostText && (
              <div className="absolute left-0 top-0 pointer-events-none font-mono text-xs flex items-center z-0">
                <span className="opacity-0">{input}</span>
                <span className="text-zinc-500 opacity-60">{ghostText}</span>
                <span className="text-[9px] font-mono ml-2 px-1.5 py-0.2 rounded bg-white/10 text-zinc-400 border border-white/10">
                  TAB
                </span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="text-zinc-500 hover:text-emerald-400 transition-colors p-1 cursor-pointer"
            title="Execute Command (Enter)"
          >
            <FaArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </section>
  );
}
