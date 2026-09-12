"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

type SystemTab = "matchbook" | "orbit" | "atrisi";

export default function HeroSystemCard() {
  const [activeTab, setActiveTab] = useState<SystemTab>("matchbook");

  return (
    <div className="warm-card rounded-2xl border border-stone-300/80 shadow-[0_12px_36px_rgba(40,25,10,0.06)] overflow-hidden flex flex-col font-mono text-xs">
      {/* Card Header with macOS style dots and tabs */}
      <div className="bg-[#F5EFEB] px-4 py-3 border-b border-stone-200/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500/80 border border-orange-600/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 border border-amber-600/30" />
          <span className="w-2.5 h-2.5 rounded-full bg-stone-400/80 border border-stone-500/30" />
          <span className="text-[11px] text-stone-500 font-bold ml-1.5 hidden sm:inline">
            system_telemetry.rs
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-stone-200/60 p-0.5 rounded-lg">
          <button
            onClick={() => setActiveTab("matchbook")}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-all ${
              activeTab === "matchbook"
                ? "bg-white text-orange-700 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Matchbook LOB
          </button>
          <button
            onClick={() => setActiveTab("orbit")}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-all ${
              activeTab === "orbit"
                ? "bg-white text-orange-700 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            Orbit NLP
          </button>
          <button
            onClick={() => setActiveTab("atrisi")}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-all ${
              activeTab === "atrisi"
                ? "bg-white text-orange-700 shadow-xs"
                : "text-stone-600 hover:text-stone-900"
            }`}
          >
            ATRISI Gateway
          </button>
        </div>
      </div>

      {/* Card Body - Content changes with selected tab */}
      <div className="p-5 bg-white space-y-4">
        {activeTab === "matchbook" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">ENGINE: Rust Core / PyO3 FFI</span>
              <span className="text-orange-700 font-bold">LATENCY: 0.82µs</span>
            </div>

            {/* Depth Ladder Display */}
            <div className="space-y-1 bg-stone-50 p-2.5 rounded-xl border border-stone-200/80 text-[11px]">
              <div className="flex justify-between text-rose-600 font-semibold">
                <span>ASK [182.55]</span>
                <span>2,400 SHARES · FIFO Q:1</span>
              </div>
              <div className="flex justify-between text-rose-500">
                <span>ASK [182.52]</span>
                <span>1,200 SHARES · FIFO Q:2</span>
              </div>
              <div className="py-1 my-0.5 border-y border-stone-200 text-center text-[10px] text-stone-500 tracking-wider">
                SPREAD: $0.03 (Avellaneda-Stoikov Model Active)
              </div>
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>BID [182.49]</span>
                <span>1,800 SHARES · FIFO Q:1</span>
              </div>
              <div className="flex justify-between text-emerald-500">
                <span>BID [182.46]</span>
                <span>3,500 SHARES · FIFO Q:3</span>
              </div>
            </div>

            {/* Micro Specs */}
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-orange-50/60 border border-orange-200/60">
                <span className="text-stone-500 block">Queue Priority</span>
                <span className="font-bold text-orange-900">BTreeMap + FIFO</span>
              </div>
              <div className="p-2 rounded-lg bg-orange-50/60 border border-orange-200/60">
                <span className="text-stone-500 block">Fee Accounting</span>
                <span className="font-bold text-orange-900">Integer Basis Points</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "orbit" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">PIPELINE: 4-Stage Cascaded ML</span>
              <span className="text-orange-700 font-bold">AVG INFERENCE: 142ms</span>
            </div>

            {/* Pipeline Stages */}
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  <span>1. QuickFilter (Rules)</span>
                </div>
                <span className="text-stone-500 font-mono">0.4ms · PASS</span>
              </div>
              <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  <span>2. spaCy NER (Entities)</span>
                </div>
                <span className="text-stone-500 font-mono">48ms · CONF 0.94</span>
              </div>
              <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={12} className="text-emerald-600" />
                  <span>3. Pattern Matcher</span>
                </div>
                <span className="text-stone-500 font-mono">12ms · MATCHED</span>
              </div>
              <div className="flex items-center justify-between bg-orange-50/60 p-2 rounded-lg border border-orange-200/60 text-orange-900">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  <span>4. Llama-3-8B (Groq)</span>
                </div>
                <span className="text-orange-700 font-mono">STANDBY (0 COST)</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[10px] text-stone-500 pt-1">
              <span>Precision: 87% (500+ emails)</span>
              <span>OAuth 2.0 AES-256</span>
            </div>
          </div>
        )}

        {activeTab === "atrisi" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">GATEWAY: Multi-Provider Failover</span>
              <span className="text-emerald-700 font-bold">STATUS: 100% HEALTHY</span>
            </div>

            {/* Provider Route Status */}
            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-200/60">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="font-semibold text-stone-900">Claude-3.5 Sonnet</span>
                </div>
                <span className="text-emerald-700">PRIMARY · HTTP 200</span>
              </div>
              <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                  <span>OpenAI GPT-4o</span>
                </div>
                <span className="text-stone-500">FAILOVER READY</span>
              </div>
              <div className="flex items-center justify-between bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                  <span>Groq / Ollama</span>
                </div>
                <span className="text-stone-500">LOCAL & FAST TIER</span>
              </div>
            </div>

            {/* Feature Tags */}
            <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-[10px] space-y-1">
              <div className="text-stone-700 font-semibold">Production RAG Engine:</div>
              <div className="text-stone-500">
                GraphRAG Subgraphs → pgvector (HyDE + RRF) → Langfuse OTel
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer Status Bar */}
      <div className="bg-[#F5EFEB] px-4 py-2 border-t border-stone-200/80 flex items-center justify-between text-[10px] text-stone-500">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium text-stone-700">LIVE SYSTEM PREVIEW</span>
        </div>
        <span>CLICK TABS TO EXPLORE</span>
      </div>
    </div>
  );
}
