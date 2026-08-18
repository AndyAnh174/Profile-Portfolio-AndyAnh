"use client";

import React, { useState } from "react";
import { PROFILE_DATA } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import { FaServer } from "react-icons/fa6";
import { ProjectCard } from "./projects/project-card";
import { ProjectFilters } from "./projects/project-filters";

export function ProjectsSection() {
  const { t } = useLanguage();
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
