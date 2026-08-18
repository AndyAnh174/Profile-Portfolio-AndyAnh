"use client";

import React, { useState } from "react";
import {
  SiKubernetes,
  SiDocker,
  SiProxmox,
  SiNginx,
  SiSpringboot,
  SiPostgresql,
  SiRedis,
  SiElasticsearch,
  SiPrometheus,
  SiGrafana,
  SiKeycloak,
} from "react-icons/si";
import {
  FaServer,
  FaShieldHalved,
  FaNetworkWired,
  FaMicrochip,
  FaRobot,
  FaArrowRight,
  FaCheck,
  FaCircleInfo,
} from "react-icons/fa6";
import {
  TbRouter,
  TbShieldLock,
  TbGauge,
  TbActivity,
} from "react-icons/tb";

interface ArchitectureNode {
  id: string;
  tier: "Edge & Gateway" | "Orchestration" | "Enterprise Core" | "Observability & Security";
  name: string;
  icon: React.ElementType;
  iconColor: string;
  role: string;
  status: string;
  specs: string[];
}

export function InfrastructureVisualizer() {
  const [selectedNode, setSelectedNode] = useState<string>("k8s");

  const nodes: Record<string, ArchitectureNode> = {
    mikrotik: {
      id: "mikrotik",
      tier: "Edge & Gateway",
      name: "MikroTik RouterOS",
      icon: TbRouter,
      iconColor: "#F59E0B",
      role: "Hardware Edge Router & Gateway (hEX E50UG)",
      status: "ACTIVE • 100% HEALTHY",
      specs: [
        "VLAN 10: Edge / Ingress Network",
        "VLAN 20: Application & Kubernetes Pods",
        "VLAN 30: Isolated Database Storage",
        "PPPoE Termination & Hardware Firewall Rules",
      ],
    },
    nginx: {
      id: "nginx",
      tier: "Edge & Gateway",
      name: "Nginx & Traefik Reverse Proxy",
      icon: SiNginx,
      iconColor: "#009639",
      role: "SSL Termination & Hot-Swap Routing",
      status: "HOT-SWAP READY",
      specs: [
        "Let's Encrypt Automated Wildcard SSL",
        "Blue/Green Zero-Downtime Hot-Swap Switcher",
        "Rate Limiting & DDoS Mitigation Filters",
        "Strict Routing for .edu.vn and .gov.vn Domains",
      ],
    },
    k8s: {
      id: "k8s",
      tier: "Orchestration",
      name: "Kubernetes & k3s Cluster",
      icon: SiKubernetes,
      iconColor: "#326CE5",
      role: "Production Container Orchestrator",
      status: "12/12 PODS RUNNING (100%)",
      specs: [
        "14+ Containerized Microservices with Docker",
        "Horizontal Pod Autoscaler (HPA) Policy",
        "Rolling Updates via Jenkins CI/CD Pipelines",
        "3-Tier Isolated Network Architecture",
      ],
    },
    proxmox: {
      id: "proxmox",
      tier: "Orchestration",
      name: "Proxmox VE Hypervisor",
      icon: SiProxmox,
      iconColor: "#E57000",
      role: "Bare-Metal Virtualization Cluster",
      status: "DUAL E5-2680v4 • 196GB RAM",
      specs: [
        "Dual Intel Xeon E5-2680 v4 (28 Cores / 56 Threads)",
        "196 GB ECC DDR4 High-Capacity RAM",
        "High-Availability HA VMs & LXC Containers",
        "ZFS Pool 4TB NVMe High-IOPS Storage",
      ],
    },
    springboot: {
      id: "springboot",
      tier: "Enterprise Core",
      name: "Java Spring Boot 3.5 API",
      icon: SiSpringboot,
      iconColor: "#6DB33F",
      role: "Enterprise ERP & Microservice Backend",
      status: "JVM ZGC ACTIVE",
      specs: [
        "Spring Boot 3.5 tuned with ZGC Low-Latency GC",
        "Liquibase & Flyway Schema Migrations",
        "Keycloak OAuth2 / OIDC Token Verification",
        "RabbitMQ Asynchronous Task Queues",
      ],
    },
    databases: {
      id: "databases",
      tier: "Enterprise Core",
      name: "PostgreSQL 17 & Elasticsearch 8.x",
      icon: SiPostgresql,
      iconColor: "#4169E1",
      role: "Spatial Graph DB & Full-Text Search Engine",
      status: "P99 READ < 4ms",
      specs: [
        "PostgreSQL 17 + PostGIS Spatial Graph Engine",
        "Elasticsearch 8.x with Custom Vietnamese Tokenizer",
        "Redis 7 In-Memory Multi-Tier Caching",
        "30-Day Retention Automated Daily Backups",
      ],
    },
    observability: {
      id: "observability",
      tier: "Observability & Security",
      name: "Prometheus, Grafana & LangSmith",
      icon: SiPrometheus,
      iconColor: "#E6522C",
      role: "Full-Stack SRE Telemetry & LLMOps",
      status: "P99: 11.8ms | SLA 99.999%",
      specs: [
        "Prometheus Metric Scraping (24/24 Pods)",
        "Alertmanager Notifications to Telegram & Slack",
        "Loki & ELK Stack Centralized Log Aggregation",
        "LangSmith Real-Time Tracing of LLM Inferences",
      ],
    },
    security: {
      id: "security",
      tier: "Observability & Security",
      name: "CrowdSec IPS & Security Vault",
      icon: FaShieldHalved,
      iconColor: "#EF4444",
      role: "AppSec Hardening & Vulnerability Lab",
      status: "2 DISCLOSED CVES",
      specs: [
        "CrowdSec Dynamic IPS & Vulnerability Blocking",
        "Keycloak Single Sign-On (SSO) & RBAC",
        "ClamAV Automated File Scanner Engine",
        "Disclosed CVE-2026-22706 & CVE-2026-47380",
      ],
    },
  };

  const active = nodes[selectedNode] || nodes.k8s;
  const ActiveIcon = active.icon;

  return (
    <div className="w-full rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/90 via-slate-950/95 to-black p-6 sm:p-7 shadow-2xl backdrop-blur-2xl">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08]">
        <div className="flex items-center gap-2.5">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            Live Architecture Control Plane
          </span>
        </div>
        <div className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-semibold">
          SLA 99.999% • ALL SYSTEMS NOMINAL
        </div>
      </div>

      {/* Interactive Architecture Flow Diagram */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
        {Object.values(nodes).map((node) => {
          const NodeIcon = node.icon;
          const isSelected = selectedNode === node.id;

          return (
            <button
              key={node.id}
              onClick={() => setSelectedNode(node.id)}
              className={`p-3 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? "bg-slate-800 border-cyan-500/60 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-500/40"
                  : "bg-black/40 border-white/[0.06] hover:bg-slate-800/50 hover:border-white/20"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                  <NodeIcon className="h-4 w-4" style={{ color: node.iconColor }} />
                </div>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase leading-none mb-1">
                  {node.tier}
                </div>
                <div className="text-xs font-bold text-white font-sans truncate">
                  {node.name}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Node Live Telemetry Drawer */}
      <div className="p-4 sm:p-5 rounded-2xl bg-black/80 border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shrink-0">
            <ActiveIcon className="h-6 w-6" style={{ color: active.iconColor }} />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-0.5">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-md bg-white/10 text-cyan-400 font-semibold">
                {active.tier}
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {active.status}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-bold text-white">
              {active.name}
            </h4>
            <p className="text-xs text-zinc-400 font-mono mt-0.5">
              {active.role}
            </p>
          </div>
        </div>

        <div className="space-y-1 text-xs font-mono text-zinc-300 w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-white/[0.08] pt-3 sm:pt-0 sm:pl-5">
          {active.specs.slice(0, 3).map((spec, sIdx) => (
            <div key={sIdx} className="flex items-center gap-1.5 text-[11px] text-zinc-300">
              <FaCheck className="h-2.5 w-2.5 text-emerald-400 shrink-0" />
              <span>{spec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
