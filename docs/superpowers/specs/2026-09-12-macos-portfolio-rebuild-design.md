# KrishOS: macOS Web Desktop Portfolio — Architecture & Design Spec

**Date**: 2026-09-12  
**Author**: Krish Suri & Antigravity  
**Status**: Validated Design (Ready for Implementation Plan)

---

## 1. Executive Summary

Rebuild Krish Suri's personal portfolio from a conventional landing page into a high-fidelity, interactive **macOS Desktop Experience ("KrishOS")** inspired by Apple macOS Sonoma/Sequoia and benchmarked against [nikhilsheoran.com](https://nikhilsheoran.com). 

The website serves as an interactive operating system showcasing Krish's achievements across **Applied AI, Low-Latency Systems, and Quantitative Finance**:
- **WorldQuant BRAIN Consultant** (40+ alpha models submitted, Gold threshold passed)
- **Matchbook** (High-Frequency Limit Order Book & Market-Making Research Lab in Rust + PyO3)
- **ATRISI Education / JoaLLM** (713 commits, 901 files, 10-month production AI institutional operating system)
- **Orbit** (Autonomous Gmail 4-stage ML classification pipeline & real-time Kanban)
- **FinLagX** (Multi-asset market forecasting platform, TimescaleDB, LSTM/Transformer, IMSCI publication)
- **Terai DataLabs** (RAG conversational agent across WhatsApp & Instagram, 5K+ daily ops)

Content across all applications is written adhering to the **`content-creation`** framework (case study structure: challenge, architectural solution, and quantified metrics).

---

## 2. System Architecture & UI Chrome

### 2.1 Top System Menu Bar
* **Position**: Fixed at top (`h-8`, `backdrop-blur-2xl`, subtle glass border).
* **Left Segment**:
  * Apple Menu () with dropdown (*About This Developer*, *System Preferences*, *Lock Screen*).
  * Active App Title: Dynamically mirrors the active/focused window (`Finder`, `Notes`, `Terminal`, `Settings`, `Preview`, `Mail`).
  * Standard Menus: `File`, `Edit`, `View`, `Window`, `Help`.
* **Right Segment**:
  * Status Badge: `AI Core: Active` or `Status: WorldQuant BRAIN Consultant`.
  * Spotlight trigger (`⌘K`).
  * Battery indicator (100% with icon).
  * WiFi indicator.
  * Control Center icon.
  * Real-time clock (`ddd MMM D h:mm A`).

### 2.2 Desktop Canvas & Wallpaper
* High-definition dark wallpaper (macOS Sonoma default, with real-time switching between Sonoma, Sequoia, Dark Nebula, and Midnight Slate in System Settings).
* Desktop Shortcuts (with single/double-click handlers):
  * `📁 Projects` (opens Finder)
  * `📝 Notes` (opens Notes)
  * `📄 Resume.pdf` (opens Preview)
  * `💻 Terminal` (opens Terminal)
* Drag-to-select marquee selection box on the desktop canvas.

### 2.3 Floating Parabolic Magnification Dock
* **Position**: Floating bottom center with glassmorphism (`backdrop-blur-30px`, subtle border, shadow).
* **Parabolic Physics**: Cursor distance formula calculates dynamic scale ($1.0 \to 1.4\times$) of neighboring icons smoothly.
* **Running Indicators**: Dot beneath open applications.
* **Launch Animation**: Bouncing keyframe on app launch.
* **Tooltips**: Floating frosted tooltip above each icon on hover.
* **Dock Items**:
  1. 📁 **Finder**
  2. 📝 **Notes**
  3. 💻 **Terminal**
  4. ⚙️ **System Settings**
  5. 📄 **Preview (Resume)**
  6. ✉️ **Mail (Contact)**
  7. 🐙 **GitHub** (Opens `https://github.com/krishhsuri`)
  8. 💼 **LinkedIn** (Opens `https://www.linkedin.com/in/krish-suri-290866175/`)

### 2.4 Window Management Engine
* **State Management**:
  * Track active window ID, z-index hierarchy, minimized state, maximized state, position `(x, y)`, and size `(w, h)`.
