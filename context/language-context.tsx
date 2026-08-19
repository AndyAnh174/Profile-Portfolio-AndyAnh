"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { LanguageTransitionOverlay } from "@/components/ui/language-transition-overlay";

export type Locale = "en" | "vi";

export interface Translations {
  // HUD Header
  hud: {
    sysNominal: string;
    sla: string;
    pipeline: string;
    architecture: string;
    experience: string;
    projects: string;
    cli: string;
    search: string;
    connect: string;
  };

  // Hero Section
  hero: {
    badge: string;
    role: string;
    subRole: string;
    university: string;
    description: string;
    ctaPipeline: string;
    ctaArchitecture: string;
    ctaTerminal: string;
    curlHelp: string;
    uptimeBadge: string;
    coresBadge: string;
    deploymentsBadge: string;
    cveBadge: string;
    marqueeTitle: string;
  };

  // Pipeline Section
  pipeline: {
    badge: string;
    title: string;
    description: string;
    stages: {
      commit: { title: string; desc: string };
      security: { title: string; desc: string };
      build: { title: string; desc: string };
      deploy: { title: string; desc: string };
      monitor: { title: string; desc: string };
    };
    logsTab: string;
    manifestTab: string;
    metricsTab: string;
  };

  // Bento Architecture
  bento: {
    badge: string;
    title: string;
    description: string;
    k8sTitle: string;
    k8sSubtitle: string;
    k8sDesc: string;
    podMatrixTitle: string;
    podReady: string;
    proxmoxTitle: string;
    proxmoxDesc: string;
    cicdTitle: string;
    cicdDesc: string;
    canarySplit: string;
    telemetryTitle: string;
    telemetryDesc: string;
    cveTitle: string;
    cveDesc: string;
    backendTitle: string;
    backendDesc: string;
  };

  // Projects Section
  projects: {
    badge: string;
    title: string;
    description: string;
    filterAll: string;
    filterEnterprise: string;
    filterAI: string;
    filterSecurity: string;
    filterSpatial: string;
    filterCloud: string;
    viewLive: string;
    viewSource: string;
  };

  // Experience Section
  experience: {
    badge: string;
    title: string;
    description: string;
    workTitle: string;
    educationTitle: string;
    leadershipTitle: string;
  };

  // Terminal
  terminal: {
    badge: string;
    title: string;
    description: string;
    hint: string;
    suggestionsTitle: string;
    popularPillsTitle: string;
  };

  // Footer / Incident Form
  footer: {
    badge: string;
    title: string;
    subtitle: string;
    senderName: string;
    senderEmail: string;
    priority: string;
    priorityNormal: string;
    priorityHigh: string;
    priorityUrgent: string;
    message: string;
    submit: string;
    sending: string;
    successMsg: string;
    errorMsg: string;
    coordinatesTitle: string;
    rights: string;
  };

