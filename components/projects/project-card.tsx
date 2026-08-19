"use client";

import React from "react";
import { ProjectItem } from "@/lib/profile-data";
import { SiGithub } from "react-icons/si";
import { FaGlobe, FaArrowUpRightFromSquare, FaShieldHalved } from "react-icons/fa6";
import { useLanguage } from "@/context/language-context";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLanguage();

  return (
    <div className="group relative rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-6 sm:p-8 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between h-full shadow-2xl">
      {/* Top Body */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Header Row: Category Badge & Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span
              className={`text-xs font-mono px-3 py-1 rounded-full border font-semibold ${
                project.category === "Security & Research"
                  ? "bg-red-500/10 text-red-400 border-red-500/30"
                  : project.category === "AI & LLMOps"
                    ? "bg-violet-500/10 text-violet-400 border-violet-500/30"
                    : project.category === "Enterprise DevOps"
                      ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                      : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              }`}
            >
              {project.category}
            </span>

            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
              <span>{project.period}</span>
              {project.featured && (
                <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 text-[10px] font-bold">
                  ★ FEATURED
                </span>
              )}
            </div>
          </div>

          {/* Project Title */}
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors font-sans">
            {project.title}
          </h3>

          {/* Role & Org Subtitle */}
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-semibold mb-4">
            <span>{project.role}</span>
            <span className="text-zinc-600">•</span>
            <span className="text-zinc-400">{project.clientOrOrg}</span>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-light">
            {project.description}
          </p>

          {/* Key Engineering Highlights Checklist */}
          <div className="space-y-2 mb-6 p-4 rounded-2xl bg-black/60 border border-white/[0.06]">
            <div className="text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-wider mb-2">
              {t.projects.viewLive ? (t.projects.viewLive === "Xem Trực Tiếp" ? "Đặc điểm Kỹ thuật Nổi bật:" : "Key Engineering Highlights:") : "Key Engineering Highlights:"}
            </div>
            {project.highlights.map((bullet, bIdx) => (
              <div
                key={bIdx}
                className="flex items-start gap-2 text-xs font-mono text-zinc-300 leading-relaxed"
              >
                <span className="text-emerald-400 font-bold shrink-0 mt-0.5">›</span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Tags Cloud */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-white/[0.06] mb-6 min-h-[58px]">
          {project.techStack.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2.5 py-1 rounded-xl bg-white/[0.04] hover:bg-white/10 text-zinc-300 border border-white/[0.06] text-xs font-mono transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Pinned Bottom Actions Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08] mt-auto">
        <div className="flex items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 text-xs font-mono transition-all"
            >
              <SiGithub className="h-3.5 w-3.5" />
              <span>{t.projects.viewSource}</span>
            </a>
          )}

          {project.cveId && (
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/30 text-xs font-mono font-bold">
              <FaShieldHalved className="h-3.5 w-3.5" />
              <span>{project.cveId}</span>
            </span>
          )}
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 hover:text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold transition-all ml-auto"
          >
            <FaGlobe className="h-3.5 w-3.5" />
            <span>{t.projects.viewLive}</span>
            <FaArrowUpRightFromSquare className="h-2.5 w-2.5" />
          </a>
        )}
      </div>
    </div>
  );
}