* **Controls (Traffic Lights)**:
  * Red: Close window.
  * Yellow: Minimize window to dock.
  * Green: Maximize / toggle fullscreen inside desktop canvas.
* **Interactions**:
  * Drag title bar to move window.
  * Click any part of a window to elevate z-index and set as active application in Menu Bar.
  * Resize handles on edges and bottom-right corner.
* **Mobile / Small Viewports**:
  * Auto-detect screen width (`< 768px`).
  * Windows automatically present as **iOS/iPadOS full-height slide-over sheets** with a top drag-handle and bottom tab bar, ensuring flawless mobile usability.

---

## 3. Native Application Specifications

### 3.1 Finder (`/finder`) — The Work Showcase
* **Layout**: Two-pane macOS Finder with navigation toolbar (Back/Forward, Path breadcrumb, Grid/List view toggle, Search input).
* **Sidebar Navigation**:
  * ⚡ **All Works**
  * 📈 **Quantitative & Systems** (Matchbook, FinLagX, WorldQuant BRAIN)
  * 🤖 **Production AI Platforms** (ATRISI Education, Orbit, Terai DataLabs)
  * 💼 **Internships & Experience** (ATRISI, Terai DataLabs)
  * 🏆 **Honors & Research** (WorldQuant BRAIN Consultant, IMSCI Publication)
* **Project Cards & Inspection Drawer** (Formatted using `content-creation` Case Study Structure):
  1. **Matchbook**:
     * *Headline*: High-Frequency Limit Order Book & Market-Making Research Lab
     * *Badges*: `[Proprietary Research]`, `[Private Engine Core]`, `Rust`, `PyO3`, `Python`
     * *Challenge*: Building a deterministic, microsecond-accurate limit order book matching engine and market-making simulation without Python latency overhead.
     * *Architecture*: Core matching engine in Rust (`BTreeMap<Price, VecDeque<Order>>`, FIFO price levels), PyO3/maturin zero-copy bindings, Avellaneda-Stoikov quoting model with quadratic variation session volatility, discrete-event wire latency simulation, and integer basis-point fee accounting.
     * *Verified Outcomes*: Phase 1 & 2 complete; **50 Rust tests and 63 Python tests passing** with 0 warnings.
  2. **ATRISI Education (JoaLLM)**:
     * *Headline*: Full-Stack AI-Native Institutional Operating System
     * *Badges*: `[Production Monorepo — 10 Months]`, `Fastify`, `PostgreSQL`, `React 18`, `pgvector`
     * *Scale*: 713 commits, 901 source files, 54 backend services, 58 database migrations, 40+ routes.
     * *Systems*: Production RAG (RRF, HyDE, multi-query, pgvector), 3-layer Media AI pipeline (Whisper ASR + LLaMA 4 Scout visual frame analysis), centralized AI pipeline runner with multi-provider fallback (OpenAI, Anthropic, Google GenAI, Groq, Cohere) and Langfuse OTel tracing, multi-tenant RBAC across 54 services.
     * *War Stories*: Solved BullMQ OOM by serializing storage keys; built quote-aware SQL statement parser for migrations.
  3. **Orbit**:
     * *Headline*: Autonomous Email Classification & Real-Time Job Tracking
     * *Badges*: `[Live Demo Available]`, `FastAPI`, `Next.js`, `spaCy`, `Groq API`, `Celery`, `Redis`
     * *Architecture*: 4-stage classification pipeline (QuickFilter → spaCy NER → pattern matching → Groq Llama-3-8B fallback), Fernet AES-256 encrypted OAuth 2.0 tokens, sub-100ms real-time Kanban synchronization for 100+ concurrent users.
     * *Action Buttons*: `[View Live Demo]`, `[Source Code]`.
  4. **FinLagX**:
     * *Headline*: Multi-Asset Financial Forecasting & Econometric Causality Platform
     * *Badges*: `PyTorch`, `TimescaleDB`, `MongoDB`, `Docker`
     * *Architecture*: 10 years of market data across 22+ instruments in TimescaleDB with 20+ indicator features, PyTorch ensembles (LSTM, TCN, Transformer) with FinBERT sentiment; 63% directional accuracy; fuzzy time-series research presented at IMSCI.
     * *Action Buttons*: `[Source Code]`.