  // Command Palette
  palette: {
    placeholder: string;
    noResults: string;
    navigate: string;
    select: string;
    close: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  en: {
    hud: {
      sysNominal: "SYS NOMINAL",
      sla: "SLA",
      pipeline: "Pipeline",
      architecture: "Architecture",
      experience: "Experience",
      projects: "Projects",
      cli: "CLI",
      search: "Search",
      connect: "Connect",
    },
    hero: {
      badge: "PRODUCTION CONTROL PLANE • PLATFORM SRE",
      role: "Infrastructure & DevOps Engineer",
      subRole: "Bare-Metal • Kubernetes • Jenkins Blue/Green • SecOps",
      university: "Ho Chi Minh City University of Technology and Education (HCMUTE)",
      description:
        "Architecting resilient multi-tier cloud and bare-metal platforms with Proxmox VE (Dual Xeon E5-2680v4 • 196GB RAM), Kubernetes (14+ container services), Jenkins Blue/Green zero-downtime deployments, LLMOps tracing, and security vulnerability research (2 Published CVEs).",
      ctaPipeline: "GitOps DAG Pipeline",
      ctaArchitecture: "System Architecture",
      ctaTerminal: "DevOps Terminal",
      curlHelp: "Execute in your terminal:",
      uptimeBadge: "SLA Uptime",
      coresBadge: "Bare-Metal Cores",
      deploymentsBadge: "CI/CD Deploys",
      cveBadge: "Disclosed CVEs",
      marqueeTitle: "ENTERPRISE PROTOCOLS & DISTRIBUTED TOOLCHAIN",
    },
    pipeline: {
      badge: "GITOPS & CI/CD AUTOMATION ENGINE",
      title: "Interactive GitOps DAG Pipeline Visualizer",
      description:
        "End-to-end automated delivery pipeline orchestrating container multi-arch builds, security vulnerability scanning, Blue/Green zero-downtime routing, and live telemetry observability.",
      stages: {
        commit: {
          title: "1. Commit & Lint",
          desc: "Triggers on Git push with ESLint, Spotless Java & SonarQube static analysis.",
        },
        security: {
          title: "2. Security & SAST",
          desc: "Trivy vulnerability container image scanning & CrowdSec IPS policy verification.",
        },
        build: {
          title: "3. Multi-Arch Build",
          desc: "Docker Buildx multi-arch compilation (linux/amd64) pushed to private registry.",
        },
        deploy: {
          title: "4. Blue/Green Deploy",
          desc: "Zero-downtime hot-swap deployment with Liquibase migrations & Nginx switch.",
        },
        monitor: {
          title: "5. SRE Telemetry",
          desc: "Prometheus scraping, Grafana alerting & LangSmith LLMOps trace collection.",
        },
      },
      logsTab: "Live Pipeline Execution Logs",
      manifestTab: "Kubernetes Manifest (YAML)",
      metricsTab: "SRE Telemetry & SLA Metrics",
    },
    bento: {
      badge: "ENTERPRISE TECH STACK & ARCHITECTURE",
      title: "Technical Skills & Architecture Matrix",
      description:
        "Production capabilities across Bare-Metal provisioning, Kubernetes cluster orchestration, Jenkins Blue/Green automation, LLMOps observability, and security hardening.",
      k8sTitle: "Kubernetes & Container Orchestration",
      k8sSubtitle: "Container Mesh & Workloads",
      k8sDesc:
        "Containerizing 14+ services with Docker across a 3-tier isolated network (edge → app → data) and managing Kubernetes (K8s / k3s) clusters with HPA autoscaling and zero-downtime rolling updates.",
      podMatrixTitle: "Cluster Pod Matrix (Click any pod for kubectl describe)",
      podReady: "12/12 READY (100% HEALTHY)",
      proxmoxTitle: "Bare-Metal & Networking",
      proxmoxDesc:
        "On-premise bare-metal server provisioning, high-availability Proxmox virtualization, MikroTik RouterOS edge routing, and isolated VLAN segmentation.",
      cicdTitle: "CI/CD & Traffic Routing",
      cicdDesc:
        "Jenkins pipelines with Blue/Green hot-swap deployment and live simulated Canary traffic distribution slider.",
      canarySplit: "Canary Traffic Split",
      telemetryTitle: "Observability & Tracing",
      telemetryDesc:
        "Prometheus metrics, Grafana dashboards, Loki/ELK log aggregation, Telegram/Slack Alertmanager, and LangSmith LLMOps tracing.",
      cveTitle: "Security Hardening",
      cveDesc:
        "CrowdSec intrusion prevention, Keycloak SSO/OAuth2, ClamAV antivirus file scanning, Restic backups, and security vulnerability research.",
      backendTitle: "Backend & Search DB",
      backendDesc:
        "Java Spring Boot 3.5 with ZGC, Elasticsearch 8.x Vietnamese analyzer, PostgreSQL 17/PostGIS, Redis 7, RabbitMQ, and Model Context Protocol (MCP) server development.",
    },
    projects: {
      badge: "PRODUCTION CASE STUDIES & ARCHITECTURE",
      title: "Featured Engineering Projects",
      description:
        "Real-world enterprise systems, high-availability web platforms, AI hybrid RAG engines, spatial GIS, and published security vulnerability disclosures.",
      filterAll: "All Projects",
      filterEnterprise: "Enterprise DevOps",
      filterAI: "AI & LLMOps",
      filterSecurity: "Security & CVEs",
      filterSpatial: "Gov & Spatial",
      filterCloud: "Cloud & Bare-Metal",
      viewLive: "Visit Live",
      viewSource: "Source Code",
    },
    experience: {
      badge: "CAREER TRACK RECORD & LEADERSHIP",
      title: "Work Experience & Education",
      description:
        "Operational history managing high-load university portals, commercial client deployments, research club leadership, and university academic background.",
      workTitle: "Professional Experience",
      educationTitle: "Academic Education",
      leadershipTitle: "Leadership & Community",
    },
    terminal: {
      badge: "UNIX INTERACTION & REAL-TIME CLI",
      title: "Interactive DevOps CLI Terminal",
      description:
        "Inspect live server metrics, query Kubernetes pods, verify published CVE disclosures, and explore full-stack capabilities with real-time autocompletion.",
      hint: "Tip: Press Tab or ➔ to autocomplete, ↑/↓ to navigate suggestions, or type 'help' for full command list.",
      suggestionsTitle: "Suggested Commands",
      popularPillsTitle: "Quick Execution",
    },
    footer: {
      badge: "INCIDENT DISPATCH & CONTACT BRIDGE",
      title: "Let's Build Scalable Infrastructure Together",
      subtitle:
        "Open for Infrastructure, DevOps, Platform Engineering, Cloud Solutions, and Full-Stack Architecture collaborations.",
      senderName: "Your Name / Organization",
      senderEmail: "Your Work Email",
      priority: "Inquiry Priority",
      priorityNormal: "Normal Inquiry",
      priorityHigh: "High Priority (Hiring / Project)",
      priorityUrgent: "Urgent (System Incident)",
      message: "Your Message / Project Requirements",
      submit: "Transmit Dispatch to Andy Anh",
      sending: "Transmitting via SMTP Relay...",
      successMsg: "Message transmitted successfully! I will get back to you shortly.",
      errorMsg: "Transmission failed. Please reach me directly at hovietanh147@gmail.com.",
      coordinatesTitle: "Direct Developer Coordinates",
      rights: "Designed & Engineered with precision by Andy Anh.",
    },
    palette: {
      placeholder: "Search projects, navigation, terminal commands, contacts...",
      noResults: "No matching commands or projects found.",
      navigate: "Navigate",
      select: "Select",
      close: "Close",
    },
  },

  vi: {
    hud: {
      sysNominal: "HỆ THỐNG BÌNH THƯỜNG",
      sla: "SLA",
      pipeline: "Pipeline",
      architecture: "Kiến trúc",
      experience: "Kinh nghiệm",
      projects: "Dự án",
      cli: "Terminal",
      search: "Tìm kiếm",
      connect: "Liên hệ",
    },
    hero: {
      badge: "TRUNG TÂM ĐIỀU KHIỂN HẠ TẦNG • PLATFORM SRE",
      role: "Kỹ sư Hạ tầng & DevOps",
      subRole: "Bare-Metal • Kubernetes • Jenkins Blue/Green • SecOps",
      university: "Trường Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE)",
      description:
        "Kiến tạo hệ thống hạ tầng phân tán Bare-Metal và Đám mây với Proxmox VE (Dual Xeon E5-2680v4 • 196GB RAM), điều phối Kubernetes (14+ dịch vụ container), tự động hóa triển khai không gián đoạn Jenkins Blue/Green, giám sát LLMOps và công bố lỗ hổng bảo mật quốc tế (2 CVEs).",
      ctaPipeline: "Quy trình GitOps DAG",
      ctaArchitecture: "Kiến trúc Hạ tầng",
      ctaTerminal: "DevOps Terminal",
      curlHelp: "Chạy trực tiếp trên terminal của bạn:",
      uptimeBadge: "Thời gian Uptime SLA",
      coresBadge: "Số Cores Bare-Metal",
      deploymentsBadge: "Lượt Deploy CI/CD",
      cveBadge: "CVEs Công Bố",
      marqueeTitle: "GIAO THỨC DOANH NGHIỆP & CÔNG CỤ HẠ TẦNG PHÂN TÁN",
    },
    pipeline: {
      badge: "CÔNG CỤ TỰ ĐỘNG HÓA GITOPS & CI/CD",
      title: "Mô phỏng Trực quan Quy trình GitOps DAG Pipeline",
      description:
        "Quy trình phân phối phần mềm tự động từ đầu đến cuối: đóng gói container đa kiến trúc, quét lỗ hổng bảo mật, định tuyến Blue/Green không gián đoạn và đo lường giám sát SRE thời gian thực.",
      stages: {
        commit: {
          title: "1. Commit & Lint",
          desc: "Kích hoạt khi push mã nguồn với ESLint, Spotless Java & SonarQube phân tích tĩnh.",
        },
        security: {
          title: "2. Bảo Mật & SAST",
          desc: "Quét lỗ hổng image container bằng Trivy & kiểm tra chính sách bảo vệ CrowdSec IPS.",
        },
        build: {
          title: "3. Đóng Gói Đa Nền Tảng",
          desc: "Docker Buildx biên dịch đa kiến trúc (linux/amd64) và đẩy lên Docker Registry riêng.",
        },
        deploy: {
          title: "4. Deploy Blue/Green",
          desc: "Triển khai hot-swap không gián đoạn dịch vụ với Liquibase DB migrations & Nginx switch.",
        },
        monitor: {
          title: "5. Giám Sát SRE",
          desc: "Thu thập số liệu Prometheus, cảnh báo Grafana & thu thập vết suy luận LangSmith LLMOps.",
        },
      },
      logsTab: "Nhật Ký Thực Thi Trực Tiếp",
      manifestTab: "Cấu Hình Kubernetes (YAML)",
      metricsTab: "Chỉ Số Telemetry & SLA SRE",
    },
    bento: {
      badge: "MA TRẬN KỸ NĂNG & KIẾN TRÚC DOANH NGHIỆP",
      title: "Ma Trận Kỹ Năng Kỹ Thuật & Kiến Trúc",
      description:
        "Năng lực vận hành thực tế trên máy chủ Bare-Metal, điều phối cụm Kubernetes, tự động hóa Jenkins Blue/Green, giám sát LLMOps và gia cố an ninh mạng.",
      k8sTitle: "Kubernetes & Điều Phối Container",
      k8sSubtitle: "Mạng Lưới Container & Tác Vụ",
      k8sDesc:
        "Đóng gói 14+ dịch vụ với Docker trên mạng cô lập 3 lớp (edge → app → data) và quản trị cụm Kubernetes (K8s / k3s) với tự động co giãn HPA và cập nhật rolling không gián đoạn.",
      podMatrixTitle: "Ma Trận Pods Cụm K8s (Bấm vào pod để xem kubectl describe)",
      podReady: "12/12 READY (100% HOẠT ĐỘNG TỐT)",
      proxmoxTitle: "Máy Chủ Vật Lý & Định Tuyến Mạng",
      proxmoxDesc:
        "Thiết lập máy chủ vật lý on-premise, ảo hóa Proxmox tính sẵn sàng cao, định tuyến biên MikroTik RouterOS và phân tách mạng VLAN riêng biệt.",
      cicdTitle: "CI/CD & Định Tuyến Lưu Lượng",
      cicdDesc:
        "Pipeline Jenkins triển khai hot-swap Blue/Green cùng thanh điều phối phân bổ tải Canary trực tiếp.",
      canarySplit: "Phân Bổ Tải Canary",
      telemetryTitle: "Giám Sát & Truy Vết Hệ Thống",
      telemetryDesc:
        "Chỉ số Prometheus, bảng điều khiển Grafana, gom log Loki/ELK, cảnh báo Alertmanager qua Telegram/Slack và truy vết LLMOps LangSmith.",
      cveTitle: "Gia Cố Bảo Mật & Công Bố CVE",
      cveDesc:
        "Hệ thống chống xâm nhập CrowdSec IPS, Keycloak SSO/OAuth2, quét virus ClamAV, sao lưu Restic và nghiên cứu phát hiện lỗ hổng phần mềm mở.",
      backendTitle: "Hệ Thống Backend & Tìm Kiếm",
      backendDesc:
        "Java Spring Boot 3.5 với bộ thu gom rác ZGC, máy chủ tìm kiếm Elasticsearch 8.x tiếng Việt, PostgreSQL 17/PostGIS, Redis 7, RabbitMQ và phát triển máy chủ giao thức MCP.",
    },
    projects: {
      badge: "CÔNG TRÌNH THỰC TẾ & KIẾN TRÚC HỆ THỐNG",
      title: "Danh Mục Dự Án Sản Phẩm Tiêu Biểu",
      description:
        "Các hệ thống doanh nghiệp thực tế, cổng thông tin trường đại học, trợ lý AI Hybrid RAG, GIS không gian và các lỗ hổng bảo mật quốc tế đã công bố.",
      filterAll: "Tất Cả Dự Án",
      filterEnterprise: "Doanh Nghiệp & DevOps",
      filterAI: "AI & LLMOps",
      filterSecurity: "Bảo Mật & CVEs",
      filterSpatial: "Chính Phủ & GIS",
      filterCloud: "Đám Mây & Bare-Metal",
      viewLive: "Xem Trực Tiếp",
      viewSource: "Mã Nguồn",
    },
    experience: {
      badge: "QUÁ TRÌNH LÀM VIỆC & LÃNH ĐẠO",
      title: "Kinh Nghiệm Làm Việc & Học Vấn",
      description:
        "Lịch sử vận hành hệ thống cổng thông tin trường đại học tải cao, các dự án triển khai cho khách hàng, vai trò chủ nhiệm CLB học thuật và nền tảng kỹ sư dữ liệu.",
      workTitle: "Kinh Nghiệm Thực Tế",
      educationTitle: "Học Vấn & Bằng Cấp",
      leadershipTitle: "Lãnh Đạo & Cộng Đồng",
    },
    terminal: {
      badge: "TƯƠNG TÁC UNIX & TERMINAL THỜI GIAN THỰC",
      title: "Bàn Điều Khiển CLI DevOps Trực Tuyến",
      description:
        "Kiểm tra chỉ số máy chủ, truy vấn Pods Kubernetes, xem chi tiết công bố CVE và khám phá toàn bộ năng lực với tính năng tự động gợi ý lệnh thông minh.",
      hint: "Mẹo: Nhấn phím Tab hoặc ➔ để hoàn tất lệnh, ↑/↓ để chọn gợi ý, hoặc gõ 'help' để xem toàn bộ danh sách lệnh.",
      suggestionsTitle: "Lệnh Gợi Ý",
      popularPillsTitle: "Chạy Nhanh 1-Click",
    },
    footer: {
      badge: "GỬI YÊU CẦU & KẾT NỐI HỢP TÁC",
      title: "Cùng Nhau Xây Dựng Hệ Thống Hạ Tầng Vững Chắc",
      subtitle:
        "Sẵn sàng hợp tác cho các vị trí Infrastructure, DevOps, Platform Engineering, Giải pháp Điện toán đám mây và Kiến trúc Full-Stack.",
      senderName: "Họ tên của bạn / Tổ chức",
      senderEmail: "Địa chỉ Email công việc",
      priority: "Mức độ Ưu tiên",
      priorityNormal: "Liên hệ Thông thường",
      priorityHigh: "Ưu tiên Cao (Tuyển dụng / Dự án)",
      priorityUrgent: "Khẩn cấp (Sự cố Hạ tầng)",
      message: "Nội dung Tin nhắn / Yêu cầu Kỹ thuật",
      submit: "Gửi Tin Nhắn Đến Andy Anh",
      sending: "Đang chuyển tiếp qua SMTP Relay...",
      successMsg: "Đã gửi tin nhắn thành công! Mình sẽ phản hồi bạn trong thời gian sớm nhất.",
      errorMsg: "Gửi không thành công. Bạn vui lòng liên hệ trực tiếp qua hovietanh147@gmail.com nhé.",
      coordinatesTitle: "Tọa Độ Liên Hệ Trực Tiếp",
      rights: "Thiết kế & Lập trình chuẩn xác bởi Andy Anh.",
    },
    palette: {
      placeholder: "Tìm kiếm dự án, điều hướng, lệnh terminal, thông tin liên hệ...",
      noResults: "Không tìm thấy kết quả hoặc dự án phù hợp.",
      navigate: "Điều hướng",
      select: "Chọn",
      close: "Đóng",
    },
  },
};

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [isSwitching, setIsSwitching] = useState(false);
  const [targetLocale, setTargetLocale] = useState<Locale | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("portfolio_lang") as Locale | null;
    if (saved && (saved === "en" || saved === "vi")) {
      setLocaleState(saved);
    }
  }, []);

  const triggerSwitchAnimation = (newLocale: Locale) => {
    setTargetLocale(newLocale);
    setIsSwitching(true);
    setLocaleState(newLocale);
    localStorage.setItem("portfolio_lang", newLocale);

    setTimeout(() => {
      setIsSwitching(false);
    }, 950);
  };

  const setLocale = (newLocale: Locale) => {
    if (newLocale === locale) return;
    triggerSwitchAnimation(newLocale);
  };

  const toggleLocale = () => {
    const next = locale === "vi" ? "en" : "vi";
    triggerSwitchAnimation(next);
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: TRANSLATIONS[locale],
      }}
    >
      {children}
      <LanguageTransitionOverlay
        isSwitching={isSwitching}
        targetLocale={targetLocale}
      />
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
