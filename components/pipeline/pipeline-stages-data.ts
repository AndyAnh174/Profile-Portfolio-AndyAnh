import { SiGithubactions, SiDocker, SiJenkins, SiKubernetes, SiPrometheus } from "react-icons/si";
import { FaShieldHalved } from "react-icons/fa6";
import { PipelineStage } from "./types";

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "stage-1",
    name: "Source & Validation",
    subtitle: "Lint, Typecheck & Signature",
    icon: SiGithubactions,
    iconColor: "#2088FF",
    duration: "1.2s",
    tool: "GitHub Actions / Git",
    substeps: [
      "Commit GPG Signature Verified",
      "TypeScript Strict Compile (0 errors)",
      "ESLint & Markdown Linting Passed",
    ],
    logs: [
      "[00:00:01] ⚡ Checking git revision: commit 8f2a1b9 (main branch)",
      "[00:00:01] 👤 Author: Hồ Việt Anh <hovietanh147@gmail.com>",
      "[00:00:02] 🔍 Running TypeScript compiler (tsc --noEmit)...",
      "[00:00:02] ✨ TypeScript check completed in 1.18s with 0 errors.",
    ],
  },
  {
    id: "stage-2",
    name: "Security & SAST",
    subtitle: "Vulnerabilities & CrowdSec",
    icon: FaShieldHalved,
    iconColor: "#EF4444",
    duration: "2.5s",
    tool: "Trivy & CrowdSec",
    substeps: [
      "Secret Leaks & Token Audit: Clean",
      "Trivy Container & Dependency Scan",
      "CrowdSec Dynamic Policy Verification",
    ],
    logs: [
      "[00:00:03] 🛡️ Running Trivy vulnerability scanner on filesystem...",
      "[00:00:04] 🔐 Verifying secrets: 0 leaks found across repository.",
      "[00:00:05] 🛡️ SAST Scan: 0 CRITICAL, 0 HIGH vulnerabilities found.",
      "[00:00:05] 🚀 Security gate passed: Image signed with Cosign key.",
    ],
  },
  {
    id: "stage-3",
    name: "Multi-Arch Package",
    subtitle: "Docker Buildx & Cache",
    icon: SiDocker,
    iconColor: "#2496ED",
    duration: "4.8s",
    tool: "Docker Buildx",
    substeps: [
      "Multi-stage Dockerfile optimized",
      "BuildKit Cache Mounts (4x speedup)",
      "Pushed to private registry",
    ],
    logs: [
      "[00:00:06] 🐳 Initializing Docker BuildKit builder instance...",
      "[00:00:07] 📦 Compiling multi-arch binary (linux/amd64, linux/arm64)...",
      "[00:00:09] ⚡ Layer cache hit: 8/10 layers cached from previous run.",
      "[00:00:10] 🚀 Tagged & pushed: registry.andyanh.id.vn/app:v3.5.2 (Size: 84MB).",
    ],
  },
  {
    id: "stage-4",
    name: "Blue/Green Deploy",
    subtitle: "Liquibase & Nginx Hot-Swap",
    icon: SiJenkins,
    iconColor: "#D24939",
    duration: "3.1s",
    tool: "Jenkins & K8s",
    substeps: [
      "Liquibase DB Migrations Executed",
      "Green Pods Healthy & Warm",
      "Nginx Upstream Switched (0s downtime)",
    ],
    logs: [
      "[00:00:10] 🔄 Jenkins triggered: Executing Blue/Green Deployment pipeline...",
      "[00:00:11] 🗄️ Running Liquibase migration: 4 changesets applied to PostgreSQL.",
      "[00:00:12] 🟢 Provisioning GREEN pods in Kubernetes namespace 'production'...",
      "[00:00:13] 🔀 Nginx reload: Switching traffic 100% to GREEN upstream. Status: 200 OK.",
    ],
  },
  {
    id: "stage-5",
    name: "Telemetry & SRE",
    subtitle: "Prometheus & LangSmith",
    icon: SiPrometheus,
    iconColor: "#E6522C",
    duration: "0.9s",
    tool: "Grafana & LangSmith",
    substeps: [
      "24/24 Pods Probed (100% Healthy)",
      "Alertmanager Connected (Telegram/Slack)",
      "LangSmith LLMOps Latency P99: 11.8ms",
    ],
    logs: [
      "[00:00:13] 📊 Prometheus scraping 24/24 pod endpoints... ALL HEALTHY.",
      "[00:00:14] 📈 Grafana Telemetry: Cluster latency P99 at 11.8ms.",
      "[00:00:14] 🤖 LangSmith LLMOps tracing active for local LLM inference.",
      "[00:00:14] 🟢 Production SLA: 99.999% | PIPELINE RUN COMPLETED SUCCESSFULLY.",
    ],
  },
];
