"use client";

import React, { useState, useRef, useEffect } from "react";
import { X, Terminal as TerminalIcon, CornerDownLeft } from "lucide-react";
import { PORTFOLIO_OWNER, SKILL_CATEGORIES } from "@/data/portfolioData";

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface TerminalLine {
  type: "input" | "output" | "system" | "error";
  text?: string;
}

const INITIAL_OUTPUT: TerminalLine[] = [
  { type: "system", text: "KrishOS Engineering Console [Version 2.6.0-release]" },
  { type: "system", text: "Connected to Darwin x86_64 / arm64 systems runner." },
  { type: "system", text: "Type 'help' for available commands or 'whoami' for candidate summary." },
];

export default function TerminalDrawer({ isOpen, onClose }: TerminalDrawerProps) {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_OUTPUT);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  if (!isOpen) return null;

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const newLines: TerminalLine[] = [...lines, { type: "input", text: trimmed }];
    const cmd = trimmed.toLowerCase();

    switch (cmd) {
      case "help":
        newLines.push({
          type: "output",
          text: `Available commands:
  whoami        Display candidate profile summary
  research      WorldQuant BRAIN consultant credentials & stats
  matchbook     Rust/PyO3 low-latency matching engine architecture specs
  atrisi        ATRISI platform systems & architecture
  stack         Engineering skills & technologies
  resume        Download official resume PDF
  contact       Display email and communications channels
  hire          Initialize employment protocol
  clear         Clear console output`,
        });
        break;

      case "whoami":
        newLines.push({
          type: "output",
          text: `Krish Suri
Role: Software & AI/ML Systems Engineer
Education: B.Tech CSE @ Jaypee Institute of Information Technology (2023 - 2027)
Location: New Delhi, India (Open to Remote & Global Relocation)
Status: WorldQuant BRAIN Consultant • Applied AI Intern @ ATRISI Education`,
        });
        break;

      case "research":
        newLines.push({
          type: "output",
          text: `[WorldQuant BRAIN Research]
Status: Official Research Consultant
Since: Aug 2026 – Present
Models Submitted: 40+ statistical prediction models
Dataset: Global equity cross-sections (price/volume, fundamentals, analyst data)
Evaluation: Risk-adjusted return, drawdown control, stability, zero lookahead bias`,
        });
        break;

      case "matchbook":
        newLines.push({
          type: "output",
          text: `[Matchbook Low-Latency Matching Engine]
Repository: Building Privately in Rust
Core Engine: Rust (BTreeMap price levels, VecDeque FIFO order queues)
Bindings: PyO3 zero-copy Python bindings via maturin
Simulation: Discrete-event min-heap wire latency & integer-only accounting`,
        });
        break;

      case "atrisi":
        newLines.push({
          type: "output",
          text: `[ATRISI Education Platform]
Duration: 3 Months (June 2026 – Aug 2026)
Scope: Multi-Tenant RBAC, Multi-Provider LLM Gateway, Production RAG & ETL
Stack: Fastify, Drizzle ORM, PostgreSQL, pgvector, BullMQ, Redis, React 18
Key Systems: RRF + HyDE RAG engine, GraphRAG Text-to-SQL, Langfuse OTel tracing`,
        });
        break;

      case "stack":
        const allSkills = SKILL_CATEGORIES.map(
          (c) => `${c.title}:\n  ${c.skills.join(", ")}`
        ).join("\n\n");
        newLines.push({
          type: "output",
          text: allSkills,
        });
        break;

      case "resume":
        newLines.push({
          type: "output",
          text: "Triggering download for /resume.pdf...",
        });
        const link = document.createElement("a");
        link.href = "/resume.pdf";
        link.download = "Krish_Suri_Resume.pdf";
        link.click();
        break;

      case "contact":
        newLines.push({
          type: "output",
          text: `Email:    ${PORTFOLIO_OWNER.email}
Phone:    ${PORTFOLIO_OWNER.phone}
GitHub:   ${PORTFOLIO_OWNER.github}
LinkedIn: ${PORTFOLIO_OWNER.linkedin}`,
        });
        break;

      case "hire":
        newLines.push({
          type: "output",
          text: `[PROTOCOL INITIATED]
Thank you for your interest in hiring Krish Suri.
Status: Actively interviewing for Systems Engineering, Applied AI, and Full-Stack roles.
Next step: Send an introductory email to ${PORTFOLIO_OWNER.email} or connect on LinkedIn.`,
        });
        break;

      case "clear":
        setLines([]);
        setInputVal("");
        return;

      default:
        newLines.push({
          type: "error",
          text: `zsh: command not found: ${trimmed}. Type 'help' for available commands.`,
        });
        break;
    }

    setLines(newLines);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInputVal(history[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < history.length) {
          setHistoryIndex(nextIndex);
          setInputVal(history[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setInputVal("");
        }
      }
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-md animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl h-[520px] bg-[#141210] border border-orange-500/25 rounded-2xl flex flex-col shadow-2xl overflow-hidden font-mono text-xs"
      >
        {/* Title Bar */}
        <div className="h-10 px-4 bg-[#1c1917] border-b border-white/10 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="text-stone-300 font-semibold ml-2 flex items-center gap-1.5">
              <TerminalIcon size={13} className="text-orange-400" />
              krish@systems-runner ~ zsh
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-stone-400 hover:text-white"
            aria-label="Close terminal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Console Log Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 text-stone-300">
          {lines.map((line, index) => {
            if (line.type === "input") {
              return (
                <div key={index} className="flex items-center gap-2 text-white">
                  <span className="text-orange-400 font-semibold">krish@systems ~ %</span>
                  <span>{line.text}</span>
                </div>
              );
            }
            if (line.type === "system") {
              return (
                <div key={index} className="text-stone-400 leading-tight">
                  {line.text}
                </div>
              );
            }
            if (line.type === "error") {
              return (
                <div key={index} className="text-rose-400 leading-tight">
                  {line.text}
                </div>
              );
            }
            return (
              <pre
                key={index}
                className="text-stone-200 whitespace-pre-wrap font-mono leading-relaxed bg-black/40 p-2.5 rounded-lg border border-white/5"
              >
                {line.text}
              </pre>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Bar */}
        <div className="h-11 px-4 bg-[#181513] border-t border-white/10 flex items-center gap-2">
          <span className="text-orange-400 font-semibold shrink-0">krish@systems ~ %</span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help', 'research', 'matchbook', 'atrisi'..."
            className="flex-1 bg-transparent text-white focus:outline-none placeholder:text-stone-500 font-mono"
            autoFocus
          />
          <button
            onClick={() => handleCommand(inputVal)}
            className="p-1 text-stone-400 hover:text-orange-400"
          >
            <CornerDownLeft size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
