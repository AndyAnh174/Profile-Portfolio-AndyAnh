export type Locale = "en" | "vi";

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

  getWorkExperiences: (locale: Locale = "en"): WorkExperienceItem[] => {
    if (locale === "vi") {
      return [
        {
          company: "Trường Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE)",
          role: "Kỹ sư Hạ tầng & DevOps / Lập trình viên Web",
          period: "Tháng 05/2025 – Hiện tại",
          type: "Bán thời gian, Hợp đồng",
          location: "HCMUTE, Việt Nam",
          domains: [
            { name: "hcmute.edu.vn", url: "https://hcmute.edu.vn" },
            { name: "beta.hcmute.edu.vn", url: "https://beta.hcmute.edu.vn" },
            { name: "chatbot.hcmute.edu.vn", url: "https://chatbot.hcmute.edu.vn" },
            { name: "360.hcmute.edu.vn", url: "https://360.hcmute.edu.vn" },
            { name: "tuoitre.hcmute.edu.vn", url: "https://tuoitre.hcmute.edu.vn" },
          ],
          bullets: [
            "Tư vấn mua sắm máy chủ và trực tiếp vận hành các cổng thông tin đại học, quản lý uptime, triển khai CI/CD và phản ứng sự cố cho hcmute.edu.vn, beta.hcmute.edu.vn, chatbot.hcmute.edu.vn, 360.hcmute.edu.vn và tuoitre.hcmute.edu.vn.",
            "Tham gia thiết kế và phát triển các ứng dụng web và nền tảng nội bộ cho trường, phối hợp trực tiếp cùng ban giám hiệu và phòng ban CNTT.",
            "Quản trị hạ tầng container hóa trên máy chủ vật lý Bare-Metal on-premise với Docker và Kubernetes, đảm bảo giám sát liên tục, cập nhật không gián đoạn và gia cố bảo mật.",
          ],
          tech: ["Kubernetes", "Docker", "Jenkins", "Spring Boot 3.5", "Nginx", "Prometheus", "Grafana", "CrowdSec", "LangSmith"],
        },
        {
          company: "Aura Beauty",
          role: "Quản trị viên Hệ thống (Fresher)",
          period: "Tháng 03/2026 – Tháng 06/2026",
          type: "Fresher",
          location: "Việt Nam",
          bullets: [
            "Bảo trì hệ thống công ty, camera an ninh CCTV và hạ tầng mạng; cấu hình LAN/WAN, VPN, định tuyến TCP/IP, chẩn đoán và khắc phục sự cố kết nối.",
            "Quản lý và kiểm thử quy trình CI/CD cho các dự án phần mềm nội bộ, giám sát các công đoạn build và đảm bảo luồng triển khai tin cậy.",
            "Cấu hình và bảo dưỡng thiết bị phần cứng công ty: lắp ráp, sửa chữa, bảo trì máy trạm PC, camera IP và thiết bị mạng.",
            "Hỗ trợ phát triển hệ thống tự động hóa quy trình làm việc tích hợp cùng LarkSuite để tối ưu hóa vận hành nội bộ và giao tiếp nhóm.",
          ],
          tech: ["System Admin", "LAN/WAN", "VPN", "TCP/IP", "CI/CD Verification", "LarkSuite Automation", "CCTV"],
        },
        {
          company: "CLB Nghiên cứu Công nghệ & Đổi mới Sáng tạo (RTIC HCMUTE)",
          role: "Người sáng lập & Chủ nhiệm CLB",
          period: "Tháng 05/2025 – Hiện tại",
          type: "Lãnh đạo CLB & Nghiên cứu R&D",
          location: "HCMUTE, Việt Nam",
          bullets: [
            "Sáng lập và điều hành câu lạc bộ nghiên cứu RTIC tại HCMUTE, tổ chức các buổi workshop chuyên sâu về DevOps, Hạ tầng Đám mây và AI.",
            "Xây dựng và quản trị cụm máy chủ Bare-Metal vật lý của câu lạc bộ sử dụng Proxmox VE, MikroTik RouterOS và môi trường Docker hosting.",
            "Cố vấn các đội ngũ sinh viên về tự động hóa CI/CD, quy trình làm việc Git chuẩn mực và xây dựng phần mềm đạt chuẩn doanh nghiệp.",
          ],
          tech: ["Proxmox VE", "MikroTik", "Linux", "Team Leadership", "DevOps", "Bare-Metal"],
        },
      ];
    }

    return [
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
    ];
  },

  getProjects: (locale: Locale = "en"): ProjectItem[] => {
    if (locale === "vi") {
      return [
        {
          id: "hcmute-erp-platform",
          title: "Hệ thống Cổng thông tin & ERP Đại học HCMUTE",
          category: "Enterprise DevOps",
          role: "Kỹ sư Hạ tầng & DevOps",
          period: "Tháng 12/2025 – Hiện tại",
          clientOrOrg: "Hợp đồng với HCMUTE",
          domain: "beta.hcmute.edu.vn",
          liveUrl: "https://beta.hcmute.edu.vn",
          description: "Thiết lập hạ tầng máy chủ Bare-Metal on-premise và thiết kế kiến trúc container hóa toàn diện cho hệ thống ERP Java Spring Boot 3.5 (các khoa, phòng ban, viện) kết nối PostgreSQL 17, Redis 7 và RabbitMQ.",
          highlights: [
            "Container hóa 14 dịch vụ với Docker trên mạng cô lập 3 lớp (edge -> app -> data) với Keycloak SSO và Portainer.",
            "Xây dựng quy trình Jenkins CI/CD triển khai Blue/Green không gián đoạn (zero-downtime, dual slots, 90s health check, Nginx hot-swap, tự động rollback).",
            "Tối ưu hiệu năng JVM (G1GC, ZGC) và di chuyển cơ sở dữ liệu với Liquibase.",
            "Cấu hình hệ thống giám sát Prometheus + Grafana + Alertmanager (bắn cảnh báo về Telegram/Slack), Loki, ELK Stack, Traefik SSL, ClamAV, CrowdSec IPS và sao lưu định kỳ Restic.",
            "Điều phối trên Kubernetes (K8s) tự động mở rộng và triển khai mô hình LLM cục bộ (Ollama) với LangSmith tracing.",
          ],
          techStack: ["Kubernetes", "Docker", "Jenkins", "Spring Boot 3.5", "PostgreSQL 17", "Keycloak", "Prometheus", "CrowdSec", "LangSmith"],
          status: "In Production",
          featured: true,
        },
        {
          id: "pharma-ecommerce",
          title: "Sàn Thương mại Điện tử B2B Dược phẩm (Bán Thuốc Sỉ)",
          category: "Enterprise DevOps",
          role: "Lập trình viên FullStack & DevOps",
          period: "Tháng 10/2025 – Hiện tại",
          clientOrOrg: "Dự án Freelance Doanh nghiệp",
          domain: "banthuocsi.vn",
          liveUrl: "https://banthuocsi.vn",
          description: "Triển khai và điều phối trên cụm máy chủ Bare-Metal Kubernetes (k3s) tự quản trị với Jenkins CI/CD, công cụ tìm kiếm toàn văn Elasticsearch 8.x và cổng thanh toán VNPay toàn quốc.",
          highlights: [
            "Cụm Kubernetes (k3s) tự động hóa CI/CD với Jenkins (GitHub webhook -> build -> DockerHub -> kubectl deploy).",
            "Cấu hình Prometheus và thiết kế dashboard Grafana chuyên sâu kết hợp Alertmanager cảnh báo độ trễ API, lỗi và nghẽn pool kết nối DB.",
            "Hệ thống tìm kiếm toàn văn Elasticsearch 8.x với bộ phân tích tiếng Việt tùy chỉnh và tự động gợi ý cho hơn 1.000+ sản phẩm thuốc.",
            "Bảo mật chuyên sâu với Rate Limiting tùy biến, xoay vòng JWT token, Redis cache, lưu trữ MinIO S3 và tích hợp VNPay cùng 2 đơn vị vận chuyển (GHN, ViettelPost).",
          ],
          techStack: ["k3s", "Jenkins", "Elasticsearch 8.x", "Redis", "MinIO", "Nginx", "Prometheus", "Grafana", "VNPay"],
          status: "In Production",
          featured: true,
        },
        {
          id: "rag-edu-chatbot",
          title: "Hệ thống Trợ lý RAG AI Chatbot Giáo dục HCMUTE",
          category: "AI & LLMOps",
          role: "Kỹ sư DevOps & LLMOps",
          period: "Tháng 02/2025 – Hiện tại",
          clientOrOrg: "Hợp đồng với HCMUTE",
          domain: "chatbot.hcmute.edu.vn",
          liveUrl: "https://chatbot.hcmute.edu.vn",
          description: "Nền tảng Retrieval-Augmented Generation (RAG) vận hành trên cụm máy chủ trường đại học (.edu.vn) với hệ thống quan sát toàn diện LangSmith.",
          highlights: [
            "Container hóa toàn bộ ứng dụng với Docker đảm bảo tính đồng nhất môi trường giữa dev, staging và prod.",
            "Quy trình CI/CD tự động trên GitLab CI tối ưu hóa luồng từ commit code đến triển khai.",
            "Nginx reverse proxy với SSL termination và điều hướng tải an toàn vào hạ tầng backend trường.",
            "Gia cố bảo mật với Rate Limiting, chống DoS và giám sát độ trễ RAG theo thời gian thực với LangSmith.",
          ],
          techStack: ["Docker", "GitLab CI", "LangSmith", "Python", "RAG", "Nginx", "FastAPI"],
          status: "In Production",
          featured: true,
        },
        {
          id: "dong-thap-cemetery",
          title: "Hệ thống GIS & Số hóa Nghĩa trang Liệt sĩ Tỉnh Đồng Tháp",
          category: "Gov & Spatial",
          role: "Kỹ sư DevOps",
          period: "Tháng 07/2024 – Tháng 03/2025",
          clientOrOrg: "Dự án Chính quyền Cấp Tỉnh (.gov.vn)",
          domain: "sohoanghiatranglietsi.dongthap.gov.vn",
          liveUrl: "http://sohoanghiatranglietsi.dongthap.gov.vn",
          description: "Nền tảng định vị không gian và số hóa hồ sơ liệt sĩ tích hợp dưới tên miền chính thức của chính quyền Việt Nam (.gov.vn).",
          highlights: [
            "Thiết lập GitHub Actions CI/CD với Self-hosted runner trên Linux VPS, tự động hóa triển khai Docker Compose + Nginx SSL.",
            "Cơ sở dữ liệu không gian PostgreSQL + PostGIS (250+ đỉnh, 500+ cạnh, hệ tọa độ WGS84 SRID 4326) phục vụ thuật toán tìm đường, Flyway migration và xác thực JWT RSA 2048-bit.",
            "Hệ thống tự động sao lưu dữ liệu hàng ngày lưu trữ 30 ngày và pipeline nhập dữ liệu cho 2.500+ hồ sơ mộ liệt sĩ.",
          ],
          techStack: ["PostGIS", "PostgreSQL", "GitHub Actions", "Docker Compose", "Nginx", "Flyway", "JWT RSA"],
          status: "Completed",
          featured: true,
        },
        {
          id: "vibe-hnindex-mcp",
          title: "vibe-hnindex — Máy chủ MCP Tri thức Codebase & Tìm kiếm Lai",
          category: "Open Source",
          role: "Tác giả sáng lập & Kỹ sư DevOps",
          period: "Tháng 04/2026 – Hiện tại",
          clientOrOrg: "Dự án Mã nguồn Mở Quốc tế",
          domain: "hnindex.cloud",
          liveUrl: "https://hnindex.cloud",
          githubUrl: "https://github.com/AndyAnh174",
          description: "Package xuất bản trên npm registry và máy chủ Model Context Protocol (MCP) cung cấp 22 công cụ cho các trợ lý AI coding (Claude Code, Cursor) kèm tài liệu Next.js 16.",
          highlights: [
            "Tìm kiếm lai kết hợp từ khóa (SQLite FTS5 + BM25) và ngữ nghĩa (Qdrant vector DB + Ollama embeddings) qua thuật toán Reciprocal Rank Fusion (RRF).",
            "Đánh chỉ mục song song với Node.js worker_threads (tăng tốc 3-4x) và cơ chế phát hiện thay đổi SHA-1 cho hơn 40+ ngôn ngữ lập trình.",
            "Ma trận CI/CD tự động trên GitHub Actions (Node 20/22/24) tự động xuất bản lên npm registry khi tạo tag release.",
          ],
          techStack: ["MCP Protocol", "TypeScript", "Node.js", "Qdrant", "SQLite FTS5", "GitHub Actions", "Next.js 16", "Vercel"],
          status: "Active",
          featured: false,
        },
        {
          id: "self-hosted-cloud",
          title: "Hạ tầng Đám mây Cá nhân Bare-Metal Tự Vận Hành",
          category: "Cloud & Bare-Metal",
          role: "Quản trị viên Hệ thống (System Admin)",
          period: "Tháng 10/2024 – Hiện tại",
          clientOrOrg: "Hạ tầng Máy chủ Tự đầu tư",
          domain: "server.andyanh.id.vn",
          liveUrl: "https://server.andyanh.id.vn",
          description: "Cụm máy chủ Bare-Metal vật lý tự vận hành với ảo hóa Proxmox VE và định tuyến phần cứng biên MikroTik RouterOS.",
          highlights: [
            "Dual Intel Xeon E5-2680 v4 (28 Cores / 56 Threads) cùng 196 GB ECC DDR4 RAM và ZFS Pool 4TB NVMe chạy Proxmox VE HA VMs/LXCs.",
            "Router MikroTik hEX (E50UG) đảm nhiệm định tuyến biên Edge, quay PPPoE, gán IP tĩnh và tường lửa phần cứng.",
            "Phân tách mạng VLAN đảm bảo cô lập 3 lớp nghiêm ngặt (Edge -> App -> Data) giữa các client đa người dùng và môi trường thử nghiệm.",
          ],
          techStack: ["Proxmox VE", "MikroTik RouterOS", "Dual Xeon E5-2680v4", "196GB RAM", "VLANs", "Linux", "ZFS"],
          status: "Active",
          featured: false,
        },
        {
          id: "din-ky-binh-duong",
          title: "Nền tảng Quản lý Chuỗi Nhà hàng & Khách sạn Dìn Ký Bình Dương",
          category: "Enterprise DevOps",
          role: "Kỹ sư DevOps",
          period: "Tháng 04/2025 – Tháng 11/2025",
          clientOrOrg: "Dự án Doanh nghiệp F&B",
          domain: "dinkybinhduong.vn",
          liveUrl: "https://dinkybinhduong.vn",
          description: "Nền tảng quản lý nhà hàng và khách sạn đa chi nhánh vận hành trên 3 cơ sở tại Bình Dương.",
          highlights: [
            "Pipeline GitLab CI/CD tự động triển khai Docker Compose + Nginx trên Linux VPS.",
            "Cơ sở dữ liệu PostgreSQL 15 với Alembic migration quản lý schema 20 bảng phục vụ 4 mảng nghiệp vụ (nhà hàng, khách sạn, sự kiện, tin tức).",
            "Cấu hình thông báo email mẫu HTML Jinja2 và hệ thống phân quyền RBAC phân cấp 14 phân hệ.",
          ],
          techStack: ["GitLab CI", "Docker Compose", "PostgreSQL 15", "Alembic", "Nginx", "Linux"],
          status: "Completed",
          featured: false,
        },
        {
          id: "in-phu-long-printing",
          title: "Nền tảng Đặt In Trực tuyến & Quản lý In Phú Long",
          category: "Enterprise DevOps",
          role: "Lập trình viên Full-Stack & DevOps",
          period: "Tháng 03/2025 – Tháng 07/2025",
          clientOrOrg: "Công ty In Phú Long",
          domain: "inphulong.com",
          liveUrl: "https://inphulong.com/",
          description: "Thiết kế và phát triển ứng dụng web Full-stack hiệu năng cao cùng hệ thống quản trị nội dung chuyên biệt cho dịch vụ in ấn thương mại.",
          highlights: [
            "Frontend (Next.js 14+): Giao diện chuẩn SEO, Server-Side Rendering (SSR) cho tốc độ tải trang tức thì và trải nghiệm mượt mà.",
            "Backend & API (FastAPI): API bất đồng bộ hiệu năng cao xử lý luồng đặt hàng và nghiệp vụ in ấn.",
            "Database & Tích hợp: Kiến trúc PostgreSQL kết hợp JSONB cho phép xuất bản bài viết linh hoạt và kết nối RESTful API toàn diện.",
          ],
          techStack: ["Next.js 14", "FastAPI", "PostgreSQL", "JSONB", "TypeScript", "Python", "REST API", "Docker"],
          status: "In Production",
          featured: false,
        },
        {
          id: "co-chan-nhan-ai",
          title: "Cổ Chân Nhân AI — Trợ lý Agentic Hybrid RAG & Knowledge Graph",
          category: "AI & LLMOps",
          role: "Tác giả sáng lập & Kỹ sư AI/DevOps",
          period: "2025 – Hiện tại",
          clientOrOrg: "Dự án AI Mã nguồn Mở",
          domain: "ccn.andyanh.id.vn",
          liveUrl: "https://ccn.andyanh.id.vn",
          githubUrl: "https://github.com/AndyAnh174/chatbot-cochannhan",
          description: "Hệ thống Agentic Hybrid RAG kết hợp Vector Search (Qdrant), Đồ thị tri thức (Neo4j với 6.800+ thực thể), Text-to-Cypher AI query engine, DeepSeek V4 Flash thinking mode và Remote MCP Server.",
          highlights: [
            "Truy xuất kép Agentic: Kết hợp Qdrant Vector DB (30.214 chunks, Qwen3-8B 4096 chiều) cùng Neo4j Knowledge Graph (6.800+ thực thể) và Voyage AI Reranker (rerank-2.5).",
            "Bộ chuyển đổi Text-to-Cypher: Tự động dịch câu hỏi ngôn ngữ tự nhiên sang truy vấn Neo4j Cypher kèm bộ lọc an toàn chỉ đọc (Read-Only Safety Sanitizer).",
            "Tư duy nhiều tầng & MCP: Mô hình DeepSeek V4 Flash chế độ suy luận chuyên sâu kết nối Remote MCP Server (SSE/HTTP) cho Claude Code, Cursor, Antigravity và Discord Bot.",
            "Hạ tầng & Message Broker: Kiến trúc Docker container với hàng đợi RabbitMQ 4, Redis semantic cache, MongoDB và Nginx SSE stream proxy.",
          ],
          techStack: ["DeepSeek V4", "Neo4j", "Qdrant", "FastAPI", "Next.js 16", "MCP Protocol", "RabbitMQ", "Redis", "Docker"],
          status: "In Production",
          featured: true,
        },
        {
          id: "cve-security-research",
          title: "Nghiên cứu An toàn Thông tin & Công bố Lỗ hổng Quốc tế (2 CVEs)",
          category: "Security & Research",
          role: "Chuyên viên Nghiên cứu Bảo mật",
          period: "Tháng 05/2026",
          clientOrOrg: "Cộng đồng Mã nguồn Mở Quốc tế",
          cveId: "CVE-2026-22706 / CVE-2026-47380",
          description: "Phát hiện và báo cáo chính thức các lỗ hổng bảo mật nghiêm trọng trên các nền tảng mã nguồn mở phổ biến toàn cầu.",
          highlights: [
            "CVE-2026-22706 (13/05/2026): Người phát hiện và báo cáo lỗ hổng cho Strapi Open-source CMS (Session Expiration & Token Revocation).",
            "CVE-2026-47380 (19/05/2026): Lỗ hổng dò quét tài khoản người dùng qua thời gian phản hồi (Timing Attack) trên NocoDB.",
            "Được ghi nhận chính thức trên Cơ sở dữ liệu Bảo mật GitHub Advisory và cổng thông tin toàn cầu CVE.org.",
          ],
          techStack: ["AppSec", "CVE Vulnerability Research", "Security Hardening", "Penetration Testing"],
          status: "Published CVE",
          featured: true,
        },
      ];
    }

    return [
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
    ];
  },

  // Default fallback reference
  get projects(): ProjectItem[] {
    return this.getProjects("en");
  },

  get workExperiences(): WorkExperienceItem[] {
    return this.getWorkExperiences("en");
  },
};
