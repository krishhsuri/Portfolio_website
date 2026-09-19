"use client";

import React from "react";
import { Download, Terminal, ArrowUpRight, ShieldCheck, Activity, Cpu, Sparkles } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolioData";

import HeroSystemCard from "@/components/studio/HeroSystemCard";

interface HeroProps {
  onOpenTerminal: () => void;
}

export default function Hero({ onOpenTerminal }: HeroProps) {
  const telemetryMetrics = [
    {
      value: "10 Mos",
      label: "Production AI Experience",
      meta: "ATRISI + Terai internships shipping RAG, LLM gateways, and full-stack AI",
      icon: <Cpu className="text-orange-600" size={16} />,
      badgeColor: "border-orange-200 bg-orange-50 text-orange-700",
    },
    {
      value: "40+",
      label: "Statistical Models Researched",
      meta: "Research Consultant at WorldQuant BRAIN, validated out-of-sample",
      icon: <Activity className="text-amber-700" size={16} />,
      badgeColor: "border-amber-200 bg-amber-50 text-amber-800",
    },
    {
      value: "87%",
      label: "Classification Precision",
      meta: "Orbit 4-stage cascaded ML inference pipeline (150ms latency)",
      icon: <ShieldCheck className="text-rose-600" size={16} />,
      badgeColor: "border-rose-200 bg-rose-50 text-rose-700",
    },
    {
      value: "200+",
      label: "Daily Active Conversations",
      meta: "Terai DataLabs customer AI agent across messaging channels",
      icon: <Sparkles className="text-yellow-700" size={16} />,
      badgeColor: "border-yellow-200 bg-yellow-50 text-yellow-800",
    },
  ];

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 beige-grid-bg border-b border-stone-200/60">
      <div className="max-w-5xl mx-auto">
        {/* Split Grid: Semantic ATS narrative on left, interactive telemetry preview on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-12 sm:mb-16">
          {/* Left Column: Semantic Headline, Narrative, and CTAs (100% crawlable) */}
          <div className="lg:col-span-7">
            {/* Top Tag & Status Pill */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium tracking-tight bg-white border border-stone-300/80 text-stone-800 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="font-bold text-stone-900">KRISH SURI</span>
                <span className="text-stone-400">/</span>
                <span className="text-stone-600">SOFTWARE & AI/ML ENGINEER</span>
              </span>

              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono text-stone-600 bg-stone-100 border border-stone-200">
                📍 {PORTFOLIO_OWNER.location}
              </span>
            </div>

            {/* Hero Headline - Direct, grounded, no fluff */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 mb-5 leading-[1.15]">
              I engineer low-latency systems, production data pipelines, and applied AI architectures.
            </h1>

            {/* Lead Narrative - Factual, comprehensive scope of work */}
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
              I build software across three core disciplines: low-latency engines in <span className="text-stone-900 font-semibold">Rust</span> where microsecond determinism and zero-copy boundaries matter; production backends and asynchronous data pipelines handling schema migrations, multi-tenant RBAC, and distributed queue workloads; and applied AI systems spanning multi-provider failover gateways, <span className="text-stone-900 font-semibold">GraphRAG</span>, and cascaded ML classification pipelines.
            </p>

            {/* Primary Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="/resume.pdf"
                download="Krish_Suri_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-semibold text-xs sm:text-sm transition-all shadow-[0_4px_16px_rgba(234,88,12,0.3)] hover:shadow-[0_6px_22px_rgba(234,88,12,0.4)]"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>

              <button
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-300/90 hover:border-orange-500/50 text-stone-800 font-mono text-xs sm:text-sm transition-all shadow-xs group"
              >
                <Terminal size={14} className="text-orange-600 group-hover:scale-110 transition-transform" />
                <span>Terminal</span>
                <kbd className="text-[10px] text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded border border-stone-200 ml-1">
                  ⌘K
                </kbd>
              </button>

              <a
                href={`mailto:${PORTFOLIO_OWNER.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-stone-600 hover:text-stone-900 text-xs sm:text-sm font-medium transition-colors hover:bg-stone-100/60"
              >
                <span>Get in touch</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive System Architecture & Telemetry Card */}
          <div className="lg:col-span-5">
            <HeroSystemCard />
          </div>
        </div>

        {/* Verified Telemetry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {telemetryMetrics.map((item) => (
            <div
              key={item.label}
              className="warm-card p-4 rounded-2xl transition-all hover:translate-y-[-2px] group relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl sm:text-3xl font-bold font-mono tracking-tight text-stone-900 group-hover:text-orange-600 transition-colors">
                  {item.value}
                </span>
                <div className={`p-1.5 rounded-lg border ${item.badgeColor}`}>
                  {item.icon}
                </div>
              </div>
              <div className="text-xs font-semibold text-stone-800 mb-1">
                {item.label}
              </div>
              <div className="text-[11px] text-stone-500 font-mono leading-tight">
                {item.meta}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
