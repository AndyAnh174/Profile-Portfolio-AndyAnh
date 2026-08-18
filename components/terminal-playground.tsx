"use client";

import React, { useState, useRef, useEffect } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import { FaTerminal } from "react-icons/fa6";
import { TerminalLine } from "./terminal/types";
import { COMMAND_LIST } from "./terminal/terminal-commands-data";
import { TerminalPills } from "./terminal/terminal-pills";
import { TerminalWindow } from "./terminal/terminal-window";

export function TerminalPlayground() {
  const { t, locale } = useLanguage();
  const [input, setInput] = useState("");
  const [selectedSuggestionIndex, setSelectedSuggestionIndex] = useState(0);
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      type: "system",
      text: "⚡ AndyAnh174 Cloud & DevOps Control Plane Shell (v2.4.0)",
    },
    {
      type: "system",
      text: t.terminal.hint,
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);

  // Synchronize terminal greeting when language is switched
  useEffect(() => {
    setHistory((prev) => {
      if (prev.length <= 2) {
        return [
          {
            type: "system",
            text: "⚡ AndyAnh174 Cloud & DevOps Control Plane Shell (v2.4.0)",
          },
          {
            type: "system",
            text: t.terminal.hint,
          },
        ];
      }
      return prev;
    });
  }, [t.terminal.hint, locale]);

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
          text:
            locale === "vi"
              ? `DANH SÁCH LỆNH KHẢ DỤNG:
  kubectl get pods    - Kiểm tra trạng thái 12 Pods Kubernetes & k3s
  proxmox status      - Đo tải máy chủ Bare-Metal (Dual Xeon E5-2680v4 • 196GB RAM)
  cve                 - Tra cứu 2 lỗ hổng bảo mật công bố (CVE-2026-22706 & CVE-2026-47380)
  cochannhan          - Xem chi tiết Cổ Chân Nhân AI (Agentic Hybrid RAG, Neo4j, Qdrant)
  inphulong           - Xem nền tảng in ấn In Phú Long (Next.js 14 SSR, FastAPI)
  hcmute              - Xem kiến trúc cổng thông tin HCMUTE (Spring Boot, 14 microservices)
  banthuocsi          - Xem sàn thương mại B2B Dược phẩm (Elasticsearch 8.x, k3s)
  mcp                 - Xem máy chủ vibe-hnindex MCP Server 22 công cụ
  projects            - Liệt kê toàn bộ 10 dự án & tên miền thực tế
  skills              - Xem ma trận năng lực DevOps & Kiến trúc đám mây
  bio                 - Xem lý lịch cá nhân, học vấn HCMUTE & CLB RTIC
  contact             - Xem tọa độ email, số điện thoại và mạng xã hội
  clear               - Xóa sạch màn hình terminal`
              : `AVAILABLE CLI COMMANDS:
  kubectl get pods    - Query 12 active production Kubernetes & k3s pods
  proxmox status      - Query Bare-Metal server telemetry (Dual E5-2680v4 • 196GB RAM)
  cve                 - Inspect 2 published CVEs (CVE-2026-22706 & CVE-2026-47380)
  cochannhan          - Inspect Cổ Chân Nhân AI (Agentic Hybrid RAG, Neo4j, Qdrant)
  inphulong           - Inspect In Phu Long platform (Next.js 14 SSR, FastAPI)
  hcmute              - Inspect HCMUTE platform (Spring Boot 3.5, 14 microservices)
  banthuocsi          - Inspect Pharma B2B platform (Elasticsearch 8.x, k3s)
  mcp                 - Inspect vibe-hnindex MCP Server (22 tools, npm package)
  projects            - List all 10 production projects and live domains
  skills              - Display full DevOps, cloud & backend tech stack
  bio                 - View personal bio, HCMUTE education & RTIC leadership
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

      case "kubectl get pods":
        newHistory.push({
          type: "output",
          text: `NAME                                READY   STATUS    RESTARTS   AGE
