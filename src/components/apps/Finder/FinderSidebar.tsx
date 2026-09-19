"use client";

import React from "react";

export type FinderCategory = "all" | "systems" | "fintech" | "ai" | "internships" | "honors";

interface FinderSidebarProps {
  activeCategory: FinderCategory;
  onSelectCategory: (cat: FinderCategory) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
}

const CATEGORIES: { id: FinderCategory; label: string; icon: string }[] = [
  { id: "all", label: "All Works", icon: "⚡" },
  { id: "systems", label: "Low-Latency Systems", icon: "⏱️" },
  { id: "fintech", label: "Fintech & Data", icon: "📈" },
  { id: "ai", label: "Production AI", icon: "🤖" },
  { id: "internships", label: "Internships", icon: "💼" },
  { id: "honors", label: "Honors & Research", icon: "🏆" },
];

const POPULAR_TAGS = ["Rust", "PyO3", "PyTorch", "Fastify", "PostgreSQL", "pgvector", "TypeScript"];

export default function FinderSidebar({
  activeCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
}: FinderSidebarProps) {
  return (
    <aside className="w-48 sm:w-52 border-r border-white/10 p-3 bg-slate-950/50 flex flex-col justify-between select-none text-xs text-slate-300">
      <div className="space-y-4">
        {/* Favorites Header */}
        <div>
          <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Favorites
          </div>
          <div className="space-y-0.5">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id && !selectedTag;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectTag(null);
                    onSelectCategory(cat.id);
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-default ${
                    isActive
                      ? "bg-blue-600 text-white font-medium shadow-sm"
                      : "hover:bg-white/10 text-slate-300"
                  }`}
                >
                  <span className="text-sm leading-none">{cat.icon}</span>
                  <span className="truncate">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tags Header */}
        <div>
          <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider flex justify-between items-center">
            <span>Tags</span>
            {selectedTag && (
              <button
                onClick={() => onSelectTag(null)}
                className="text-[9px] text-blue-400 hover:underline"
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1 px-1">
            {POPULAR_TAGS.map((tag) => {
              const isTagActive = selectedTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => onSelectTag(isTagActive ? null : tag)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-default ${
                    isTagActive
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-slate-800/80 hover:bg-slate-750 text-slate-300 border border-white/10"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer System Status */}
      <div className="pt-3 border-t border-white/10 px-2 text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>KrishOS Core v2.6</span>
        </div>
      </div>
    </aside>
  );
}
