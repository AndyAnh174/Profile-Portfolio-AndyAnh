"use client";

import React, { useState, useEffect, useRef } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import {
  FaMagnifyingGlass,
  FaTerminal,
  FaServer,
  FaGlobe,
  FaEnvelope,
  FaPhone,
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaMicrochip,
  FaShieldHalved,
  FaCodeBranch,
  FaLinkedin,
} from "react-icons/fa6";
import {
  SiKubernetes,
  SiProxmox,
  SiGithub,
} from "react-icons/si";

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal?: () => void;
}

interface PaletteItem {
  id: string;
  category: "Navigation" | "Projects" | "Terminal Commands" | "Contact Coordinates";
  title: string;
  subtitle?: string;
  icon: React.ElementType;
  iconColor?: string;
  action: () => void;
  badge?: string;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenTerminal,
}: CommandPaletteProps) {
  const { t, locale, toggleLocale } = useLanguage();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Handle global Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const allItems: PaletteItem[] = [
    // Language Toggle
    {
      id: "action-lang",
      category: "Navigation",
      title: locale === "vi" ? "Chuyển sang Tiếng Anh (English)" : "Switch to Vietnamese (Tiếng Việt)",
      subtitle: locale === "vi" ? "Switch interface language to English" : "Chuyển đổi ngôn ngữ hiển thị sang Tiếng Việt",
      icon: FaGlobe,
      iconColor: "#06B6D4",
      action: () => {
        toggleLocale();
        onClose();
      },
      badge: locale === "vi" ? "🇬🇧 EN" : "🇻🇳 VI",
    },

    // Navigation
    {
      id: "nav-pipeline",
      category: "Navigation",
      title: "CI/CD & GitOps DAG Pipeline",
      subtitle: "View 5-stage automated delivery workflow",
      icon: FaCodeBranch,
      iconColor: "#10B981",
      action: () => scrollTo("pipeline"),
    },
    {
      id: "nav-architecture",
      category: "Navigation",
      title: "Cloud & Systems Architecture",
      subtitle: "Inspect Proxmox VE, K8s Pod Matrix & SRE Telemetry",
      icon: FaServer,
      iconColor: "#38BDF8",
      action: () => scrollTo("skills"),
    },
    {
      id: "nav-projects",
      category: "Navigation",
      title: "Featured Engineering Projects",
      subtitle: "Explore 10 production platforms & case studies",
      icon: FaGlobe,
      iconColor: "#F59E0B",
      action: () => scrollTo("projects"),
    },
    {
      id: "nav-experience",
      category: "Navigation",
      title: "Career Track Record & HCMUTE",
      subtitle: "View university platform operations & roles",
      icon: FaMicrochip,
      iconColor: "#8B5CF6",
      action: () => scrollTo("experience"),
    },
    {
      id: "nav-terminal",
      category: "Navigation",
      title: "DevOps CLI Terminal",
      subtitle: "Launch interactive UNIX command shell",
      icon: FaTerminal,
      iconColor: "#10B981",
      action: () => {
        onClose();
        if (onOpenTerminal) onOpenTerminal();
        else scrollTo("terminal");
      },
    },

    // Projects
    ...PROFILE_DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      category: "Projects" as const,
      title: p.title,
      subtitle: `${p.role} • ${p.clientOrOrg} (${p.category})`,
      icon: p.category === "Security & Research" ? FaShieldHalved : FaGlobe,
      iconColor: p.category === "Security & Research" ? "#EF4444" : "#10B981",
      action: () => {
        if (p.liveUrl) {
          window.open(p.liveUrl, "_blank");
        } else {
          scrollTo("projects");
        }
      },
      badge: p.domain || "View Case",
    })),

    // CLI Quick Actions
    {
      id: "cli-k8s",
      category: "Terminal Commands",
      title: "kubectl get pods",
      subtitle: "Inspect active production Kubernetes & k3s pods",
      icon: SiKubernetes,
      iconColor: "#326CE5",
      action: () => {
        scrollTo("terminal");
      },
      badge: "K8s",
    },
    {
      id: "cli-pve",
      category: "Terminal Commands",
      title: "proxmox status",
      subtitle: "Query Dual Xeon E5-2680v4 • 196GB RAM bare-metal health",
      icon: SiProxmox,
      iconColor: "#E57000",
      action: () => {
        scrollTo("terminal");
      },
      badge: "Bare-Metal",
    },
    {
      id: "cli-cve",
      category: "Terminal Commands",
      title: "cve disclosures",
      subtitle: "Inspect CVE-2026-22706 & CVE-2026-47380 security advisories",
      icon: FaShieldHalved,
      iconColor: "#EF4444",
      action: () => {
        scrollTo("terminal");
      },
      badge: "AppSec",
    },

    // Contact Coordinates
    {
      id: "contact-email",
      category: "Contact Coordinates",
      title: "Copy Email Address",
      subtitle: PROFILE_DATA.personal.email,
      icon: FaEnvelope,
      iconColor: "#10B981",
      action: () => copyText(PROFILE_DATA.personal.email, "contact-email"),
      badge: copiedId === "contact-email" ? "Copied!" : "Copy",
    },
    {
      id: "contact-phone",
      category: "Contact Coordinates",
      title: "Call / Copy Phone Number",
      subtitle: PROFILE_DATA.personal.phone,
      icon: FaPhone,
      iconColor: "#38BDF8",
      action: () => copyText(PROFILE_DATA.personal.phone, "contact-phone"),
      badge: copiedId === "contact-phone" ? "Copied!" : "Copy",
    },
    {
      id: "contact-linkedin",
      category: "Contact Coordinates",
      title: "Open LinkedIn Profile",
      subtitle: PROFILE_DATA.personal.socials.linkedin,
      icon: FaLinkedin,
      iconColor: "#0A66C2",
      action: () => window.open(PROFILE_DATA.personal.socials.linkedin, "_blank"),
      badge: "External",
    },
    {
      id: "contact-github",
      category: "Contact Coordinates",
      title: "Open GitHub Profile",
      subtitle: PROFILE_DATA.personal.socials.github,
      icon: SiGithub,
      iconColor: "#E2E8F0",
      action: () => window.open(PROFILE_DATA.personal.socials.github, "_blank"),
      badge: "External",
    },
  ];

  const filteredItems = query
    ? allItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle?.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : prev - 1
      );
    } else if (e.key === "Enter" && filteredItems.length > 0) {
      e.preventDefault();
      filteredItems[selectedIndex].action();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Palette Container */}
      <div
        className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/10 bg-slate-950/95 shadow-2xl overflow-hidden font-sans backdrop-blur-2xl flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08] bg-black/40">
          <FaMagnifyingGlass className="h-4 w-4 text-emerald-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t.palette.placeholder}
            className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none font-mono"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono text-zinc-400">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-2.5 space-y-1 divide-y divide-white/[0.04]">
          {filteredItems.length === 0 ? (
            <div className="p-8 text-center text-xs font-mono text-zinc-500">
              {t.palette.noResults}
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedIndex === idx;

              return (
                <div
                  key={item.id}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-2xl cursor-pointer transition-colors ${
                    isSelected
                      ? "bg-emerald-500/15 border border-emerald-500/30 text-white"
                      : "text-zinc-300 hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3.5 overflow-hidden">
                    <div
                      className={`p-2 rounded-xl border shrink-0 ${
                        isSelected
                          ? "bg-white/10 border-emerald-500/40"
                          : "bg-white/5 border-white/5"
                      }`}
                    >
                      <Icon
                        className="h-4 w-4"
                        style={{ color: item.iconColor || "#10B981" }}
                      />
                    </div>
                    <div className="truncate">
                      <div className="text-xs font-bold text-white font-sans flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="text-[10px] font-mono font-normal text-zinc-500">
                          [{item.category}]
                        </span>
                      </div>
                      {item.subtitle && (
                        <div className="text-[11px] font-mono text-zinc-400 truncate mt-0.5">
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 ml-3">
                    {item.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-emerald-400 border border-white/10">
                        {item.badge}
                      </span>
                    )}
                    <FaArrowRight
                      className={`h-2.5 w-2.5 ${
                        isSelected ? "text-emerald-400" : "text-zinc-600"
                      }`}
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="px-5 py-3 border-t border-white/[0.08] bg-black/60 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.2 rounded bg-white/10 text-white">↑</kbd>
              <kbd className="px-1.5 py-0.2 rounded bg-white/10 text-white">↓</kbd>
              <span>Navigate</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.2 rounded bg-white/10 text-white">↵</kbd>
              <span>Select</span>
            </span>
          </div>

          <div className="text-emerald-400 font-semibold">
            {filteredItems.length} options
          </div>
        </div>
      </div>
    </div>
  );
}
