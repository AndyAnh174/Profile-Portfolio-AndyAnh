# ⚡ AndyAnh174 — Cloud & DevOps Control Plane Portfolio

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.2-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Kubernetes-Production-326CE5?style=for-the-badge&logo=kubernetes&logoColor=white" alt="Kubernetes" />
  <img src="https://img.shields.io/badge/Proxmox_VE-Bare--Metal-E57000?style=for-the-badge&logo=proxmox&logoColor=white" alt="Proxmox VE" />
  <img src="https://img.shields.io/badge/Published_CVEs-2_Disclosed-EF4444?style=for-the-badge&logo=shield&logoColor=white" alt="CVEs" />
</p>

---

## 📌 1. Giới Thiệu (Overview)

Personal Portfolio và **Cloud Infrastructure Control Plane** của **Hồ Việt Anh (Andy Anh / @AndyAnh174)** — *Infrastructure & DevOps Engineer* và sinh viên chuyên ngành *Data Engineering* tại **Trường Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE)**.

Trang web được thiết kế theo phong cách **High-Tech SRE & Platform Control Plane**, mô phỏng bảng điều khiển giám sát hạ tầng thực tế với sơ đồ kiến trúc động, quy trình GitOps DAG tương tác, ma trận cụm máy chủ phân tán và CLI Terminal tích hợp tính năng gợi ý lệnh theo thời gian thực.

