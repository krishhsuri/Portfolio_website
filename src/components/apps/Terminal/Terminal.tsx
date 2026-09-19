"use client";

import React, { useState, useRef, useEffect } from "react";
import { useDesktop } from "@/context/DesktopContext";
import { PORTFOLIO_OWNER, SKILL_CATEGORIES } from "@/data/portfolioData";

interface TerminalLine {
  type: "input" | "output" | "system" | "error" | "ascii";
  text?: string;
  asciiLines?: string[];
}

const WELCOME_BANNER: TerminalLine[] = [
  { type: "system", text: "Last login: Sat Sep 12 16:30:00 on ttys001" },
  { type: "system", text: "Welcome to KrishOS Terminal v2.6.0 (Darwin arm64-apple-darwin23.4)" },
  { type: "system", text: "Type 'help' to see available commands or explore projects." },
];

export default function Terminal() {
  const { openApp } = useDesktop();
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME_BANNER);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    // Add command to history
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    // Append input line
    const newLines: TerminalLine[] = [...lines, { type: "input", text: trimmed }];

    const [cmd, ...args] = trimmed.toLowerCase().split(" ");

    switch (cmd) {
      case "help":
        newLines.push({
          type: "output",
          text: `Available commands:
  whoami        Display candidate profile summary
  ls            List directories & files
  cat <target>  Read file/project (e.g. 'cat atrisi', 'cat matchbook', 'cat skills')
  open <app>    Launch Mac app ('open finder', 'open notes', 'open resume')
  contact       Display direct contact channels & email
  status        Display real-time verification & internship status
  clear         Clear the terminal screen
  sudo hire     Initialize employment offer protocol`,
        });
        break;

      case "whoami":
        newLines.push({
          type: "output",
          text: `${PORTFOLIO_OWNER.name} — ${PORTFOLIO_OWNER.title}
Location: ${PORTFOLIO_OWNER.location}
Status: ${PORTFOLIO_OWNER.status}
Education: ${PORTFOLIO_OWNER.education.degree}, ${PORTFOLIO_OWNER.education.institution}`,
        });
        break;

      case "ls":
        newLines.push({
          type: "output",
          text: `drwxr-xr-x  projects/
drwxr-xr-x  experience/
-rw-r--r--  atrisi_monorepo.json (713 commits, 901 files)
-rw-r--r--  matchbook_engine.rs (50 Rust / 63 Python tests)
-rw-r--r--  skills.json
-rw-r--r--  resume.pdf`,
        });
        break;

      case "cat":
        const target = args[0];
        if (!target) {
          newLines.push({ type: "error", text: "usage: cat <filename> (e.g. 'cat atrisi', 'cat matchbook')" });
        } else if (target.includes("atrisi")) {
          newLines.push({
            type: "ascii",
            asciiLines: [
              "============================================================",
              "  ATRISI EDUCATION / JoaLLM PRODUCTION SCORECARD",
              "============================================================",
              "  • Total Commits:     713 across 8 branches (3-month tenure)",
              "  • Codebase Size:     901 source files (8.31 MB TypeScript/SQL)",
              "  • Backend Stack:     Fastify • PostgreSQL • Drizzle ORM • BullMQ",
              "  • Production RAG:    RRF • HyDE • GraphRAG • pgvector search",
              "  • Media AI Engine:   Whisper ASR • LLaMA 4 Scout multimodal vision",
              "  • Centralized AI:    ai-pipeline.ts runner w/ multi-provider failover",
              "  • Observability:     Langfuse OpenTelemetry distributed tracing",
              "  • Database:          58 SQL migrations • quote-aware statement splitter",
              "============================================================",
            ],
          });
        } else if (target.includes("matchbook")) {
          newLines.push({
            type: "ascii",
            asciiLines: [
              "============================================================",
              "  MATCHBOOK: LOW-LATENCY IN-MEMORY MATCHING ENGINE (RUST)",
              "============================================================",
              "  • Core Engine:       Rust (engine-core) via BTreeMap price levels",
              "  • Python FFI:        PyO3 + maturin zero-copy bindings",
              "  • Determinism:       Strict FIFO time priority, integer-only accounting",
              "  • Realism Engine:    FIFO queue-ahead walk & discrete latency heap",
              "  • Verified Tests:    50 Rust tests passing (invariants & golden)",
              "  • Strategy Tests:    63 Python tests passing (P&L & execution)",
              "  • Status:            Phase 1 & 2 Complete (0 failures, 0 warnings)",
              "============================================================",
            ],
          });
        } else if (target.includes("skills")) {
          newLines.push({
            type: "output",
            text: JSON.stringify(SKILL_CATEGORIES, null, 2),
          });
        } else if (target.includes("resume")) {
          newLines.push({
            type: "output",
            text: "Resume ready. Type 'open resume' to view full PDF document in Preview app.",
          });
        } else {
          newLines.push({ type: "error", text: `cat: ${target}: No such file or directory` });
        }
        break;

      case "open":
        const appTarget = args[0];
        if (appTarget === "finder") {
          openApp("finder");
          newLines.push({ type: "system", text: "Launching Finder app..." });
        } else if (appTarget === "notes") {
          openApp("notes");
          newLines.push({ type: "system", text: "Launching Notes app..." });
        } else if (appTarget === "resume" || appTarget === "preview") {
          openApp("preview");
          newLines.push({ type: "system", text: "Launching Resume Preview..." });
        } else if (appTarget === "settings") {
          openApp("settings");
          newLines.push({ type: "system", text: "Launching System Settings..." });
        } else {
          newLines.push({ type: "error", text: `open: unknown application '${appTarget}'` });
        }
        break;

      case "contact":
        newLines.push({
          type: "output",
          text: `Direct Contact Channels:
  Email:    ${PORTFOLIO_OWNER.email}
  Phone:    ${PORTFOLIO_OWNER.phone}
  GitHub:   ${PORTFOLIO_OWNER.github}
  LinkedIn: ${PORTFOLIO_OWNER.linkedin}`,
        });
        break;

      case "status":
        newLines.push({
          type: "output",
          text: `Current Engineering Status:
  • ATRISI: Applied AI Intern (June 2026 – Aug 2026)
  • WorldQuant BRAIN: Official Research Consultant (Aug 2026 – Present, 40+ models passed Gold)
  • Matchbook: Phase 1 & 2 Complete (50 Rust / 63 Python tests green)
  • Candidate: Open to Relocation & Remote Roles`,
        });
        break;

      case "sudo":
        if (args[0] === "hire") {
          newLines.push({
            type: "system",
            text: `[AUTH SUCCEEDED]
Initiating high-impact offer protocol for Krish Suri...
✓ Superpowers verified.
✓ 713 commits and 901 files analyzed.
✓ Ready to deploy. Email dispatch initiated to ${PORTFOLIO_OWNER.email}!`,
          });
        } else {
          newLines.push({ type: "error", text: "sudo: permission denied. Try 'sudo hire'" });
        }
        break;

      case "clear":
        setLines([]);
        setInputVal("");
        return;

      default:
        newLines.push({
          type: "error",
          text: `zsh: command not found: ${cmd}. Type 'help' for available commands.`,
        });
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
        const nextIdx = historyIndex + 1 < history.length ? historyIndex + 1 : historyIndex;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(history[history.length - 1 - nextIdx] || "");
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal("");
      }
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="h-full w-full bg-black/95 text-slate-100 font-mono text-xs p-4 overflow-y-auto select-text space-y-2 cursor-text"
    >
      {lines.map((line, index) => {
        if (line.type === "input") {
          return (
            <div key={index} className="flex items-center gap-2">
              <span className="text-cyan-400 font-bold shrink-0">krish@macbook-pro ~ %</span>
              <span className="text-white font-medium">{line.text}</span>
            </div>
          );
        }
        if (line.type === "system") {
          return (
            <div key={index} className="text-slate-400 leading-relaxed">
              {line.text}
            </div>
          );
        }
        if (line.type === "error") {
          return (
            <div key={index} className="text-rose-400 leading-relaxed">
              {line.text}
            </div>
          );
        }
        if (line.type === "ascii") {
          return (
            <div key={index} className="bg-slate-950 p-2 rounded border border-cyan-900/40 text-cyan-300 space-y-0.5 my-1">
              {line.asciiLines?.map((al, ai) => (
                <div key={ai} className="whitespace-pre font-mono text-[11px]">
                  {al}
                </div>
              ))}
            </div>
          );
        }
        return (
          <div key={index} className="text-slate-200 whitespace-pre-wrap leading-relaxed">
            {line.text}
          </div>
        );
      })}

      {/* Active input line */}
      <div className="flex items-center gap-2 pt-1">
        <span className="text-cyan-400 font-bold shrink-0">krish@macbook-pro ~ %</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="flex-1 bg-transparent text-white focus:outline-none border-none p-0 font-mono text-xs"
        />
      </div>

      <div ref={terminalEndRef} />
    </div>
  );
}
