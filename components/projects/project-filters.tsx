"use client";

import React from "react";
import { ProjectItem } from "@/lib/profile-data";

export interface CategoryFilterItem {
  id: string;
  label: string;
}

interface ProjectFiltersProps {
  categories: CategoryFilterItem[];
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  projects: ProjectItem[];
}

export function ProjectFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  projects,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mt-8 p-1.5 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-xl">
      {categories.map((cat) => {
        const count =
          cat.id === "All"
            ? projects.length
            : projects.filter((p) => p.category === cat.id).length;

        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === cat.id
                ? "bg-emerald-500 text-black font-bold shadow-lg shadow-emerald-500/20"
                : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <span>{cat.label}</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                selectedCategory === cat.id
                  ? "bg-black/20 text-black font-bold"
                  : "bg-white/10 text-zinc-400"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