- 🌐 **Live Website**: [https://andyanh174.dev](https://andyanh174.dev)
- 🖼️ **Social OpenGraph Preview**: [https://andyanh174.dev/opengraph-image](https://andyanh174.dev/opengraph-image)
- 👨‍💻 **GitHub Profile**: [@AndyAnh174](https://github.com/AndyAnh174)
- 👔 **LinkedIn Profile**: [andyanh174](https://www.linkedin.com/in/andyanh174)

---

## ✨ 2. Tính Năng Nổi Bật (Key Features)

### 🚀 1. Interactive Architecture Visualizer
- Sơ đồ kiến trúc 4 tầng sống động (**Edge & Gateway** ➔ **Orchestration** ➔ **Enterprise Core** ➔ **Observability & Security**).
- Tương tác trực tiếp: Bấm vào từng node (MikroTik, Nginx, Kubernetes, Proxmox VE, Spring Boot, PostgreSQL, Prometheus, CrowdSec) để kiểm tra thông số vận hành và cấu hình phần cứng thời gian thực.

### 🔄 2. GitOps & CI/CD DAG Pipeline
- Mô phỏng quy trình tự động hóa phân phối phần mềm 5 giai đoạn: Commit & Lint (`GitHub Actions`), Bảo mật & Quét mã độc (`Trivy` & `CrowdSec`), Đóng gói đa kiến trúc (`Docker Buildx`), Triển khai Zero-Downtime Blue/Green (`Jenkins` & `Liquibase`), Giám sát Telemetry SRE (`Prometheus` & `LangSmith`).
- Terminal stream log ANSI động kèm bộ đo thời gian thực thi từng công đoạn.

### 🧩 3. Modular Systems Bento Grid
- **Kubernetes Pod Matrix**: Lưới 12 Pods trạng thái sáng đèn nhịp điệu.
- **Bare-Metal Proxmox Hypervisor**: Đồng hồ đo tải cụm **Dual Intel Xeon E5-2680 v4 (28C/56T)**, **196 GB ECC DDR4 RAM**, ZFS NVMe Pool và Gateway định tuyến MikroTik VLAN 10/20/30.
- **Blue/Green Switcher**: Nút gạt chuyển đổi lưu lượng thực tế giữa Green (Live) và Blue (Standby).
- **SRE Waveform**: Biểu đồ sóng độ trễ cụm Grafana P99 (11.8ms) và hệ thống cảnh báo Alertmanager qua Telegram/Slack.
- **Security Research Vault**: Đóng dấu công bố 2 lỗ hổng bảo mật quốc tế (`CVE-2026-22706` & `CVE-2026-47380`).

### ⌨️ 4. DevOps CLI Terminal Playground
- UNIX Control Shell hỗ trợ các lệnh: `kubectl get pods`, `proxmox status`, `cve`, `hcmute`, `banthuocsi`, `inphulong`, `cochannhan`, `mcp`, `projects`, `skills`, `bio`, `contact`, `help`, `clear`.
- **Real-Time Auto-Suggestions & Ghost Text**: Tự động hiển thị chữ gợi ý khi đang gõ và hỗ trợ phím **`Tab`** hoặc **`➔`** để hoàn tất lệnh.
- **Dropdown Suggestions Box**: Điều hướng bằng phím mũi tên `Up`/`Down` và nhấn `Enter` để thực thi nhanh.
- **Quick Command Pills**: Thanh nút bấm 1-click kích hoạt ngay các lệnh phổ biến.

### 📧 5. Direct SMTP Email Dispatch (Serverless)
- Gửi tin nhắn hợp tác / sự cố trực tiếp qua Gmail SMTP bằng `nodemailer` thông qua API Route Serverless (`/api/contact`) mà không cần lưu trữ database.
- Gửi email định dạng HTML Dark Control Plane sang trọng trực tiếp về hòm thư người nhận.

### 🖼️ 6. Dynamic OpenGraph & Twitter Cards
- Tự động sinh ảnh preview mạng xã hội kích thước chuẩn `1200 x 630 px` trên Edge Runtime với thông số SLA, chức danh và huy hiệu công nghệ.

---

## 🛠️ 3. Hệ Thống Công Nghệ (Tech Stack)

| Phân Vùng | Công Nghệ Sử Dụng |
|---|---|
| **Core Framework** | Next.js 16 (App Router, Turbopack), React 19, TypeScript 5.9 |
| **Styling & UI** | Tailwind CSS v4, Vanilla CSS Design System, Framer Motion, WebGL Silk Waves |
| **Icons System** | `react-icons` (Simple Icons `si`, FontAwesome 6 `fa6`, Tabler `tb`) |
| **Hạ tầng & Ảo hóa** | Bare-Metal Proxmox VE, MikroTik RouterOS (hEX E50UG), Linux (Debian/Ubuntu) |
| **Điều phối & Container** | Kubernetes (k3s/K8s), Docker, Portainer |
| **CI/CD & GitOps** | Jenkins (Blue/Green Deployment), GitHub Actions (Self-hosted), GitLab CI, Liquibase |
| **Observability & SRE** | Prometheus, Grafana, Alertmanager, Loki, ELK Stack, LangSmith (LLMOps) |
| **Bảo Mật & IAM** | CrowdSec IPS, Keycloak SSO (OAuth2/OIDC), ClamAV Antivirus, Restic Backups |
| **Backend & Database** | Java Spring Boot 3.5 (ZGC), FastAPI, PostgreSQL 17/PostGIS, Elasticsearch 8.x, Redis 7, RabbitMQ, Neo4j, Qdrant |
| **Email Protocol** | Nodemailer (Gmail SMTP SSL/TLS) |

---

## 📂 4. Cấu Trúc Dự Án (Project Structure)

```text
profile/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # API Route gửi email qua SMTP
│   ├── opengraph-image.tsx       # Dynamic OpenGraph Image generator (Edge)
│   ├── twitter-image.tsx         # Dynamic Twitter Card Image generator
│   ├── globals.css               # Global styles & Tailwind CSS v4 tokens
│   ├── layout.tsx                # Root layout & SEO Metadata
│   └── page.tsx                  # Trang chủ Control Plane
├── components/
│   ├── ui/                       # Atomic UI (Silk Waves, Marquee, Beam, etc.)
│   ├── hud-header.tsx            # Floating HUD Navigation Bar
│   ├── hero-section.tsx          # Split Hero với CLI quick-bar & Marquee
│   ├── infrastructure-visualizer.tsx # Sơ đồ kiến trúc 4 tầng tương tác
│   ├── pipeline-section.tsx      # Quy trình GitOps DAG CI/CD Visualizer
│   ├── skills-bento.tsx          # Ma trận Bento Grid 6 Pods công nghệ
│   ├── experience-section.tsx    # Dòng thời gian kinh nghiệm & học vấn
│   ├── projects-section.tsx      # Danh mục 10 dự án sản phẩm thực tế
│   ├── terminal-playground.tsx   # DevOps CLI Terminal với gợi ý thời gian thực
│   └── footer-section.tsx        # Incident Dispatch Form & Tọa độ liên hệ
├── lib/
│   ├── profile-data.ts           # Dữ liệu trích xuất từ CV (Projects, Experience, Skills)
│   └── utils.ts                  # Helper functions
├── .env.local                    # Cấu hình biến môi trường & SMTP credentials
├── package.json
└── README.md
```

---

## 🚀 5. Hướng Dẫn Cài Đặt & Chạy Cục Bộ (Local Setup)

### 1. Clone mã nguồn:
```bash
git clone https://github.com/AndyAnh174/profile.git
cd profile
```

### 2. Cài đặt các gói phụ thuộc (Dependencies):
```bash
pnpm install
```

### 3. Cấu hình biến môi trường (`.env.local`):
Tạo file `.env.local` ở thư mục gốc và thêm các cấu hình sau:
```env
REACTBITS_LICENSE_KEY=reactbits_R8FDfAKn3v2eRV8iQeTASA

# Gmail SMTP Credentials for Incident Dispatch Form
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=hovietanh147@gmail.com
SMTP_PASS=your_gmail_app_password_here
CONTACT_RECEIVER_EMAIL=hovietanh147@gmail.com
```

### 4. Khởi động máy chủ phát triển (Dev Server):
```bash
pnpm dev
```
Mở trình duyệt và truy cập: **`http://localhost:3000`**.

### 5. Kiểm tra kiểu dữ liệu & Biên dịch Production:
```bash
# Kiểm tra Typecheck
pnpm run typecheck

# Build Production
pnpm run build

# Chạy bản Build Production
pnpm start
```

---

## 💼 6. Các Dự Án Vận Hành Tiêu Biểu (Featured Case Studies)

1. **HCMUTE ERP Platform** (`beta.hcmute.edu.vn`): Java Spring Boot 3.5, 14 dịch vụ Docker, mạng cô lập 3 lớp, Jenkins Blue/Green deployment, Prometheus & Grafana.
2. **Pharma B2B E-Commerce** (`banthuocsi.vn`): Kubernetes k3s bare-metal, Elasticsearch 8.x tiếng Việt, VNPay & giao hàng tự động GHN/ViettelPost.
3. **Cổ Chân Nhân AI** (`ccn.andyanh.id.vn`): Agentic Hybrid RAG, Neo4j Graph DB (6,800+ nodes), Qdrant Vector DB, Text-to-Cypher, DeepSeek V4 Thinking Mode & Remote MCP Server.
4. **In Phú Long** (`inphulong.com`): Next.js 14 SSR, FastAPI RESTful API, PostgreSQL JSONB.
5. **vibe-hnindex MCP Server** (`hnindex.cloud`): Gói npm và máy chủ MCP 22 công cụ cho Claude Code, Cursor, Antigravity.
6. **Nghĩa trang Liệt sĩ Đồng Tháp GIS** (`sohoanghiatranglietsi.dongthap.gov.vn`): Tọa độ không gian PostGIS, SRID 4326, Flyway, JWT RSA, tên miền chính phủ `.gov.vn`.
7. **Bare-Metal Cloud Infrastructure** (`server.andyanh.id.vn`): Cụm máy chủ Proxmox VE Dual Xeon E5-2680 v4 (28C/56T), 196GB RAM, định tuyến MikroTik RouterOS.
8. **Bảo mật & Công bố Lỗ hổng**: Đồng tác giả báo cáo và xác nhận 2 CVE quốc tế:
   - **`CVE-2026-22706`**: Strapi Open-source CMS Session Expiration & Token Revocation.
   - **`CVE-2026-47380`**: NocoDB User Enumeration via Sign-In Timing.

---

## 📬 7. Thông Tin Liên Hệ (Contact & Coordinates)

- **Họ và tên**: Hồ Việt Anh (Andy Anh)
- **Email**: [hovietanh147@gmail.com](mailto:hovietanh147@gmail.com)
- **Điện thoại**: [+84 949 000 030](tel:+84949000030)
- **LinkedIn**: [https://www.linkedin.com/in/andyanh174](https://www.linkedin.com/in/andyanh174)
- **GitHub**: [https://github.com/AndyAnh174](https://github.com/AndyAnh174)
- **GitLab**: [https://gitlab.com/AndyAnh174](https://gitlab.com/AndyAnh174)
- **Câu lạc bộ**: [HCM UTE RTIC Club](https://www.facebook.com/hcmute.rtic/)

---

<p align="center">
  Designed & Engineered with ❤️ by <b>Andy Anh</b> © 2026.
</p>