### 3.2 Notes (`/notes`) — Engineering Stories & Narrative
* **Layout**: Two-pane macOS Notes app (left note list with date & preview, right rich text reader).
* **Notes Collection**:
  * **Note 1: About Me**: B.Tech CSE student at JIIT Noida (2023–2027), builder of low-latency quant engines, production AI monorepos, and distributed web backends.
  * **Note 2: ATRISI — 713 Commits of War Stories**: Deep-dive on building a university operating system from scratch, solving BullMQ queue memory exhaustion, designing resilient migration parsers, and multi-tenant permission matrices.
  * **Note 3: Becoming a WorldQuant BRAIN Consultant**: Formulating and testing 40+ quantitative alpha models, passing Gold threshold criteria, and qualifying for the research consultant program.
  * **Note 4: Technical Stack & Systems Toolkit**: Complete categorized breakdown of languages (Rust, Python, TypeScript, SQL, C++), AI/ML, backend, databases, and DevOps tools.
  * **Note 5: Open for Roles**: Details on availability for full-time and internship roles (Open to Remote & Relocation).

### 3.3 Terminal (`/terminal`) — Developer zsh Shell
* **Layout**: Authentic macOS dark terminal window (`krish@krish-macbook-pro ~ %`).
* **Command Dispatcher**:
  * `help`: lists all available commands.
  * `whoami`: concise summary of Krish Suri.
  * `ls`: lists directory structure (`projects/`, `experience/`, `skills.json`, `resume.pdf`).
  * `cat atrisi`: prints formatted ASCII scorecard of the ATRISI monorepo.
  * `cat matchbook`: prints Matchbook engine specs and test suite metrics.
  * `cat skills`: prints JSON-formatted technical skill categorization.
  * `contact`: prints email, phone, GitHub, and LinkedIn links.
  * `clear`: clears terminal screen.
  * `sudo hire`: special interactive easter egg!

### 3.4 System Settings (`/system-settings`)
* **Sidebar**: Wallpapers, Displays, About This Mac, Audio.
* **Wallpaper Picker**: Live wallpaper switching between macOS Sonoma, Sequoia, Dark Nebula, and Midnight Slate.
* **About This Mac**:
  * System: KrishOS 2026 Edition
  * Hardware: Apple M3 Max / 36 GB Unified Memory
  * Specialization: High-Frequency & Systems Engineering, Applied AI, Full-Stack

### 3.5 Preview (`/preview`) — Resume Viewer
* Displays the complete 10 Sep resume.
* Quick toolbar with Page navigation, Zoom in/out, and a prominent **Download PDF** button.

### 3.6 Mail (`/mail`) — Direct Message Compose
* macOS Mail compose sheet:
  * `To: krish050805@gmail.com`
  * `Subject:` input
  * `Message Body:` textarea
  * `Send`: dispatches mailto or direct web submission with success toast notification.

---

## 4. Technical Stack & Implementation

* **Framework**: Next.js 16 (App Router) + React 19 + TypeScript.
* **Styling**: Tailwind CSS + custom glassmorphism / vibrancy utility classes.
* **Icons**: Lucide React + custom SVG icons for native macOS apps (Finder, Notes, Terminal, Settings, Mail, Preview).
* **Animation & Physics**: CSS transitions + cubic-bezier momentum for window dragging, dock magnification, and menu reveals.
* **Audio (Optional)**: Subtle macOS click sound effects with global mute toggle in menu bar / settings.

---

## 5. Verification Plan

1. **Window Management Verification**:
   * Open, close, minimize, maximize, and drag all windows independently.
   * Verify z-index focus switching and top menu bar active title update.
2. **Dock Magnification Verification**:
   * Verify smooth parabolic scaling on hover across all icons.
   * Verify active running dots beneath open windows.
3. **Responsive Mobile Verification**:
   * Inspect on viewport widths $375\text{px}$ to $1440\text{px}$.
   * Verify mobile sheet view replaces floating draggable windows gracefully.
4. **Content & Action Verification**:
   * Verify all project details, links, and resume download operate correctly.
   * Verify Terminal commands execute and output accurate metrics.
