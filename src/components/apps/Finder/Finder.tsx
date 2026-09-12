"use client";

import React, { useState, useMemo } from "react";
import FinderSidebar, { FinderCategory } from "./FinderSidebar";
import ProjectCard from "./ProjectCard";
import ProjectDetailDrawer from "./ProjectDetailDrawer";
import { PROJECTS, EXPERIENCES } from "@/data/portfolioData";
import { ProjectItem } from "@/types/desktop";
import { Search, LayoutGrid, List, ChevronRight } from "lucide-react";

export default function Finder() {
  const [activeCategory, setActiveCategory] = useState<FinderCategory>("all");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(PROJECTS[0]);

  // Filter projects according to category, tag, and search query
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((p) => {
      // Category filter
      if (activeCategory === "quant" && p.category !== "quant") return false;
      if (activeCategory === "ai" && p.category !== "ai") return false;

      // Tag filter
      if (selectedTag && !p.tech.includes(selectedTag)) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesSubtitle = p.subtitle.toLowerCase().includes(q);
        const matchesTech = p.tech.some((t) => t.toLowerCase().includes(q));
        if (!matchesTitle && !matchesSubtitle && !matchesTech) return false;
      }

      return true;
    });
  }, [activeCategory, selectedTag, searchQuery]);

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* 1. Left Sidebar */}
      <FinderSidebar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
      />

      {/* 2. Main Work Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-950/40">
        {/* Navigation Toolbar */}
        <div className="h-10 border-b border-white/10 px-4 flex items-center justify-between gap-3 text-xs bg-slate-900/40 select-none">
          {/* Breadcrumb path */}
          <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[11px] truncate">
            <span>Macintosh HD</span>
            <ChevronRight size={12} />
            <span>Users</span>
            <ChevronRight size={12} />
            <span className="text-white font-semibold">krish</span>
            <ChevronRight size={12} />
            <span className="text-blue-400 font-bold capitalize">{activeCategory}</span>
          </div>

          {/* Search Input & View Switcher */}
          <div className="flex items-center gap-2">
            {/* Search Input */}
            <div className="relative w-36 sm:w-48">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-7 pr-2.5 py-1 rounded-lg bg-slate-800/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>

            {/* View Mode Switcher */}
            <div className="flex bg-slate-800/80 rounded-lg p-0.5 border border-white/10">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1 rounded ${viewMode === "grid" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}
                title="Grid View"
              >
                <LayoutGrid size={13} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1 rounded ${viewMode === "list" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-white"}`}
                title="List View"
              >
                <List size={13} />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Content Pane */}
        <div className="flex-1 flex min-h-0 overflow-hidden">
          {/* Main List / Grid */}
          <div className="flex-1 p-4 overflow-y-auto min-w-0 space-y-4">
            {/* When Internships Category Selected */}
            {activeCategory === "internships" ? (
              <div className="space-y-4">
                <div className="text-xs text-slate-400 font-mono">
                  Showing verified internships & engineering roles:
                </div>
                <div className="space-y-3">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp.id}
                      className="bg-slate-900/70 border border-white/10 rounded-2xl p-4 space-y-2.5 select-text shadow-sm"
                    >
                      <div className="flex justify-between items-start flex-wrap gap-1">
                        <div>
                          <div className="text-sm font-bold text-white flex items-center gap-2">
                            <span>{exp.company}</span>
                            <span className="text-blue-400 font-mono text-xs">• {exp.role}</span>
                          </div>
                          <div className="text-slate-400 text-xs">{exp.period} | {exp.location}</div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-mono border border-blue-500/30">
                          Verified Role
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{exp.summary}</p>
                      <ul className="space-y-1.5 pt-1">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="text-[11px] text-slate-300 flex items-start gap-2">
                            <span className="text-blue-400 font-bold shrink-0">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1 pt-2 border-t border-white/10">
                        {exp.tech.map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-mono text-slate-400">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeCategory === "honors" ? (
              <div className="space-y-4 select-text">
                <div className="text-xs text-slate-400 font-mono">
                  Honors, Research Consultancies & Publications:
                </div>
                {/* WorldQuant BRAIN Card */}
                <div className="bg-slate-900/70 border border-amber-500/30 rounded-2xl p-5 space-y-3 shadow-lg shadow-amber-500/5">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-base font-bold text-white flex items-center gap-2">
                        <span>WorldQuant BRAIN</span>
                        <span className="text-amber-400 text-xs font-mono">• Research Consultant</span>
                      </div>
                      <div className="text-slate-400 text-xs mt-0.5">Submitted 40+ Alpha Models | Passed Gold Threshold</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/40">
                      ★ Gold Consultant
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Qualified for and signed into the WorldQuant BRAIN Research Consultant Program after engineering 40+ profitable quantitative alpha models evaluated against out-of-sample statistical metrics (Sharpe, Drawdown, Information Coefficient).
                  </p>
                </div>

                {/* IMSCI Conference Publication Card */}
                <div className="bg-slate-900/70 border border-blue-500/30 rounded-2xl p-5 space-y-3 shadow-lg shadow-blue-500/5">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-base font-bold text-white flex items-center gap-2">
                        <span>IMSCI Conference</span>
                        <span className="text-blue-400 text-xs font-mono">• Academic Paper</span>
                      </div>
                      <div className="text-slate-400 text-xs mt-0.5">Fuzzy Time-Series & Lead-Lag Forecasting Analysis</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-500/40">
                      📄 Under Review
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Research presenting econometric lead-lag causal topology and deep learning validation for multi-asset forecasting, fixing train/test performance gaps caused by non-stationary date splits.
                  </p>
                </div>
              </div>
            ) : (
              /* Projects Grid / List */
              <div>
                <div className="text-xs text-slate-400 mb-3 font-mono flex justify-between items-center">
                  <span>{filteredProjects.length} items found</span>
                  {selectedProject && (
                    <span className="text-slate-500 hidden sm:inline">
                      Viewing: <strong className="text-white">{selectedProject.title}</strong>
                    </span>
                  )}
                </div>

                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 xl:grid-cols-2 gap-3"
                      : "space-y-1.5"
                  }
                >
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      isSelected={selectedProject?.id === project.id}
                      viewMode={viewMode}
                      onSelect={() => setSelectedProject(project)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Detail Inspector Drawer (Visible when viewing projects) */}
          {activeCategory !== "internships" && activeCategory !== "honors" && selectedProject && (
            <ProjectDetailDrawer
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
