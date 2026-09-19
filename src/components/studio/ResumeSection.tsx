"use client";

import React from "react";
import { Download, Printer } from "lucide-react";
import { PORTFOLIO_OWNER, EXPERIENCES, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolioData";

export default function ResumeSection() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Krish_Suri_Resume.pdf";
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="summary" className="py-16 sm:py-24 px-4 sm:px-6 relative border-b border-stone-200/60">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono text-orange-800 bg-orange-50 border border-orange-200/80 mb-2 uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              Summary
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900">
              Professional Summary
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-300 hover:border-stone-400 text-xs font-medium text-stone-700 hover:text-stone-900 transition-colors shadow-xs"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 text-xs font-semibold text-white transition-colors shadow-[0_4px_16px_rgba(234,88,12,0.3)]"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Clean Paper Document Preview */}
        <div className="warm-card rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xl space-y-8 font-sans">
          {/* Header */}
          <div className="border-b border-stone-200 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
                {PORTFOLIO_OWNER.name}
              </h1>
              <div className="text-xs font-mono text-orange-700 font-semibold">
                {PORTFOLIO_OWNER.status}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500 font-mono">
              <span>{PORTFOLIO_OWNER.email}</span>
              <span>•</span>
              <span>{PORTFOLIO_OWNER.phone}</span>
              <span>•</span>
              <a
                href={PORTFOLIO_OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-600 transition-colors font-medium"
              >
                GitHub
              </a>
              <span>•</span>
              <a
                href={PORTFOLIO_OWNER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-600 transition-colors font-medium"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-orange-700 mb-3 font-semibold">
              Professional Summary
            </h2>
            <p className="text-sm text-stone-700 leading-relaxed">
              Software &amp; AI/ML systems engineer with internships at ATRISI (June–Aug 2026) and Terai shipping production platforms end to end — backends, database schema, RAG pipelines, and multi-provider LLM gateways. Independent work covers a microsecond matching engine in Rust, a Kubernetes self-healing controller with a local LLM diagnostic brain, cascaded email classification, a multi-asset market-data forecasting stack, and a full-stack AI study product. Research Consultant at WorldQuant BRAIN since Aug 2026 (40+ statistical models, judged out-of-sample). Open to remote work and relocation.
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-orange-700 mb-3 font-semibold">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <div>
                <div className="text-sm font-bold text-stone-900">
                  {PORTFOLIO_OWNER.education.institution}
                </div>
                <div className="text-xs text-stone-600">
                  {PORTFOLIO_OWNER.education.degree}
                </div>
              </div>
              <div className="text-xs font-mono text-stone-500 sm:text-right mt-1 sm:mt-0">
                {PORTFOLIO_OWNER.education.period}
              </div>
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-orange-700 mb-4 font-semibold">
              Work Experience & Internships
            </h2>
            <div className="space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-stone-900">{exp.role}</span>
                      <span className="text-xs text-stone-600 font-medium"> — {exp.company}</span>
                      {exp.badge && (
                        <span className="ml-2 text-[10px] font-mono px-2 py-0.5 rounded bg-orange-50 text-orange-800 border border-orange-200">
                          {exp.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-mono text-stone-500">
                      {exp.period} | {exp.location}
                    </div>
                  </div>
                  <ul className="space-y-1.5 text-xs text-stone-700 pl-3">
                    {exp.highlights.map((h, idx) => (
                      <li key={idx} className="list-disc leading-relaxed">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-orange-700 mb-4 font-semibold">
              Independent Projects
            </h2>
            <div className="space-y-6">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-stone-900">{proj.title}</span>
                      <span className="text-xs text-stone-600"> — {proj.subtitle}</span>
                    </div>
                    <div className="text-xs font-mono text-orange-700 font-medium">
                      {proj.statusBadge}
                    </div>
                  </div>
                  <div className="text-[11px] font-mono text-stone-500">
                    Tech: {proj.tech.join(" · ")}
                  </div>
                  <ul className="space-y-1.5 text-xs text-stone-700 pl-3">
                    {proj.metrics.map((m, idx) => (
                      <li key={idx} className="list-disc leading-relaxed">
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-orange-700 mb-3 font-semibold">
              Technical Skills
            </h2>
            <div className="space-y-2 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.title} className="flex flex-col sm:flex-row sm:gap-2">
                  <span className="font-semibold text-stone-800 min-w-[170px]">
                    {cat.title}:
                  </span>
                  <span className="text-stone-600 font-mono">
                    {cat.skills.join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
