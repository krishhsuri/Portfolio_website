"use client";

import React from "react";
import { Github, Linkedin, Mail, ArrowUp, Code2 } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-4 sm:px-6 border-t border-stone-200/80 bg-[#F5F0E8]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left Info */}
        <div className="flex flex-col items-center sm:items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-900 tracking-tight">Krish Suri</span>
            <span className="text-xs font-mono text-orange-800 bg-orange-100/80 px-2 py-0.5 rounded border border-orange-200 font-semibold">
              v2026.9
            </span>
          </div>
          <p className="text-xs text-stone-600 font-mono text-center sm:text-left">
            Software & AI/ML Systems Engineering · New Delhi, India
          </p>
        </div>

        {/* Center / Right Links */}
        <div className="flex items-center gap-4 text-xs font-mono text-stone-600">
          <a
            href={PORTFOLIO_OWNER.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-orange-600 transition-colors"
          >
            <Github size={15} />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          <a
            href={PORTFOLIO_OWNER.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-orange-600 transition-colors"
          >
            <Linkedin size={15} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>

          <a
            href={PORTFOLIO_OWNER.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-orange-600 transition-colors"
          >
            <Code2 size={15} />
            <span className="hidden sm:inline">LeetCode</span>
          </a>

          <a
            href={`mailto:${PORTFOLIO_OWNER.email}`}
            className="flex items-center gap-1.5 hover:text-orange-600 transition-colors"
          >
            <Mail size={15} />
            <span className="hidden sm:inline">Email</span>
          </a>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-white border border-stone-200 hover:border-stone-300 text-stone-600 hover:text-stone-900 transition-colors ml-2 shadow-xs"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
