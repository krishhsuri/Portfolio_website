"use client";

import React from "react";
import { Download, Printer } from "lucide-react";
import { PORTFOLIO_OWNER, EXPERIENCES, PROJECTS } from "@/data/portfolioData";

export default function ResumePreview() {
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
    <div className="flex flex-col h-full w-full overflow-hidden select-text bg-slate-800/80">
      {/* 1. Preview Toolbar */}
      <div className="h-10 border-b border-white/10 bg-slate-900/90 px-4 flex items-center justify-between text-xs text-slate-300 select-none shrink-0 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono border border-white/10">
            Page 1 of 1
          </span>
          <span className="text-slate-500 hidden sm:inline">|</span>
          <span className="text-slate-400 text-[11px] hidden sm:inline">
            Krish_Suri_10Sep_Resume.pdf (100%)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
            title="Print Document"
          >
            <Printer size={13} />
          </button>

          <button
            onClick={handleDownload}
            className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Download size={13} />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* 2. PDF Paper Canvas */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center bg-neutral-900/60">
        <div className="w-full max-w-3xl bg-white text-slate-900 rounded-sm shadow-2xl p-6 sm:p-10 text-[11px] leading-relaxed font-sans min-h-[900px] border border-neutral-300">
          {/* Header */}
          <div className="text-center border-b border-neutral-300 pb-4 space-y-1">
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
              {PORTFOLIO_OWNER.name}
            </h1>
            <div className="text-neutral-600 text-[11px]">
              New Delhi, India | Open to Remote & Relocation
            </div>
            <div className="flex justify-center items-center gap-3 text-neutral-600 text-[11px] flex-wrap pt-0.5">
              <span>{PORTFOLIO_OWNER.phone}</span>
              <span>•</span>
              <a href={`mailto:${PORTFOLIO_OWNER.email}`} className="text-blue-600 hover:underline">
                {PORTFOLIO_OWNER.email}
              </a>
              <span>•</span>
              <a href={PORTFOLIO_OWNER.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={PORTFOLIO_OWNER.github} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mt-3.5 space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-0.5">
              Professional Summary
            </h2>
            <p className="text-neutral-700 leading-normal text-[11px]">
              Software &amp; AI/ML systems engineer with internships at ATRISI (June–Aug 2026) and Terai shipping production platforms end to end — backends, database schema, RAG pipelines, and multi-provider LLM gateways. Independent work covers a microsecond matching engine in Rust, a Kubernetes self-healing controller with a local LLM diagnostic brain, cascaded email classification, a multi-asset market-data forecasting stack, and a full-stack AI study product. Research Consultant at WorldQuant BRAIN since Aug 2026 (40+ statistical models, judged out-of-sample). Open to remote work and relocation.
            </p>
          </div>

          {/* Experience */}
          <div className="mt-4 space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-0.5">
              Experience
            </h2>

            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline font-bold text-neutral-900">
                  <div className="flex items-center gap-1.5">
                    <span>{exp.company}</span>
                    <span className="font-normal italic text-neutral-700">— {exp.role}</span>
                  </div>
                  <span className="text-[10px] font-normal text-neutral-600">{exp.period}</span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-neutral-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="leading-normal">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="mt-4 space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-0.5">
              Selected Projects
            </h2>

            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-1">
                <div className="flex justify-between items-baseline font-bold text-neutral-900">
                  <div>
                    <span>{proj.title}</span>
                    <span className="font-normal text-neutral-600 italic"> — {proj.subtitle}</span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-500">{proj.tech.slice(0, 4).join(", ")}</span>
                </div>
                <ul className="list-disc pl-4 space-y-0.5 text-neutral-700">
                  {proj.metrics.slice(0, 2).map((m, i) => (
                    <li key={i} className="leading-normal">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Technical Skills */}
          <div className="mt-4 space-y-1.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-0.5">
              Technical Skills
            </h2>
            <div className="space-y-0.5 text-neutral-700">
              <div>
                <strong>Languages:</strong> Python, TypeScript, JavaScript, SQL, Rust, Go, C++, Bash
              </div>
              <div>
                <strong>AI/ML & Data:</strong> LangChain, Production RAG (HyDE, RRF, GraphRAG), pgvector, spaCy NLP, Ollama, OpenAI API, Whisper ASR, PyTorch, TimescaleDB
              </div>
              <div>
                <strong>Backend & Web:</strong> Node.js, Fastify, FastAPI, Drizzle ORM, Celery, BullMQ, Redis, OAuth 2.0, REST APIs
              </div>
              <div>
                <strong>Databases & Cloud:</strong> PostgreSQL, MongoDB Atlas, Docker, Kubernetes, Cilium, GitHub Actions CI/CD, Railway, Oracle Cloud, AWS EC2
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mt-4 space-y-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-300 pb-0.5">
              Education
            </h2>
            <div className="flex justify-between items-baseline font-bold text-neutral-900">
              <div>
                <span>Jaypee Institute of Information Technology (JIIT), Noida</span>
                <div className="font-normal text-neutral-700">B.Tech in Computer Science and Engineering</div>
              </div>
              <span className="text-[10px] font-normal text-neutral-600">Aug 2023 – Aug 2027</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
