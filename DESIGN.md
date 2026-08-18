# 🛡️ DevOps & Cloud Infrastructure Portfolio — Design System & Specification (v2.0 Redesign)

> **Design Aesthetic**: **"Ultra-Modern Cloud Control Plane & Live SRE Operations Hub"**  
> **Inspiration**: Vercel / Linear / Raycast / Datadog Obsidian Dark Theme, Precision Micro-Interactions, Continuous GitOps DAG Pipeline Flow, and Lucide/Shadcn Icons System.

---

## 1. Aesthetic Direction & Visual System

### 🎨 Color Palette & Status Tokens
| Token | Value | Visual Purpose |
| :--- | :--- | :--- |
| **Canvas Background** | `#030712` (Deep Void) | Darkest slate-black with subtle ambient radial gradients |
| **Card Surface** | `rgba(15, 23, 42, 0.65)` | Glassmorphic obsidian cards with `backdrop-blur-2xl` |
| **Card Border** | `rgba(255, 255, 255, 0.08)` | Crisp, high-contrast structural borders with inner top highlight |
| **Primary Accent (Emerald)** | `#10B981` / `#059669` | Active deployments, healthy pods, pipeline passed, SLA `99.999%` |
| **Secondary Accent (Cyan)** | `#06B6D4` / `#0284C7` | Kubernetes cluster nodes, network routing, MikroTik VLANs |
| **Security Accent (Red/Coral)** | `#EF4444` / `#DC2626` | CVE disclosures, CrowdSec IPS, ClamAV scanner |
| **Enterprise Accent (Orange)** | `#F97316` / `#EA580C` | Proxmox VE, Spring Boot, Prometheus Alertmanager |
| **LLMOps Accent (Purple)** | `#8B5CF6` / `#7C3AED` | LangSmith LLM tracing, Keycloak SSO, Qdrant vector search |

---

## 2. Component Redesigns & Architectural Flow

### A. HUD Telemetry Navigation Bar
- Top-mounted floating capsule with live ping status (`🟢 ALL SYSTEMS NOMINAL | SLA 99.999% | LATENCY 12ms`).
- Direct anchors: `#pipeline`, `#skills`, `#experience`, `#projects`, `#terminal`, `#contact`.
- One-click interactive CLI launcher.

### B. Hero Control Plane
- High-impact display with `SilkWaves` canvas ambient background.
- Dynamic title and subtitle highlighting:
  - **HỒ VIỆT ANH** (Data Engineering @ HCMUTE)
  - **Infrastructure & DevOps Engineer / System Administrator**
- Live Counter Badges: `99.999% SLA`, `14+ Containerized Services`, `1,200+ Deployments`, `2 Published CVEs`.
- Fast CLI trigger bar: `curl -sSL https://andyanh174.dev/resume.sh | sh`.

### C. Continuous CI/CD GitOps Pipeline DAG (Interactive Visualizer)
- Unified horizontal DAG pipeline with animated flowing data pulses connecting 5 core stages:
  1. **Source & Validation** (`GitHub Actions` / `GitLab CI` — Commit GPG verification, strict linting, typecheck)
  2. **Security & SAST** (`Trivy` & `CrowdSec` — Secret leak scan, container CVE evaluation)
  3. **Container Packaging** (`Docker Buildx` — Multi-arch compilation `amd64/arm64`, Harbor push)
  4. **GitOps & Blue/Green** (`Jenkins` / `Kubernetes` — Zero-downtime dual-slot hot-swap, Liquibase migrations)
  5. **Observability & SRE** (`Prometheus` / `Grafana` / `Alertmanager` — Pod health probes, LangSmith LLMOps trace)
- Interactive manual runner streaming live colored ANSI execution logs.

### D. Technical Skills Bento Grid (Pod Architecture)
- **Pod 1: Bare-Metal & Networking** (Proxmox VE, MikroTik RouterOS, VLANs, PPPoE, Linux Debian/Ubuntu)
- **Pod 2: Kubernetes & Container Mesh** (K8s/k3s clusters, Docker, Portainer, 14+ container services, Live Pod matrix)
- **Pod 3: Blue/Green CI/CD & Automation** (Jenkins Blue/Green slot, self-hosted GitHub Actions, GitLab CI, Liquibase/Flyway)
- **Pod 4: Observability, Alerting & LLMOps** (Prometheus, Grafana, Alertmanager with Telegram/Slack alerts, Loki, ELK, LangSmith)
- **Pod 5: Security Hardening & Published CVEs** (CrowdSec IPS, Keycloak SSO, ClamAV, Restic backups, CVE-2026-22706 & CVE-2026-47380)
- **Pod 6: Distributed Backend & Search** (Java Spring Boot 3.5, FastAPI, PostgreSQL 17 / PostGIS, Elasticsearch 8.x, Redis 7, MCP Protocol)

### E. Work Experience & Career Timeline (From CV)
- **Ho Chi Minh City University of Technology and Engineering (HCMUTE)**: *Infrastructure & DevOps Engineer / Web Developer (Part-time, Contracted)*
  - Operating production web platforms: `hcmute.edu.vn`, `beta.hcmute.edu.vn`, `chatbot.hcmute.edu.vn`, `360.hcmute.edu.vn`, `tuoitre.hcmute.edu.vn`.
- **Aura Beauty**: *System Administrator (Fresher)*
  - Network infrastructure (LAN/WAN, VPN, TCP/IP), CI/CD verification, hardware maintenance, LarkSuite workflow automation.
- **HCM UTE RTIC Club**: *Founder & Leader*
  - Bare-metal cluster management, student research mentoring.
- **Education**: HCMUTE *Bachelor of Engineering in Data Engineering* (GPA: 3.01 / 4.0).

### F. Enterprise Projects Showcase
- Live domains with 1-click visit:
  - `beta.hcmute.edu.vn` (HCMUTE University ERP)
  - `banthuocsi.vn` (Pharmaceutical B2B E-Commerce)
  - `hnindex.cloud` (vibe-hnindex MCP Server)
  - `sohoanghiatranglietsi.dongthap.gov.vn` (Dong Thap Cemetery GIS Platform)
  - `chatbot.hcmute.edu.vn` (RAG Educational Chatbot)
  - `server.andyanh.id.vn` (Bare-Metal Cloud Portal)
  - `dinkybinhduong.vn` (Din Ky Restaurant & Hotel)
  - `CVE-2026-22706 & CVE-2026-47380` (Security Vulnerability Disclosures)
