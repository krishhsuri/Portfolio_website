"use client";

import React from "react";
import { 
  TrendingUp, 
  Server, 
  Sparkles, 
  CheckCircle2, 
} from "lucide-react";

export default function EngineeringSpectrum() {
  const disciplines = [
    {
      number: "01",
      title: "Low-Latency Systems & Performance",
      tagline: "Microsecond determinism, zero-copy interop, and statistically validated modeling.",
      icon: <TrendingUp className="text-orange-600" size={22} />,
      accentBorder: "border-orange-200/80 hover:border-orange-400",
      accentBadge: "bg-orange-50 text-orange-800 border-orange-200",
      keySystems: [
        {
          title: "Deterministic Matching Engine (Matchbook)",
          description: "In-memory Rust engine using BTreeMap price levels and FIFO queue priority for predictable O(log n) matching. Exposes zero-copy PyO3 bindings with 50+ Rust unit and invariant specs passing."
        },
        {
          title: "Discrete-Event Latency Simulation",
          description: "Min-heap event scheduler that models real network round-trips instead of instantaneous execution, plus integer-only accounting to avoid float drift across millions of events."
        },
        {
          title: "Statistical Signal Research (WorldQuant BRAIN)",
          description: "Research Consultant formulating, testing, and submitting 40+ statistical prediction models over large-scale global equity datasets, judged strictly out-of-sample."
        },
        {
          title: "Financial Time-Series Modeling (FinLagX)",
          description: "10-year tick and macroeconomic feature ingestion into TimescaleDB; trained PyTorch LSTM/TCN/Transformer architectures with walk-forward validation."
        },
      ],
      tech: ["Rust", "PyO3", "Python", "Polars", "PyTorch", "TimescaleDB", "Criterion", "proptest"],
    },
    {
      number: "02",
      title: "Backend & Data Infrastructure",
      tagline: "Monorepo services, multi-tenant RBAC, transactional ETL, and async queues.",
      icon: <Server className="text-amber-700" size={22} />,
      accentBorder: "border-amber-200/80 hover:border-amber-400",
      accentBadge: "bg-amber-50 text-amber-800 border-amber-200",
      keySystems: [
        {
          title: "Enterprise Platform Systems & Multi-Tenant RBAC (ATRISI)",
          description: "Architected enterprise access control with granular route-level gating, TOTP 2FA, and tenant-scoped database queries; designed transactional CRM lead ingestion ETL and resolved worker queue memory bottlenecks."
        },
        {
          title: "Multi-Tenant RBAC & Security",
          description: "Architected enterprise access control with granular route-level gating, tenant-scoped database queries, TOTP 2FA, and centralized permission registries."
        },
        {
          title: "Transactional Bronze/Silver/Gold ETL",
          description: "Engineered CRM lead ingestion pipeline with transactional multi-table commits and custom quote-aware SQL statement splitters for idempotent migrations."
        },
        {
          title: "Distributed Queues & Worker Scaling",
          description: "Resolved recurring BullMQ worker OOM crashes by replacing buffer serialization with storage keys; built Celery + Redis async queues for concurrent tasks."
        },
      ],
      tech: ["Fastify", "FastAPI", "PostgreSQL", "Drizzle ORM", "Redis", "BullMQ", "Celery", "Docker", "Railway"],
    },
    {
      number: "03",
      title: "Applied AI & Retrieval Architectures",
      tagline: "Production RAG, schema-aware query agents, multi-provider failover, and cascaded NLP.",
      icon: <Sparkles className="text-rose-600" size={22} />,
      accentBorder: "border-rose-200/80 hover:border-rose-400",
      accentBadge: "bg-rose-50 text-rose-800 border-rose-200",
      keySystems: [
        {
          title: "Production RAG & Vector Search",
          description: "Engineered hybrid retrieval combining Reciprocal Rank Fusion (RRF), HyDE query expansion, and adaptive chunking over pgvector for high precision."
        },
        {
          title: "GraphRAG & Natural Language SQL Agent",
          description: "Built an NLQ agent extracting subgraphs of table nodes and relationship edges to generate safe SQL queries against live databases without full schema dumps."
        },
        {
          title: "Multi-Provider Failover Gateway",
          description: "Unified LLM routing layer (OpenAI, Anthropic, Groq, Ollama) with automatic failover on 429 rate limits and TPM caps, backed by OpenTelemetry tracing."
        },
        {
          title: "Cascaded Classification Pipeline (Orbit)",
          description: "4-stage pipeline (QuickFilter → spaCy NER → Pattern Matching → Llama-3-8B fallback) achieving 87% precision at 150ms latency with minimal token spend."
        },
      ],
      tech: ["pgvector", "LangChain", "GraphRAG", "spaCy NER", "Llama-3-8B", "Groq API", "OpenTelemetry", "Redis"],
    },
  ];

  return (
    <section id="spectrum" className="py-16 sm:py-24 px-4 sm:px-6 relative border-b border-stone-200/60">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono text-orange-800 bg-orange-50 border border-orange-200/80 mb-2 uppercase tracking-wider font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              Engineering Spectrum
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900">
              What I Actually Build & Solve
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 max-w-md">
            A comprehensive view of the systems, data pipelines, and intelligent architectures I engineer across production and research.
          </p>
        </div>

        {/* 3 Discipline Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {disciplines.map((d) => (
            <div
              key={d.number}
              className={`warm-card rounded-2xl p-6 transition-all duration-300 hover:translate-y-[-2px] flex flex-col justify-between border ${d.accentBorder}`}
            >
              <div>
                {/* Top Badge & Number */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-stone-50 border border-stone-200/80 shadow-xs">
                      {d.icon}
                    </div>
                    <span className="text-xs font-mono font-bold text-stone-400">
                      {"// "}{d.number}
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold ${d.accentBadge}`}>
                    Core Discipline
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-lg font-bold text-stone-900 mb-1.5 leading-snug">
                  {d.title}
                </h3>
                <p className="text-xs text-stone-600 mb-5 leading-relaxed">
                  {d.tagline}
                </p>

                {/* Key Systems List */}
                <div className="space-y-3.5 mb-6">
                  {d.keySystems.map((item, idx) => (
                    <div key={idx} className="text-xs">
                      <div className="font-semibold text-stone-900 flex items-start gap-1.5 mb-0.5">
                        <CheckCircle2 size={13} className="text-orange-600 shrink-0 mt-0.5" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-[11px] text-stone-500 pl-5 leading-normal">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Badges Footer */}
              <div className="pt-4 border-t border-stone-100">
                <div className="text-[10px] font-mono uppercase tracking-wider text-stone-400 font-semibold mb-2">
                  Key Technologies & Tools
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {d.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-stone-50 text-stone-700 border border-stone-200/80 font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
