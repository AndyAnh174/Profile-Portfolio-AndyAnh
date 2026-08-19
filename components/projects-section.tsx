"use client";

import React, { useState } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import { FaServer } from "react-icons/fa6";
import { ProjectCard } from "./projects/project-card";
import { ProjectFilters, CategoryFilterItem } from "./projects/project-filters";

export function ProjectsSection() {
  const { t, locale } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories: CategoryFilterItem[] = [
    { id: "All", label: locale === "vi" ? "Tất cả" : "All" },
    { id: "Enterprise DevOps", label: locale === "vi" ? "DevOps Doanh nghiệp" : "Enterprise DevOps" },
    { id: "AI & LLMOps", label: "AI & LLMOps" },
    { id: "Open Source", label: locale === "vi" ? "Mã nguồn Mở" : "Open Source" },
    { id: "Gov & Spatial", label: locale === "vi" ? "Chính phủ & GIS" : "Gov & Spatial" },
    { id: "Cloud & Bare-Metal", label: locale === "vi" ? "Đám mây Bare-Metal" : "Cloud & Bare-Metal" },
    { id: "Security & Research", label: locale === "vi" ? "Bảo mật & Nghiên cứu" : "Security & Research" },
  ];

  const localizedProjects = PROFILE_DATA.getProjects(locale);

  const filteredProjects =
    selectedCategory === "All"
      ? localizedProjects
      : localizedProjects.filter(
          (p) => p.category === selectedCategory,
        );

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Subtle Matrix Laser Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(245,158,11,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,158,11,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Ambient Glow Aura */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaServer className="h-3.5 w-3.5" />
          <span>{t.projects.badge}</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          {t.projects.title}
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          {t.projects.description}
        </p>

        {/* Category Filter Tabs */}
        <ProjectFilters
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          projects={localizedProjects}
        />
      </div>

      {/* Projects Grid with Perfectly Balanced and Pinned Footers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
