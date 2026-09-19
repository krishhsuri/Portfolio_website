"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

type SystemTab = "matchbook" | "orbit" | "finlagx" | "aegis" | "litlens";

const TABS: { id: SystemTab; label: string }[] = [
  { id: "matchbook", label: "Matchbook" },
  { id: "orbit", label: "Orbit" },
  { id: "finlagx", label: "FinLagX" },
  { id: "aegis", label: "Aegis" },
  { id: "litlens", label: "LitLens" },
];

export default function HeroSystemCard() {
  const [activeTab, setActiveTab] = useState<SystemTab>("matchbook");

  return (
    <div className="warm-card rounded-2xl border border-stone-300/80 shadow-[0_12px_36px_rgba(40,25,10,0.06)] overflow-hidden flex flex-col font-mono text-xs">
      {/* Window chrome */}
      <div className="bg-[#F5EFEB] px-4 py-3 border-b border-stone-200/80 flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full bg-orange-500/80 border border-orange-600/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 border border-amber-600/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-stone-400/80 border border-stone-500/30" />
        <span className="text-[11px] text-stone-500 font-bold ml-1.5">
          system_telemetry.rs
        </span>
      </div>

      {/* Project tabs — all five independent builds, no internships */}
      <div className="bg-[#F5EFEB] px-3 pb-2.5 flex flex-wrap gap-0.5">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-2 py-1 rounded-md text-[10px] font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-white text-orange-700 shadow-xs"
                : "text-stone-600 hover:text-stone-900 hover:bg-white/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Card Body */}
      <div className="p-5 bg-white space-y-4 min-h-[248px]">
        {activeTab === "matchbook" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">ENGINE: Rust Core / PyO3 FFI</span>
              <span className="text-orange-700 font-bold">LATENCY: 0.82µs</span>
            </div>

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
                SPREAD: $0.03 · DETERMINISTIC MATCH · 0 ALLOC/EVENT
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

        {activeTab === "finlagx" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">FORECAST: 22+ Instruments · 10Y</span>
              <span className="text-orange-700 font-bold">WALK-FORWARD 80/20</span>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex justify-between mb-1">
                  <span>LSTM</span>
                  <span className="text-stone-500">DIR 0.61</span>
                </div>
                <div className="h-1.5 rounded-full bg-stone-200 overflow-hidden">
                  <div className="h-full w-[61%] bg-amber-500/80" />
                </div>
              </div>
              <div className="bg-orange-50/60 p-2 rounded-lg border border-orange-200/60">
                <div className="flex justify-between mb-1 font-semibold text-orange-900">
                  <span>TCN (best)</span>
                  <span className="text-orange-700">DIR 0.63</span>
                </div>
                <div className="h-1.5 rounded-full bg-orange-100 overflow-hidden">
                  <div className="h-full w-[63%] bg-orange-600" />
                </div>
              </div>
              <div className="bg-stone-50 p-2 rounded-lg border border-stone-200/70">
                <div className="flex justify-between mb-1">
                  <span>Transformer</span>
                  <span className="text-stone-500">DIR 0.59</span>
                </div>
                <div className="h-1.5 rounded-full bg-stone-200 overflow-hidden">
                  <div className="h-full w-[59%] bg-stone-400" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-orange-50/60 border border-orange-200/60">
                <span className="text-stone-500 block">Lead-Lag Pair</span>
                <span className="font-bold text-orange-900">GOLD → SPX +18h</span>
              </div>
              <div className="p-2 rounded-lg bg-orange-50/60 border border-orange-200/60">
                <span className="text-stone-500 block">Validation</span>
                <span className="font-bold text-orange-900">No Lookahead Split</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "aegis" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">CLUSTER: K3s · OCI ARM A1</span>
              <span className="text-emerald-700 font-bold">p50 MTTR: 11s</span>
            </div>

            <div className="space-y-1.5 text-[11px]">
              <div className="flex items-center justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-200/60">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="font-semibold text-stone-900">pod/api-7f2</span>
                </div>
                <span className="text-emerald-700">READY 1/1</span>
              </div>
              <div className="flex items-center justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-200/60">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="font-semibold text-stone-900">pod/worker-3c1</span>
                </div>
                <span className="text-emerald-700">READY 1/1</span>
              </div>
              <div className="flex items-center justify-between bg-rose-50/70 p-2 rounded-lg border border-rose-200/70 text-rose-900">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <span className="font-semibold">pod/ingress-9a4</span>
                </div>
                <span className="font-mono">QUARANTINE</span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 text-[10px] space-y-1">
              <div className="flex justify-between">
                <span className="text-stone-700 font-semibold">LLM class: INTRUSION</span>
                <span className="text-rose-700 font-bold">CONF 0.91</span>
              </div>
              <div className="text-stone-500">
                Cilium NetworkPolicy isolate · state preserved · Llama 3.2 RAG
              </div>
            </div>
          </div>
        )}

        {activeTab === "litlens" && (
          <div className="space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between text-[11px] border-b border-stone-100 pb-2">
              <span className="text-stone-500">SESSION: CAP Theorem · chess</span>
              <span className="text-orange-700 font-bold">DEPTH: ELI5</span>
            </div>

            <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-200/80 text-[11px] space-y-2">
              <div className="flex justify-between text-stone-500">
                <span>ELI5</span>
                <span>Expert</span>
              </div>
              <div className="flex gap-1">
                <div className="h-1.5 flex-1 rounded-full bg-orange-600" />
                <div className="h-1.5 flex-1 rounded-full bg-stone-200" />
                <div className="h-1.5 flex-1 rounded-full bg-stone-200" />
                <div className="h-1.5 flex-1 rounded-full bg-stone-200" />
                <div className="h-1.5 flex-1 rounded-full bg-stone-200" />
              </div>
              <p className="text-stone-700 leading-relaxed">
                Like a chess king that can&apos;t castle if you&apos;ve already moved it — you can pick two of consistency, availability, partition-tolerance, never all three.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-lg bg-emerald-50/60 border border-emerald-200/60">
                <span className="text-stone-500 block">Grounding</span>
                <span className="font-bold text-emerald-800">Wiki ✓  arXiv ✓</span>
              </div>
              <div className="p-2 rounded-lg bg-orange-50/60 border border-orange-200/60">
                <span className="text-stone-500 block">Overthink flags</span>
                <span className="font-bold text-orange-900">regen 1 · depth 0</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-[#F5EFEB] px-4 py-2 border-t border-stone-200/80 flex items-center justify-between text-[10px] text-stone-500">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-medium text-stone-700">LIVE PROJECT PREVIEW</span>
        </div>
        <span>CLICK TABS TO EXPLORE</span>
      </div>
    </div>
  );
}
