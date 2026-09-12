"use client";

import React, { useState } from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronDown } from "lucide-react";

export default function ExperienceTimeline() {
  const [expandedId, setExpandedId] = useState<string | null>(EXPERIENCES[0].id);

  return (
    <section id="experience" className="py-16 sm:py-24 px-4 sm:px-6 relative border-b border-stone-200/60">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono text-orange-800 bg-orange-50 border border-orange-200/80 mb-2 uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              Internships & Industry Roles
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Work Experience & Internships
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md">
            Production engineering internships and official quantitative research roles.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-4">
          {EXPERIENCES.map((exp) => {
            const isExpanded = expandedId === exp.id;
            const isAtrisi = exp.id.includes("atrisi");
            const isWorldQuant = exp.id.includes("worldquant");

            return (
              <div
                key={exp.id}
                className={`warm-card rounded-2xl transition-all duration-200 overflow-hidden ${
                  isAtrisi
                    ? "hover:border-orange-400"
                    : isWorldQuant
                    ? "hover:border-amber-400"
                    : "hover:border-stone-400"
                }`}
              >
                {/* Header Row (Click to toggle expand) */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                  className="w-full text-left p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-orange-600 shrink-0">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base sm:text-lg font-bold text-stone-900">
                          {exp.role}
                        </h3>
                        <span className="text-stone-400">@</span>
                        <span className="font-semibold text-orange-700">
                          {exp.company}
                        </span>
                        {exp.badge && (
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-orange-50 border border-orange-200 text-orange-800 font-semibold">
                            {exp.badge}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-xs font-mono text-stone-500 mt-1">
                        <span className="flex items-center gap-1">
                          <Calendar size={12} />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={12} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="text-xs font-mono text-stone-500 hidden sm:inline">
                      {isExpanded ? "Collapse" : "View Responsibilities & Tech"}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-stone-400 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-orange-600" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-stone-100 animate-in fade-in duration-150">
                    <div className="space-y-2.5 mb-5">
                      {exp.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-stone-700">
                          <CheckCircle2 size={15} className="text-orange-600 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-stone-100">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-stone-100 border border-stone-200 text-stone-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
