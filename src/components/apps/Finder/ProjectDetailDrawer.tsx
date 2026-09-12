"use client";

import React from "react";
import { ProjectItem } from "@/types/desktop";
import { ExternalLink, Github, ShieldAlert, CheckCircle2 } from "lucide-react";

interface ProjectDetailDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailDrawer({
  project,
  onClose,
}: ProjectDetailDrawerProps) {
  if (!project) return null;

  return (
    <aside className="w-full md:w-96 border-t md:border-t-0 md:border-l border-white/10 bg-slate-900/90 p-5 overflow-y-auto text-xs text-slate-200 select-text flex flex-col justify-between shrink-0 shadow-2xl">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">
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
            <div>
              <h3 className="text-base font-bold text-white">{project.title}</h3>
              <div className="text-[11px] text-slate-400">{project.subtitle}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
            title="Close Inspector"
          >
            ✕
          </button>
        </div>

        {/* Status Alert */}
        {project.isPrivate ? (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-xs">
              <ShieldAlert size={14} />
              <span>Proprietary Research & Private Engine</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              This repository contains proprietary market-making algorithms and matching core logic. Architecture and invariant test suites are documented here.
            </p>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-xs">
              <CheckCircle2 size={14} />
              <span>{project.statusBadge || "Production Verified"}</span>
            </div>
          </div>
        )}

        {/* 1. Challenge */}
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            The Engineering Challenge
          </div>
          <p className="text-slate-300 text-xs leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-white/5">
            {project.challenge}
          </p>
        </div>

        {/* 2. Architecture */}
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Architecture & Systems Design
          </div>
          <p className="text-slate-300 text-xs leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-white/5">
            {project.architecture}
          </p>
        </div>

        {/* 3. Verified Metrics */}
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
            Verified Outcomes & Scale
          </div>
          <ul className="space-y-1.5">
            {project.metrics.map((metric, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 bg-slate-950/40 p-2 rounded-lg border border-white/5 text-[11px] text-slate-300 leading-snug"
              >
                <span className="text-blue-400 font-bold shrink-0">•</span>
                <span>{metric}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 4. Complete Tech Stack */}
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
            Technologies & Tools
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-md bg-slate-800 text-white text-[10px] font-mono border border-white/10"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow"
          >
            <span>Launch Live Demo</span>
            <ExternalLink size={13} />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/10"
          >
            <Github size={13} />
            <span>Inspect GitHub Repository</span>
          </a>
        )}
      </div>
    </aside>
  );
}
