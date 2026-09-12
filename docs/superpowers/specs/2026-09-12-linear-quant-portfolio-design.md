# Design Spec: Linear / Quant Systems Studio Portfolio Rebuild

**Date:** 2026-09-12  
**Target:** Krish Suri's Personal Portfolio Website  
**Aesthetic Style:** High-end Linear / Vercel / Quant Systems Studio (Dark mode, Bento Grid, Telemetry Tickers, Minimalist Typography, Interactive Terminal Drawer)  
**Primary Goal:** Transform the portfolio into a blisteringly fast, rock-solid, high-prestige systems & quant engineer portfolio that highlights verified real-world accomplishments (WorldQuant BRAIN Consultant, ATRISI 713 commits, Matchbook Rust LOB, Orbit, FinLagX).

---

## 1. Engine Stability & Memory Management (Zero OOM)
- **Problem:** Next.js 16.1.6 Turbopack dev server on Windows exhausts memory (OOM heap crash) due to heavy legacy 3D WebGL dependencies (`@react-three/fiber`, `@react-three/drei`, `three`) and Turbopack AST retention.
- **Solution:**
  1. Prune `@react-three/fiber`, `@react-three/drei`, and `three` from `package.json`.
  2. Remove legacy unused 3D component files (e.g. `src/components/Scene3D/Scene3D.tsx`).
  3. Configure `"dev": "next dev --webpack"` in `package.json` for lightweight, deterministic, zero-leak development on Windows.
  4. Clean `.next` build cache.

---

## 2. Visual Design System
- **Backgrounds:** Pitch black `#030712`, elevated surfaces `#0b0f19` and `#111827`, glass cards `bg-slate-900/40 backdrop-blur-xl border border-white/10 hover:border-white/20`.
- **Accents:**
  - Quant Emerald (`#10b981`): Alpha generation, WorldQuant BRAIN, live indicators.
  - Systems Cyan (`#06b6d4`): Matchbook Rust engine, fast order matching.
  - Electric Violet (`#8b5cf6`): ATRISI AI Monorepo, RAG pipelines, LLM gateway.
- **Typography:**
  - Sans: Apple SF Pro / Inter / Geist Sans for modern editorial readability.
  - Monospace: `JetBrains Mono` / `SF Mono` for data tables, metrics, code snippets, and terminal output.
- **Navigation:**
  - Floating pill navbar at top with logo `KS`, nav links (`Systems`, `Experience`, `Research`, `Writing`, `Resume`), status indicator `🟢 Available`, and a quick terminal toggle `[>_ Terminal]`.

---

## 3. Architecture & Section Breakdown

### A. Hero Section with Real-Time Telemetry
- **Identity:** Krish Suri — Systems, AI/ML, and Quantitative Software Engineer.
- **Tagline:** Engineering high-throughput limit order books, multi-provider LLM production monorepos, and quantitative alpha models.
- **Verified Metric Strip:**
  1. `40+` Alphas Submitted · WorldQuant BRAIN Consultant (Gold Threshold)
  2. `713` Commits / `901` Files · ATRISI Monorepo (Applied AI Intern)
  3. `50 / 63` Tests Passing · Matchbook LOB Lab (Rust + PyO3)
  4. `200+` Daily Automations · Terai DataLabs (AI/ML Intern)
- **Action CTAs:** `[Download Resume PDF]`, `[Launch Quant Console (Cmd+K)]`, `[Get in Touch]`.

### B. Flagship Systems (Interactive Bento Grid)
1. **Matchbook (High-Frequency Limit Order Book & Market Making Lab):**
   - Rust core (`OrderBook`, `PriceLevel`, `BTreeMap` order queue, Avellaneda-Stoikov quoting model).
   - PyO3 Python bindings for quantitative strategy research.
   - Architecture metrics: Sub-microsecond matching latency, 50 Rust tests / 63 Python tests passing.
   - High-prestige architecture case study (no raw proprietary code exposed).
2. **ATRISI Education / JoaLLM Platform (Production AI Institutional OS):**
   - 10-month production monorepo: 54 services, 58 migrations, Fastify, PostgreSQL + pgvector, Redis BullMQ.
   - RAG Pipeline: Reciprocal Rank Fusion (RRF), HyDE, chunk reranking.
   - Multi-model orchestration: Whisper audio ingestion, LLaMA 4 Scout, centralized AI runner with Langfuse tracing & failover.
3. **Orbit (Autonomous Gmail Classifier & Real-Time Kanban):**
   - 4-stage ML pipeline (QuickFilter regex -> spaCy NER -> pattern matching -> Groq LLaMA-3-8B).
   - Fernet AES-256 encrypted OAuth token vault, Celery + Redis queue.
4. **FinLagX (Multi-Asset Market Forecasting Platform):**
   - TimescaleDB, PyTorch (LSTM, TCN, Temporal Attention Transformer), Granger causality, IMSCI conference publication.

### C. Experience & Research Timeline
- WorldQuant BRAIN (Quantitative Research Consultant)
- ATRISI Education (Applied AI Intern)
- Terai DataLabs (AI/ML Engineering Intern)
- Interactive tabs / expandable cards highlighting verified contributions, technical stack, and outcomes.

### D. Integrated Quant Terminal Drawer
- Slide-up or toggleable drawer accessible anytime from header or `Cmd+K`.
- Fast, keyboard-friendly command parser:
  - `help`, `whoami`, `alphas`, `atrisi`, `matchbook`, `stack`, `resume`, `contact`, `hire`, `clear`.

### E. Engineering Notes & War Stories
- Clean editorial reading cards:
  1. "The 713-Commit ATRISI Monorepo: Production Lessons from 10 Months of Fastify, Drizzle, and pgvector."
  2. "Building 40+ Alpha Models at WorldQuant BRAIN: Data Pipelines, Operator Selection, and Overfitting Safeguards."
  3. "Why Rust + PyO3 for Limit Order Books: Microsecond Matching Meets Python Research Flexibility."

### F. Resume Viewer & Direct PDF Download
- High-fidelity clean resume viewer matching the 10 Sep resume.
- Instant 1-click download button for `/resume.pdf` and browser print button.
- Contact footer with GitHub, LinkedIn, and direct email.

---

## 4. Verification Plan
- `npx tsc --noEmit` -> 0 type errors.
- `npm run lint` -> 0 lint warnings/errors.
- `npm run build` -> 0 build errors with Next.js 16.
- `npm run dev` -> dev server starts smoothly without Turbopack OOM.
