export interface ProjectItem {
  id: string;
  title: string;
  category: "Enterprise DevOps" | "AI & LLMOps" | "Gov & Spatial" | "Cloud & Bare-Metal" | "Security & Research" | "Open Source";
  role: string;
  period: string;
  clientOrOrg: string;
  domain?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  cveId?: string;
  status: "In Production" | "Published CVE" | "Active" | "Completed";
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  subtitle: string;
  badge: string;
  accentColor: string;
  iconName: string;
  skills: { name: string; tag: string }[];
}

export interface WorkExperienceItem {
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  bullets: string[];
  domains?: { name: string; url: string }[];
  tech: string[];
}

export const PROFILE_DATA = {
  personal: {
    name: "Hồ Việt Anh",
    nickname: "Andy Anh",
    handle: "AndyAnh174",
    phone: "+84 949 000 030",
    email: "hovietanh147@gmail.com",
    title: "Infrastructure & DevOps Engineer | System Administrator",
    location: "Ho Chi Minh City, Vietnam",
    university: "Ho Chi Minh City University of Technology and Education (HCMUTE)",
    major: "Bachelor of Engineering in Data Engineering (Sep 2023 – Present) | GPA: 3.01/4.0",
    bio: "Infrastructure & DevOps Engineer experienced in Bare-Metal server provisioning, Kubernetes (K8s/k3s) orchestration, Jenkins Blue/Green zero-downtime deployment, Proxmox VE virtualization, MikroTik RouterOS networking, LLMOps (LangSmith, Ollama), and security hardening. Founder & Leader of HCM UTE RTIC.",
    socials: {
      github: "https://github.com/AndyAnh174",
      gitlab: "https://gitlab.com/AndyAnh174",
      linkedin: "https://www.linkedin.com/in/andyanh174",
      email: "hovietanh147@gmail.com",
      facebookClub: "https://www.facebook.com/hcmute.rtic/",
    },
    metrics: {
      uptime: "99.999%",
      baremetalCores: "64+",
      deployments: "1,200+",
      cvesDiscovered: "2",
      activeServices: "14+",
    },
  },

  workExperiences: [
    {
      company: "Ho Chi Minh City University of Technology and Education (HCMUTE)",
      role: "Infrastructure & DevOps Engineer / Web Developer",
      period: "May 2025 – Present",
      type: "Part-time, Contracted",
      location: "HCMUTE, Vietnam",
      domains: [
        { name: "hcmute.edu.vn", url: "https://hcmute.edu.vn" },
        { name: "beta.hcmute.edu.vn", url: "https://beta.hcmute.edu.vn" },
        { name: "chatbot.hcmute.edu.vn", url: "https://chatbot.hcmute.edu.vn" },
        { name: "360.hcmute.edu.vn", url: "https://360.hcmute.edu.vn" },
        { name: "tuoitre.hcmute.edu.vn", url: "https://tuoitre.hcmute.edu.vn" },
      ],
      bullets: [
        "Advised on server procurement and operated production university web services, managing uptime, deployments, and incident response for hcmute.edu.vn, beta.hcmute.edu.vn, chatbot.hcmute.edu.vn, 360.hcmute.edu.vn, and tuoitre.hcmute.edu.vn.",
        "Supported the design and development of internal web applications and platforms for the university, collaborating directly with faculty and IT departments.",
        "Managed containerized deployments on on-premise bare-metal infrastructure with Docker and Kubernetes, handling monitoring, rolling updates, and security hardening.",
      ],
      tech: ["Kubernetes", "Docker", "Jenkins", "Spring Boot 3.5", "Nginx", "Prometheus", "Grafana", "CrowdSec", "LangSmith"],
    },
    {
      company: "Aura Beauty",
      role: "System Administrator (Fresher)",
      period: "Mar 2026 – Jun 2026",
      type: "Fresher",
      location: "Vietnam",
      bullets: [
        "Maintained company systems, IP camera (CCTV) surveillance, and network infrastructure; configured LAN/WAN, VPN, and TCP/IP routing while diagnosing and resolving connectivity incidents.",
        "Managed and verified CI/CD pipelines for internal projects, monitoring build stages and ensuring reliable deployment workflows.",
        "Configured and serviced company hardware, including assembling, repairing, and maintaining PC workstations, IP cameras, and networking equipment.",
        "Supported the development of a workflow automation system integrated with LarkSuite to streamline internal business operations and team communication.",
      ],
      tech: ["System Admin", "LAN/WAN", "VPN", "TCP/IP", "CI/CD Verification", "LarkSuite Automation", "CCTV"],
    },
    {
      company: "HCM UTE Research on Technology and Innovation Club (RTIC)",
      role: "Founder & Leader",
      period: "May 2025 – Present",
      type: "Club Leadership & R&D",
      location: "HCMUTE, Vietnam",
      bullets: [
        "Founded and lead the RTIC research club at HCMUTE, conducting technical workshops in DevOps, Cloud Infrastructure, and AI.",
        "Built and manage the club bare-metal server cluster using Proxmox VE, MikroTik RouterOS, and Docker hosting.",
        "Mentored student teams in CI/CD automation, Git workflows, and building production-grade software.",
      ],
      tech: ["Proxmox VE", "MikroTik", "Linux", "Team Leadership", "DevOps", "Bare-Metal"],
    },
  ] as WorkExperienceItem[],

  skills: [
    {
      title: "Infrastructure & Networking",
      subtitle: "Bare-Metal & Hypervisors",
      badge: "HARDWARE & NETWORKING",
      accentColor: "orange",
      iconName: "Server",
      skills: [
        { name: "Proxmox VE (HA VMs / LXCs)", tag: "VIRTUALIZATION" },
        { name: "MikroTik RouterOS (VLANs, PPPoE)", tag: "GATEWAY" },
        { name: "Linux Server (Debian / Ubuntu)", tag: "CORE OS" },
        { name: "Nginx & Traefik (SSL Termination)", tag: "REVERSE PROXY" },
        { name: "Bare-Metal Server Provisioning", tag: "HARDWARE" },
        { name: "Cloud Platforms (AWS, GCP)", tag: "MULTI-CLOUD" },
      ],
    },
    {
      title: "Containers & Orchestration",
      subtitle: "Kubernetes & Docker Workloads",
      badge: "K8S & CONTAINERS",
      accentColor: "cyan",
      iconName: "Container",
      skills: [
        { name: "Kubernetes (K8s / k3s)", tag: "ORCHESTRATION" },
        { name: "Docker & Docker Compose", tag: "CONTAINERS" },
        { name: "Portainer Workload Manager", tag: "MANAGEMENT" },
        { name: "3-Tier Network Isolation", tag: "SECURITY" },
        { name: "HPA Cluster Autoscaling", tag: "SCALING" },
        { name: "Persistent Volumes & ConfigMaps", tag: "STORAGE" },
      ],
    },
    {
      title: "CI/CD & Blue/Green Automation",
      subtitle: "Zero-Downtime Deployment",
      badge: "PIPELINES & GITOPS",
      accentColor: "emerald",
      iconName: "GitBranch",
      skills: [
        { name: "Jenkins (Blue/Green Deployment)", tag: "ZERO DOWNTIME" },
        { name: "GitHub Actions (Self-Hosted Runners)", tag: "CI/CD" },
        { name: "GitLab CI Pipelines", tag: "AUTOMATION" },
        { name: "Shell & Bash Scripting", tag: "SCRIPTING" },
        { name: "Liquibase & Flyway DB Migrations", tag: "DB OPS" },
        { name: "Git Workflow & Agile / Scrum", tag: "PROCESS" },
      ],
    },
    {
      title: "Observability, Alerting & LLMOps",
      subtitle: "Full-Stack SRE Telemetry",
      badge: "METRICS & TRACING",
      accentColor: "amber",
      iconName: "Activity",
      skills: [
        { name: "Prometheus Metric Scraping", tag: "METRICS" },
        { name: "Grafana Dashboards & Visualization", tag: "DASHBOARD" },
        { name: "Alertmanager (Telegram / Slack Alerts)", tag: "ALERTING" },
        { name: "Loki & ELK Stack Logging", tag: "LOGS" },
        { name: "LangSmith (LLMOps Tracing & Latency)", tag: "AI OPS" },
        { name: "Ollama (Self-Hosted GPU LLM)", tag: "LOCAL LLM" },
      ],
    },
    {
      title: "Security Hardening & CVEs",
      subtitle: "AppSec & Vulnerability Research",
      badge: "PUBLISHED CVES",
      accentColor: "red",
      iconName: "ShieldCheck",
      skills: [
        { name: "CrowdSec (Intrusion Prevention / Bot Defense)", tag: "IPS / WAF" },
        { name: "Keycloak (SSO / OAuth2 / OIDC)", tag: "IAM" },
        { name: "ClamAV (Antivirus File Scanner)", tag: "SCANNER" },
        { name: "API Rate Limiting & DoS Mitigation", tag: "HARDENING" },
        { name: "Restic (Daily Incremental Backups)", tag: "BACKUP" },
        { name: "CVE Security Research & Disclosures", tag: "RESEARCH" },
      ],
    },
    {
      title: "Backend, Database & AI MCP",
      subtitle: "Distributed Systems & Search",
      badge: "SOFTWARE ARCHITECTURE",
      accentColor: "violet",
      iconName: "Database",
      skills: [
        { name: "Java Spring Boot 3.5 (JVM ZGC/G1GC)", tag: "ENTERPRISE" },
        { name: "Elasticsearch 8.x (Custom VN Analyzer)", tag: "SEARCH" },
        { name: "PostgreSQL 17 & PostGIS Spatial", tag: "DATABASE" },
        { name: "Redis 7 Caching & RabbitMQ Messaging", tag: "CACHE / MQ" },
        { name: "Model Context Protocol (MCP Server)", tag: "AI PROTOCOL" },
        { name: "FastAPI, Django & Python", tag: "BACKEND" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "hcmute-erp-platform",
      title: "HCMUTE University ERP & Website Platform",
      category: "Enterprise DevOps",
      role: "Infrastructure & DevOps Engineer",
      period: "Dec 2025 – Present",
      clientOrOrg: "Contracted by HCMUTE",
      domain: "beta.hcmute.edu.vn",
      liveUrl: "https://beta.hcmute.edu.vn",
      description: "Provisioned on-premise bare-metal infrastructure and designed the full-stack containerization for a Java Spring Boot 3.5 ERP system (departments, faculties, institutes) backed by PostgreSQL 17, Redis 7, and RabbitMQ.",
      highlights: [
        "Containerized 14 services with Docker across a 3-tier isolated network (edge -> app -> data) with Keycloak SSO and Portainer.",
        "Built Jenkins CI/CD with Blue/Green zero-downtime deployment (dual slots, 90s health check, Nginx hot-swap, auto-rollback).",
        "JVM performance tuning (G1GC, ZGC) and Liquibase database migrations.",
        "Configured Prometheus + Grafana + Alertmanager (alerts routed to Telegram/Slack), Loki, ELK Stack, Traefik SSL, ClamAV, CrowdSec IPS, and Restic daily backups.",
        "Orchestrated on Kubernetes (K8s) for auto-scaling and deployed self-hosted local LLM (Ollama) with LangSmith tracing.",
      ],
      techStack: ["Kubernetes", "Docker", "Jenkins", "Spring Boot 3.5", "PostgreSQL 17", "Keycloak", "Prometheus", "CrowdSec", "LangSmith"],
      status: "In Production",
      featured: true,
    },
    {
      id: "pharma-ecommerce",
      title: "Pharmaceutical B2B E-Commerce Platform",
      category: "Enterprise DevOps",
      role: "FullStack Developer & DevOps",
      period: "Oct 2025 – Present",
      clientOrOrg: "Freelance Project",
      domain: "banthuocsi.vn",
      liveUrl: "https://banthuocsi.vn",
      description: "Deployed and orchestrated on a self-managed Kubernetes (k3s) bare-metal cluster with Jenkins CI/CD, Elasticsearch 8.x full-text search engine, and VNPay nationwide fulfillment.",
      highlights: [
        "Kubernetes (k3s) cluster with automated Jenkins CI/CD (GitHub webhook -> build -> DockerHub -> kubectl deploy).",
        "Configured Prometheus and built custom Grafana dashboards paired with Alertmanager for real-time alerting on API latency degradation, error spikes, and DB pool saturation.",
        "Full-text search engine using Elasticsearch 8.x with custom Vietnamese analyzer and autocomplete across 1,000+ medicines.",
        "Hardened with custom rate limiting, JWT rotation, Redis caching, MinIO S3 object storage, and integrated VNPay with dual shipping carriers (GHN, ViettelPost).",
      ],
      techStack: ["k3s", "Jenkins", "Elasticsearch 8.x", "Redis", "MinIO", "Nginx", "Prometheus", "Grafana", "VNPay"],
      status: "In Production",
      featured: true,
    },
    {
      id: "rag-edu-chatbot",
      title: "RAG AI Chatbot for Educational Domain",
      category: "AI & LLMOps",
      role: "DevOps & LLMOps Engineer",
      period: "Feb 2025 – Present",
      clientOrOrg: "Contracted by HCMUTE",
      domain: "chatbot.hcmute.edu.vn",
      liveUrl: "https://chatbot.hcmute.edu.vn",
      description: "Retrieval-Augmented Generation (RAG) platform on university servers (.edu.vn) with full-stack LangSmith observability.",
      highlights: [
        "Containerized full application stack with Docker ensuring consistent environments across dev, staging, and prod.",
        "Automated CI/CD pipeline on GitLab streamlining workflow from code commit to deployment.",
        "Nginx reverse proxy with SSL termination and strict routing to university backend infrastructure.",
        "Security hardening with Rate Limiting, DoS protection, and LangSmith real-time tracing of RAG latency and inference tokens.",
      ],
      techStack: ["Docker", "GitLab CI", "LangSmith", "Python", "RAG", "Nginx", "FastAPI"],
      status: "In Production",
      featured: true,
    },
    {
      id: "dong-thap-cemetery",
      title: "Dong Thap Martyrs' Cemetery GIS Platform",
      category: "Gov & Spatial",
      role: "DevOps Engineer",
      period: "Jul 2024 – Mar 2025",
      clientOrOrg: "Provincial Government Project",
      domain: "sohoanghiatranglietsi.dongthap.gov.vn",
      liveUrl: "http://sohoanghiatranglietsi.dongthap.gov.vn",
      description: "Spatial navigation and record digitalization platform integrated under official Vietnam government domain (.gov.vn).",
      highlights: [
        "Set up GitHub Actions CI/CD with self-hosted runner on Linux VPS, automated Docker Compose + Nginx SSL deployment.",
        "PostgreSQL + PostGIS spatial database (250+ vertices, 500+ edges, SRID 4326) powering graph pathfinding engine, Flyway migrations, and JWT RSA 2048-bit authentication.",
        "Automated daily database backups with 30-day retention and data import pipelines for 2,500+ martyr records.",
      ],
      techStack: ["PostGIS", "PostgreSQL", "GitHub Actions", "Docker Compose", "Nginx", "Flyway", "JWT RSA"],
      status: "Completed",
      featured: true,
    },
    {
      id: "vibe-hnindex-mcp",
      title: "vibe-hnindex — Codebase Knowledge MCP Server",
      category: "Open Source",
      role: "Creator & DevOps Engineer",
      period: "Apr 2026 – Present",
      clientOrOrg: "Open-source Project",
      domain: "hnindex.cloud",
      liveUrl: "https://hnindex.cloud",
      githubUrl: "https://github.com/AndyAnh174",
      description: "Published npm package and Model Context Protocol (MCP) server exposing 22 tools for AI coding assistants (Claude Code marketplace) with Next.js 16 documentation.",
      highlights: [
        "Hybrid search fusing keyword (SQLite FTS5 + BM25) and semantic (Qdrant vector DB + Ollama embeddings) via Reciprocal Rank Fusion.",
        "Parallel indexing with Node.js worker_threads (~3-4x speedup) and incremental SHA-1 change detection for 40+ programming languages.",
        "Automated GitHub Actions CI/CD matrix build on Node 20/22/24 with auto-publish to npm registry on tag release.",
      ],
      techStack: ["MCP Protocol", "TypeScript", "Node.js", "Qdrant", "SQLite FTS5", "GitHub Actions", "Next.js 16", "Vercel"],
      status: "Active",
      featured: false,
    },
    {
      id: "self-hosted-cloud",
      title: "Bare-Metal Self-Hosted Cloud Infrastructure",
      category: "Cloud & Bare-Metal",
      role: "System Administrator",
      period: "Oct 2024 – Present",
      clientOrOrg: "Self-funded Infrastructure",
      domain: "server.andyanh.id.vn",
      liveUrl: "https://server.andyanh.id.vn",
      description: "Self-operated bare-metal server cluster with Proxmox VE virtualization and MikroTik hardware edge routing.",
      highlights: [
        "Dual Intel Xeon E5-2680 v4 (28 Cores / 56 Threads) with 196 GB ECC DDR4 RAM and ZFS NVMe pool running Proxmox VE HA VMs/LXCs.",
        "MikroTik hEX (E50UG) router gateway handling Edge routing, PPPoE termination, Static IP mapping, and hardware firewall rules.",
        "Network segmentation with VLANs ensuring strict 3-tier isolation (Edge -> App -> Data) between multi-tenant clients and staging sandboxes.",
      ],
      techStack: ["Proxmox VE", "MikroTik RouterOS", "Dual Xeon E5-2680v4", "196GB RAM", "VLANs", "Linux", "ZFS"],
      status: "Active",
      featured: false,
    },
    {
      id: "din-ky-binh-duong",
      title: "Din Ky Binh Duong - Restaurant & Hotel Platform",
      category: "Enterprise DevOps",
      role: "DevOps Engineer",
      period: "Apr 2025 – Nov 2025",
      clientOrOrg: "Freelance Project",
      domain: "dinkybinhduong.vn",
      liveUrl: "https://dinkybinhduong.vn",
      description: "Multi-branch restaurant and hotel management platform operating across 3 branches in Binh Duong.",
      highlights: [
        "GitLab CI/CD pipeline with automated Docker Compose + Nginx deployment on Linux VPS.",
        "PostgreSQL 15 database with Alembic migrations across 20-table schema spanning 4 business domains (restaurant, hotel, events, blog).",
        "Configured Jinja2 HTML email notifications and module-based RBAC covering 14 modules.",
      ],
      techStack: ["GitLab CI", "Docker Compose", "PostgreSQL 15", "Alembic", "Nginx", "Linux"],
      status: "Completed",
      featured: false,
    },
    {
      id: "in-phu-long-printing",
      title: "In Phu Long - Online Printing Platform",
      category: "Enterprise DevOps",
      role: "Full-Stack & DevOps Engineer",
      period: "Mar 2025 – Jul 2025",
      clientOrOrg: "In Phu Long Company",
      domain: "inphulong.com",
      liveUrl: "https://inphulong.com/",
      description: "Engineered a high-performance Full-stack web application and content management system tailored for commercial printing services.",
      highlights: [
        "Frontend (Next.js 14+): Responsive, SEO-optimized web interface leveraging Server-Side Rendering (SSR) for ultra-fast page loads and dynamic user experiences.",
        "Backend & API (FastAPI): Asynchronous, high-performance API handling core business logic, routing, and order processing workflows efficiently.",
        "Database & Integration: PostgreSQL architecture utilizing JSONB for flexible article publishing and seamless RESTful integration across the full stack.",
      ],
      techStack: ["Next.js 14", "FastAPI", "PostgreSQL", "JSONB", "TypeScript", "Python", "REST API", "Docker"],
      status: "In Production",
      featured: false,
    },
    {
      id: "co-chan-nhan-ai",
      title: "Cổ Chân Nhân AI — Agentic Hybrid RAG Assistant",
      category: "AI & LLMOps",
      role: "Creator & AI/DevOps Engineer",
      period: "2025 – Present",
      clientOrOrg: "Open-source AI System",
      domain: "ccn.andyanh.id.vn",
      liveUrl: "https://ccn.andyanh.id.vn",
      githubUrl: "https://github.com/AndyAnh174/chatbot-cochannhan",
      description: "Agentic Hybrid RAG system combining Vector Search (Qdrant), Knowledge Graph (Neo4j with 6,800+ entities), Text-to-Cypher AI query engine, DeepSeek V4 Flash thinking mode, and Remote MCP Server.",
      highlights: [
        "Agentic Dual Retrieval: Fuses Qdrant Vector DB (30,214 chunks, Qwen3-8B 4096-dims) with Neo4j Knowledge Graph (6,800+ entities) and Voyage AI Reranker (rerank-2.5).",
        "Text-to-Cypher Engine: Automatically compiles natural language questions into Neo4j Cypher queries with Read-Only Safety Sanitizer.",
        "Deep Reasoning & MCP: DeepSeek V4 Flash multi-layer reasoning mode with Remote MCP Server (SSE/HTTP) for Claude Code, Cursor, Antigravity, and Discord Bot integration.",
        "Infras & Message Broker: Docker containerized architecture with RabbitMQ 4 task queues, Redis semantic caching, MongoDB analytics, and unbuffered SSE Nginx reverse proxy.",
      ],
      techStack: ["DeepSeek V4", "Neo4j", "Qdrant", "FastAPI", "Next.js 16", "MCP Protocol", "RabbitMQ", "Redis", "Docker"],
      status: "In Production",
      featured: true,
    },
    {
      id: "cve-security-research",
      title: "Security Research & CVE Disclosures",
      category: "Security & Research",
      role: "Security Researcher",
      period: "May 2026",
      clientOrOrg: "Global Open-Source Community",
      cveId: "CVE-2026-22706 / CVE-2026-47380",
      description: "Discovered and officially reported security vulnerabilities in popular open-source software.",
      highlights: [
        "CVE-2026-22706 (May 13, 2026): Security Reporter for Strapi Open-source CMS (Session Expiration & Token Revocation).",
        "CVE-2026-47380 (May 19, 2026): User Enumeration via Sign-In Timing in NocoDB.",
        "Credited in GitHub Advisory Database and CVE.org official vulnerability records.",
      ],
      techStack: ["AppSec", "CVE Vulnerability Research", "Security Hardening", "Penetration Testing"],
      status: "Published CVE",
      featured: true,
    },
  ] as ProjectItem[],
};
