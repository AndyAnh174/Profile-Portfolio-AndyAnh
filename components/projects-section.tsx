"use client";

import React, { useState } from "react";
import { PROFILE_DATA, ProjectItem } from "@/lib/profile-data";
import { SiGithub } from "react-icons/si";
import {
  FaGlobe,
  FaArrowUpRightFromSquare,
  FaShieldHalved,
  FaServer,
  FaCheck,
  FaClock,
} from "react-icons/fa6";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Enterprise DevOps",
    "Open Source",
    "Gov & Spatial",
    "AI & LLMOps",
    "Cloud & Bare-Metal",
    "Security & Research",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? PROFILE_DATA.projects
      : PROFILE_DATA.projects.filter(
          (p) => p.category === selectedCategory,
        );

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaServer className="h-3.5 w-3.5" />
          <span>PRODUCTION INFRASTRUCTURE & CASE STUDIES</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          Featured Engineering Projects
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          Real enterprise DevOps platforms, bare-metal server clusters, government spatial platforms, AI/LLMOps systems, and published security CVE research.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? PROFILE_DATA.projects.length
                : PROFILE_DATA.projects.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-emerald-500 text-black font-bold shadow-lg shadow-emerald-500/20"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedCategory === cat
                      ? "bg-black/20 text-black"
                      : "bg-white/10 text-zinc-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid with Perfectly Balanced and Pinned Footers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {filteredProjects.map((project: ProjectItem) => (
          <div
            key={project.id}
            className="group relative rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 sm:p-8 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between h-full shadow-2xl"
          >
            {/* Top Main Content Body */}
            <div className="flex-1 flex flex-col">
              {/* Card Meta Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-mono font-semibold border ${
                    project.category === "Security & Research"
                      ? "bg-red-500/10 text-red-400 border-red-500/30"
                      : project.category === "Enterprise DevOps"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                        : project.category === "Gov & Spatial"
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                          : project.category === "AI & LLMOps"
                            ? "bg-violet-500/10 text-violet-400 border-violet-500/30"
                            : "bg-cyan-500/10 text-cyan-400 border-cyan-500/30"
                  }`}
                >
                  {project.category}
                </span>

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span className="flex items-center gap-1 text-[11px] text-zinc-500">
                    <FaClock className="h-3 w-3" />
                    {project.period}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 font-semibold">{project.status}</span>
                </div>
              </div>

              {/* Title & Live Domain */}
              <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors mb-1 min-h-[32px]">
                {project.title}
              </h3>

              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400 mb-4">
                <span className="text-zinc-300 font-medium">{project.role}</span>
                <span className="text-zinc-600">•</span>
                <span className="text-emerald-400">{project.clientOrOrg}</span>
              </div>

              {/* Domain & CVE Highlight Pills */}
              <div className="flex flex-wrap gap-2 mb-4 min-h-[32px]">
                {project.domain && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-mono transition-colors"
                  >
                    <FaGlobe className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="font-semibold">{project.domain}</span>
                    <FaArrowUpRightFromSquare className="h-2.5 w-2.5 text-emerald-400" />
                  </a>
                )}

                {project.cveId && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-950/40 border border-red-500/30 text-red-300 text-xs font-mono">
                    <FaShieldHalved className="h-3.5 w-3.5 text-red-400" />
                    <span className="font-bold">{project.cveId}</span>
                  </div>
                )}
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed mb-6 font-light">
                {project.description}
              </p>

              {/* Bullet Highlights */}
              <div className="space-y-2 mb-6 flex-1">
                {project.highlights.map((highlight, hIdx) => (
                  <div
                    key={hIdx}
                    className="flex items-start gap-2.5 text-xs font-mono text-zinc-300 leading-relaxed"
                  >
                    <FaCheck className="h-3 w-3 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pinned Bottom Footer: Tech Cloud & Direct Action Links */}
            <div className="mt-auto pt-5 border-t border-white/[0.08] flex flex-col gap-3.5">
              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 content-start min-h-[58px]">
                {project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 text-zinc-300 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Buttons Row */}
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
                <span className="text-[11px] font-mono text-zinc-400">
                  {project.status === "In Production" ? "🟢 Live Platform" : "⚡ Production Ready"}
                </span>

                <div className="flex items-center gap-4">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono font-semibold text-zinc-300 hover:text-white transition-colors"
                    >
                      <SiGithub className="h-4 w-4" />
                      <span>Source</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                    >
                      <span>Visit Live</span>
                      <FaArrowUpRightFromSquare className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
