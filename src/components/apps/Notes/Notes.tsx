"use client";

import React, { useState } from "react";
import { NOTES } from "@/data/portfolioData";
import { NoteItem } from "@/types/desktop";
import { Search, Calendar, Folder } from "lucide-react";

export default function Notes() {
  const [selectedNote, setSelectedNote] = useState<NoteItem>(NOTES[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNotes = NOTES.filter((n) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex h-full w-full overflow-hidden select-text">
      {/* 1. Left Notes List Pane */}
      <div className="w-56 sm:w-64 border-r border-white/10 bg-slate-950/60 flex flex-col justify-between shrink-0 select-none">
        <div>
          {/* Notes Header & Search */}
          <div className="p-3 border-b border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
              <div className="flex items-center gap-1.5">
                <Folder size={13} className="text-amber-400" />
                <span>All Notes</span>
              </div>
              <span className="text-[10px] font-mono bg-slate-800 px-1.5 py-0.5 rounded text-slate-300">
                {filteredNotes.length}
              </span>
            </div>

            {/* Search notes */}
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-7 pr-2 py-1 rounded-lg bg-slate-800/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
              />
            </div>
          </div>

          {/* Notes item list */}
          <div className="p-2 space-y-1 overflow-y-auto max-h-[calc(100vh-220px)]">
            {filteredNotes.map((note) => {
              const isSelected = selectedNote.id === note.id;
              return (
                <div
                  key={note.id}
                  onClick={() => setSelectedNote(note)}
                  className={`p-2.5 rounded-xl cursor-default transition-colors text-left space-y-1 ${
                    isSelected
                      ? "bg-amber-500/20 border border-amber-500/40 text-white shadow-sm"
                      : "hover:bg-white/5 border border-transparent text-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-xs text-white truncate max-w-[140px]">
                      {note.title}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-amber-300 font-mono">
                      {note.category}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono">{note.date}</div>
                  <div className="text-[11px] text-slate-400 line-clamp-1 leading-tight">
                    {note.snippet}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-white/10 text-[11px] text-slate-500 font-mono text-center">
          macOS Notes — Krish Suri
        </div>
      </div>

      {/* 2. Right Note Viewer Pane */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto bg-slate-900/40 text-slate-100">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Note Metadata Header */}
          <div className="border-b border-white/10 pb-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Calendar size={13} className="text-amber-400" />
              <span>{selectedNote.date}</span>
              <span>•</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px]">
                {selectedNote.category}
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
              {selectedNote.title}
            </h2>
          </div>

          {/* Formatted Markdown Content */}
          <div className="prose prose-invert prose-slate max-w-none text-sm leading-relaxed space-y-4 text-slate-200">
            {selectedNote.content.split("\n\n").map((paragraph, index) => {
              // Markdown Headers
              if (paragraph.startsWith("# ")) {
                return (
                  <h1 key={index} className="text-2xl font-bold text-white mt-4 border-b border-white/10 pb-2">
                    {paragraph.replace("# ", "")}
                  </h1>
                );
              }
              if (paragraph.startsWith("### ")) {
                return (
                  <h3 key={index} className="text-base font-bold text-amber-300 mt-4">
                    {paragraph.replace("### ", "")}
                  </h3>
                );
              }
              if (paragraph.startsWith("## ")) {
                return (
                  <h2 key={index} className="text-xl font-bold text-white mt-4">
                    {paragraph.replace("## ", "")}
                  </h2>
                );
              }

              // Bullet list
              if (paragraph.includes("\n- ") || paragraph.startsWith("- ") || paragraph.includes("\n* ") || paragraph.startsWith("* ")) {
                const items = paragraph.split(/\n[-*] /).filter(Boolean);
                return (
                  <ul key={index} className="space-y-1.5 my-2 pl-4 list-disc marker:text-amber-400">
                    {items.map((item, i) => (
                      <li key={i} className="text-slate-300 text-xs leading-relaxed">
                        {item.replace(/^[-*] /, "")}
                      </li>
                    ))}
                  </ul>
                );
              }

              // Numbered list
              if (/^\d+\. /.test(paragraph) || paragraph.includes("\n1. ")) {
                const items = paragraph.split(/\n\d+\. /).filter(Boolean);
                return (
                  <ol key={index} className="space-y-2 my-2 pl-5 list-decimal marker:text-amber-400 text-xs text-slate-300 leading-relaxed">
                    {items.map((item, i) => (
                      <li key={i}>{item.replace(/^\d+\. /, "")}</li>
                    ))}
                  </ol>
                );
              }

              // Regular paragraph
              return (
                <p key={index} className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
