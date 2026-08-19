"use client";

import React from "react";
import { PROFILE_DATA, WorkExperienceItem } from "@/lib/profile-data";
import { useLanguage } from "@/context/language-context";
import {
  FaGraduationCap,
  FaBriefcase,
  FaGlobe,
  FaArrowUpRightFromSquare,
  FaCheck,
  FaCalendar,
  FaLocationDot,
} from "react-icons/fa6";

export function ExperienceSection() {
  const { t, locale } = useLanguage();
  const experiences = PROFILE_DATA.getWorkExperiences(locale);

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-mono mb-4 backdrop-blur-md">
          <FaBriefcase className="h-3.5 w-3.5" />
          <span>{t.experience.badge}</span>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight font-sans">
          {t.experience.title}
        </h2>
        <p className="max-w-2xl text-sm sm:text-base text-zinc-400 mt-3 font-light">
          {t.experience.description}
        </p>
      </div>

      {/* Education Header Banner */}
      <div className="max-w-5xl mx-auto mb-10 p-6 sm:p-7 rounded-3xl border border-white/[0.08] bg-linear-to-r from-blue-950/40 via-slate-900/80 to-slate-950/90 backdrop-blur-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0">
            <FaGraduationCap className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold mb-0.5">
              <span>{locale === "vi" ? "HỌC VẤN & BẰNG CẤP CHÍNH QUY" : "ACADEMIC BACKGROUND"}</span>
              <span className="text-zinc-600">•</span>
              <span className="text-zinc-400">{locale === "vi" ? "Tháng 09/2023 – Hiện tại" : "Sep 2023 – Present"}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {locale === "vi"
                ? "Trường Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE)"
                : "Ho Chi Minh City University of Technology and Education (HCMUTE)"}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-zinc-300 mt-0.5">
              {locale === "vi" ? "Kỹ sư Kỹ thuật Dữ liệu (Data Engineering)" : "Bachelor of Engineering in Data Engineering"}{" "}
              <span className="text-zinc-500">•</span> GPA:{" "}
              <span className="text-emerald-400 font-bold">3.01 / 4.0</span>
            </p>
          </div>
        </div>

        <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shrink-0 font-bold">
          {locale === "vi" ? "Đang theo học" : "In Progress"}
        </div>
      </div>

      {/* Experience Cards Stack */}
      <div className="max-w-5xl mx-auto space-y-8">
        {experiences.map((exp: WorkExperienceItem, idx: number) => (
          <div
            key={idx}
            className="rounded-3xl border border-white/[0.08] bg-linear-to-b from-slate-900/80 via-slate-950/90 to-black/95 backdrop-blur-2xl p-7 sm:p-8 hover:border-emerald-500/40 transition-all duration-300 shadow-xl"
          >
            {/* Header: Company, Role & Period */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4 pb-4 border-b border-white/[0.06]">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {exp.type}
                  </span>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <FaCalendar className="h-3 w-3 text-zinc-500" />
                    <span>{exp.period}</span>
                    <span className="text-zinc-600">•</span>
                    <FaLocationDot className="h-3 w-3 text-zinc-500" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {exp.role}
                </h3>
                <div className="text-base font-semibold text-emerald-400 font-sans mt-0.5">
                  {exp.company}
                </div>
              </div>
            </div>

            {/* University Web Services Live Domain Badges */}
            {exp.domains && exp.domains.length > 0 && (
              <div className="mb-6 p-4 rounded-2xl bg-black/60 border border-white/[0.06]">
                <div className="text-xs font-mono text-zinc-400 mb-2.5 flex items-center gap-2">
                  <FaGlobe className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="font-semibold text-zinc-300">
                    {locale === "vi"
                      ? "Các dịch vụ web đại học chính thức đang vận hành:"
                      : "Production University Web Services Operated:"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.domains.map((dom, dIdx) => (
                    <a
                      key={dIdx}
                      href={dom.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-emerald-500/20 text-zinc-200 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/30 text-xs font-mono transition-colors"
                    >
                      <span>{dom.name}</span>
                      <FaArrowUpRightFromSquare className="h-2.5 w-2.5 text-emerald-400" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Bullet Points */}
            <div className="space-y-3 mb-6">
              {exp.bullets.map((bullet, bIdx) => (
                <div key={bIdx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                  <FaCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-1" />
                  <span>{bullet}</span>
                </div>
              ))}
            </div>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
              {exp.tech.map((t, tIdx) => (
                <span
                  key={tIdx}
                  className="text-[11px] font-mono px-3 py-1 rounded-lg bg-white/5 text-zinc-300 border border-white/5"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
