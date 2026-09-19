"use client";

import React, { useState } from "react";
import { PROJECTS } from "@/data/portfolioData";
import { ProjectItem } from "@/types/desktop";
import { 
  ArrowUpRight, 
  Lock, 
  CheckCircle2, 
  X, 
  ExternalLink, 
  TrendingUp, 
  Timer,
  Mail,
  ShieldCheck,
  BookOpen
} from "lucide-react";

export default function SystemsBento() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Keyed off project.icon so these stay in sync with the emoji glyphs used in the Finder app.
  const getSystemIcon = (icon: string) => {
    switch (icon) {
      case "speed":
        return <Timer className="text-orange-600" size={20} />;
      case "chart":
        return <TrendingUp className="text-amber-700" size={20} />;
      case "mail":
        return <Mail className="text-rose-600" size={20} />;
      case "shield":
        return <ShieldCheck className="text-emerald-700" size={20} />;
      case "book":
        return <BookOpen className="text-indigo-600" size={20} />;
      default:
        return <TrendingUp className="text-orange-600" size={20} />;
    }
  };

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 sm:px-6 relative border-b border-stone-200/60">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono text-orange-800 bg-orange-50 border border-orange-200/80 mb-2 uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              Independent Projects
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Personal Engineering Projects
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md">
            Independent low-latency systems, self-healing infrastructure, fintech data platforms, and applied AI products.
          </p>
        </div>

        {/* Bento Grid: Featured top card + 2 columns below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project) => {
            const isMatchbook = project.id === "matchbook";

            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`warm-card rounded-2xl p-6 transition-all duration-300 hover:translate-y-[-2px] cursor-pointer flex flex-col justify-between group relative overflow-hidden ${
                  isMatchbook ? "md:col-span-2 hover:border-orange-400 bg-gradient-to-br from-white via-white to-orange-50/20" : "hover:border-stone-400"
                }`}
              >
                {/* Card Top: Icon, Title & Status */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 shadow-xs">
                        {getSystemIcon(project.icon)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-stone-900 group-hover:text-orange-600 transition-colors">
                            {project.title}
                          </h3>
                          {project.statusBadge && (
                            <span className={`inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full border font-semibold ${
                              project.isPrivate 
                                ? "bg-amber-50 text-amber-800 border-amber-200"
                                : "bg-stone-100 text-stone-700 border-stone-200"
                            }`}>
                              {project.isPrivate && <Lock size={10} />}
                              {project.statusBadge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-stone-500">{project.subtitle}</div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-stone-400 group-hover:text-orange-600 transition-colors"
                    />
                  </div>

                  {/* Metrics Badges */}
                  <div className={`space-y-1.5 mb-5 ${isMatchbook ? "grid grid-cols-1 sm:grid-cols-2 gap-2 space-y-0" : ""}`}>
                    {project.metrics.slice(0, isMatchbook ? 4 : 2).map((m, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs font-mono text-stone-700 bg-stone-50 px-3 py-1.5 rounded-lg border border-stone-200/70"
                      >
                        <CheckCircle2 size={12} className="text-orange-600 shrink-0" />
                        <span className="truncate">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Bottom: Tech Stack Pills & CTA */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-stone-100">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-stone-100 border border-stone-200 text-stone-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-stone-500 font-mono">
                    <span className="group-hover:text-orange-600 transition-colors flex items-center gap-1 font-medium">
                      View Architecture & Implementation &rarr;
                    </span>
                    <span className="text-[11px] text-stone-400">
                      {project.category.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Dive Case Study Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-in fade-in duration-200">
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF7F2] border border-stone-300 rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-stone-500 hover:text-stone-900 bg-white border border-stone-200 hover:border-stone-300 transition-colors shadow-xs"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 rounded-xl bg-white border border-stone-200 shadow-xs">
                  {getSystemIcon(selectedProject.icon)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-stone-900">
                      {selectedProject.title}
                    </h3>
                    {selectedProject.statusBadge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-50 border border-orange-200 text-orange-800 font-semibold">
                        {selectedProject.statusBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-xs sm:text-sm text-stone-500">
                    {selectedProject.subtitle}
                  </div>
                </div>
              </div>

              {/* Modal Content Sections */}
              <div className="mt-6 space-y-6 text-sm text-stone-700">
                {/* Key Metrics */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-orange-700 mb-2 font-semibold">
                    Key Metrics & Results
                  </h4>
                  <div className="space-y-2">
                    {selectedProject.metrics.map((metric, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-stone-200 font-mono text-xs text-stone-800"
                      >
                        <CheckCircle2 size={14} className="text-orange-600 shrink-0 mt-0.5" />
                        <span>{metric}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architecture Highlights */}
                {selectedProject.architecture && (
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-stone-800 mb-2 font-semibold">
                      Architecture & Implementation
                    </h4>
                    <p className="text-xs text-stone-800 leading-relaxed bg-white p-3 rounded-xl border border-stone-200 font-mono">
                      {selectedProject.architecture}
                    </p>
                  </div>
                )}

                {/* Tech Stack Breakdown */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-stone-600 mb-2 font-semibold">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg bg-white border border-stone-200 font-mono text-xs text-stone-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Links & Actions */}
                <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                  <div className="text-xs font-mono text-stone-600">
                    {selectedProject.isPrivate ? (
                      <span className="flex items-center gap-1.5 text-amber-800">
                        <Lock size={12} /> Private research project
                      </span>
                    ) : selectedProject.githubUrl ? (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-orange-600 hover:underline font-medium"
                      >
                        <span>View on GitHub</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <span>Independent Build</span>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-xs font-medium text-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