hcmute-erp-gateway-7f98d6c8b-x2k4   1/1     Running   0          42d
hcmute-spring-api-green-589fc-9pq2  1/1     Running   0          18d
keycloak-sso-auth-8f7b2-jkl9        1/1     Running   0          94d
pharma-search-elasticsearch-8-x2    1/1     Running   0          120d
cochannhan-rag-fastapi-99c3         1/1     Running   0          35d
langsmith-llm-trace-runner-5rt9     1/1     Running   0          65d
crowdsec-security-agent-77a1        1/1     Running   0          120d
prometheus-k8s-exporter-99c3        1/1     Running   0          120d
postgres-ha-spatial-db-0            1/1     Running   0          140d
redis-cluster-cache-master-1        1/1     Running   0          140d
rabbitmq-broker-cluster-0           1/1     Running   0          85d
inphulong-web-nextjs-84fc           1/1     Running   0          60d`,
        });
        break;

      case "cve":
        newHistory.push({
          type: "output",
          text: `[OFFICIAL SECURITY CVE DISCLOSURES]:
1. CVE-2026-22706 (May 13, 2026)
   - Product: Strapi Open-source CMS
   - Flaw:    Session Expiration & Token Revocation
   - Credit:  Security Reporter (Hồ Việt Anh / AndyAnh174)

2. CVE-2026-47380 (May 19, 2026)
   - Product: NocoDB
   - Flaw:    User Enumeration via Sign-In Timing
   - Credit:  Security Reporter (Hồ Việt Anh / AndyAnh174)

Published on GitHub Security Advisory & CVE.org.`,
        });
        break;

      case "contact":
        newHistory.push({
          type: "output",
          text: `DIRECT DEVELOPER COORDINATES:
- Email:     ${PROFILE_DATA.personal.email}
- Tel:       ${PROFILE_DATA.personal.phone}
- LinkedIn:  ${PROFILE_DATA.personal.socials.linkedin}
- GitHub:    ${PROFILE_DATA.personal.socials.github}
- GitLab:    ${PROFILE_DATA.personal.socials.gitlab}`,
        });
        break;

      case "clear":
        newHistory.length = 0;
        newHistory.push({
          type: "system",
          text:
            locale === "vi"
              ? "⚡ Đã làm sạch bộ nhớ terminal. Gõ 'help' để xem danh sách lệnh."
              : "⚡ Terminal buffer cleared. Type 'help' for command list.",
        });
        break;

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
    if (
      e.key === "Tab" ||
      (e.key === "ArrowRight" && input.length === inputRef.current?.selectionStart)
    ) {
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
    if (
      e.key === "Enter" &&
      suggestions.length > 0 &&
      selectedSuggestionIndex >= 0
    ) {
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
        text:
          locale === "vi"
            ? "⚡ Đã làm sạch bộ nhớ terminal. Gõ 'help' để xem danh sách lệnh."
            : "⚡ Terminal buffer cleared. Type 'help' for command list.",
      },
    ]);
  };

  return (
    <section id="terminal" className="relative py-24 px-4 sm:px-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3">
          <FaTerminal className="h-3.5 w-3.5" />
          <span>{t.terminal.badge}</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight font-sans">
          {t.terminal.title}
        </h2>
        <p className="max-w-xl text-sm text-zinc-400 mt-2 font-light">
          {t.terminal.description}
        </p>

        {/* Quick Command Pills Bar */}
        <TerminalPills onExecute={executeCommand} />
      </div>

      {/* Terminal Shell Window */}
      <TerminalWindow
        history={history}
        input={input}
        ghostText={ghostText}
        suggestions={suggestions}
        selectedSuggestionIndex={selectedSuggestionIndex}
        onInputChange={setInput}
        onKeyDown={handleKeyDown}
        onSubmit={handleFormSubmit}
        onSelectSuggestion={executeCommand}
        onClear={handleClear}
        inputRef={inputRef}
      />
    </section>
  );
}
