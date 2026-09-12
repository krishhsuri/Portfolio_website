"use client";

import React from "react";
import { ProjectItem } from "@/types/desktop";

interface ProjectCardProps {
  project: ProjectItem;
  isSelected: boolean;
  viewMode: "grid" | "list";
  onSelect: () => void;
}

export default function ProjectCard({
  project,
  isSelected,
  viewMode,
  onSelect,
}: ProjectCardProps) {
  if (viewMode === "list") {
    return (
      <div
        onClick={onSelect}
        className={`px-3 py-2 rounded-xl flex items-center justify-between gap-3 text-xs transition-colors cursor-default ${
          isSelected
            ? "bg-blue-600/30 border border-blue-400 text-white shadow-sm"
            : "hover:bg-white/5 border border-transparent text-slate-300"
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xl shrink-0">{project.icon === "chart" ? "📈" : project.icon === "building" ? "🏛️" : project.icon === "zap" ? "⚡" : project.icon === "trending" ? "📊" : "💬"}</span>
          <div className="min-w-0">
            <div className="font-semibold text-white truncate flex items-center gap-2">
              <span>{project.title}</span>
              {project.isPrivate && (
                <span className="px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono border border-amber-500/30">
                  Proprietary
                </span>
              )}
            </div>
            <div className="text-slate-400 text-[11px] truncate">{project.subtitle}</div>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 shrink-0">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="px-2 py-0.5 rounded bg-slate-800/80 text-[10px] font-mono text-slate-300">
              {t}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onSelect}
      className={`p-4 rounded-2xl flex flex-col justify-between border transition-all cursor-default relative overflow-hidden group ${
        isSelected
          ? "bg-slate-800/90 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
          : "bg-slate-900/60 hover:bg-slate-800/60 border-white/10 hover:border-white/20"
      }`}
    >
      <div>
        {/* Top Header & Badges */}
        <div className="flex justify-between items-start mb-3">
          <span className="text-3xl shrink-0">
            {project.icon === "chart"
              ? "📈"
              : project.icon === "building"
              ? "🏛️"
              : project.icon === "zap"
              ? "⚡"
              : project.icon === "trending"
              ? "📊"
              : "💬"}
          </span>

          <div className="flex flex-col items-end gap-1">
            {project.isPrivate ? (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-mono">
                🔒 Private Engine
              </span>
            ) : (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono">
                ✓ Public Project
              </span>
            )}
            {project.statusBadge && (
              <span className="text-[10px] text-slate-400 font-mono">
                {project.statusBadge}
              </span>
            )}
          </div>
        </div>

        {/* Title and Subtitle */}
        <h4 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
          {project.title}
        </h4>
        <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
          {project.subtitle}
        </p>
      </div>

      {/* Tech tags footer */}
      <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
        {project.tech.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded-md bg-slate-950/70 text-[10px] font-mono text-slate-300 border border-white/5"
          >
            {tech}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="text-[10px] text-slate-500 font-mono self-center">
            +{project.tech.length - 4} more
          </span>
        )}
      </div>
    </div>
  );
}
