import { CommandDefinition } from "./types";

export const COMMAND_LIST: CommandDefinition[] = [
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
    description: "List all 10 production projects and live domains",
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
