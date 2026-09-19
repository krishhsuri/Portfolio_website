import { ProjectItem, ExperienceItem, NoteItem, SkillCategory, WallpaperOption } from "@/types/desktop";

export const PORTFOLIO_OWNER = {
  name: "Krish Suri",
  title: "Software & AI/ML Systems Engineer",
  location: "New Delhi, India (Open to Remote & Relocation)",
  email: "krish050805@gmail.com",
  phone: "+91 9811307202",
  github: "https://github.com/krishhsuri",
  linkedin: "https://www.linkedin.com/in/krish-suri-290866175/",
  leetcode: "https://leetcode.com/u/krishhsuri/",
  education: {
    institution: "Jaypee Institute of Information Technology (JIIT), Noida",
    degree: "B.Tech in Computer Science and Engineering",
    period: "Aug 2023 – Aug 2027",
  },
  status: "Software & AI/ML Systems Engineer • Low-Latency Systems & Applied AI",
};

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: "sonoma",
    name: "macOS Sonoma Dark",
    previewGradient: "from-amber-700 via-indigo-950 to-slate-950",
    backgroundStyle: "radial-gradient(circle at 20% 20%, #2e1065 0%, #0f172a 50%, #020617 100%), radial-gradient(circle at 80% 80%, #7c2d12 0%, transparent 60%), radial-gradient(circle at 50% 10%, #0369a1 0%, transparent 50%)",
  },
  {
    id: "sequoia",
    name: "macOS Sequoia Forest",
    previewGradient: "from-emerald-900 via-slate-950 to-amber-950",
    backgroundStyle: "radial-gradient(circle at 80% 20%, #064e3b 0%, #090d16 50%, #020617 100%), radial-gradient(circle at 20% 80%, #78350f 0%, transparent 60%), radial-gradient(circle at 50% 50%, #1e1b4b 0%, transparent 70%)",
  },
  {
    id: "nebula",
    name: "Cosmic Dark Nebula",
    previewGradient: "from-cyan-950 via-purple-950 to-black",
    backgroundStyle: "radial-gradient(circle at 30% 30%, #164e63 0%, #1e1b4b 45%, #050508 100%), radial-gradient(circle at 70% 70%, #581c87 0%, transparent 50%), radial-gradient(circle at 10% 90%, #0e7490 0%, transparent 40%)",
  },
  {
    id: "midnight",
    name: "Midnight Minimalist",
    previewGradient: "from-slate-900 via-zinc-950 to-black",
    backgroundStyle: "radial-gradient(circle at 50% 0%, #1e293b 0%, #090d16 60%, #020408 100%)",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "matchbook",
    title: "Matchbook",
    subtitle: "Low-Latency In-Memory Matching Engine with Zero-Copy Python Bindings",
    category: "systems",
    statusBadge: "Building Privately",
    isPrivate: true,
    icon: "speed",
    tech: ["Rust", "PyO3", "Python", "Polars", "proptest", "criterion", "maturin"],
    metrics: [
      "Microsecond-scale, fully deterministic order matching with strict FIFO time priority",
      "Zero-copy Rust ↔ Python boundary via PyO3, crossing FFI only on top-of-book state changes",
      "Discrete-event latency simulation (min-heap scheduler) to model real network round-trips",
      "Property-based (proptest) invariant suite plus criterion benchmarks guarding every hot path",
    ],
    challenge: "High-throughput event engines usually force a choice between raw speed and a usable API: the fast path lives in a systems language, while the analytics and research layer lives in Python and pays a serialization tax on every event. I wanted a matching engine with predictable microsecond latency that Python could drive directly without copying data across the boundary.",
    architecture: "Dual-layer design. The core engine (engine-core) is written in Rust around a BTreeMap<Price, VecDeque<Order>> structure that gives O(log n) price-level lookup with O(1) FIFO order rotation, so matching cost stays predictable instead of degrading under load. A second crate (engine-py) exposes it to Python through PyO3 and maturin with zero-copy buffers. Rust owns the hot replay loop and only crosses the FFI boundary when top-of-book state actually changes, which keeps per-event overhead near the cost of the match itself. A discrete-event min-heap models wire latency so the simulation reflects real round-trip delays rather than instantaneous fills, and an integer-only accounting layer avoids floating-point drift across millions of events.",
    outcomes: "In active private development. The matching core, the zero-copy binding layer, and the latency simulator are implemented and covered by property-based invariant tests and criterion benchmarks, with an analytical quoting strategy layer built on top as the first real workload driving the engine.",
  },
  {
    id: "orbit",
    title: "Orbit",
    subtitle: "Autonomous Gmail Email & Task Classification Platform",
    category: "ai",
    statusBadge: "Live Demo & Open Source",
    icon: "mail",
    tech: ["FastAPI", "Next.js", "PostgreSQL", "Redis", "spaCy NER", "Groq Llama-3-8B", "Celery", "Docker"],
    metrics: [
      "87% precision on 500+ emails with 150ms average inference latency",
      "40% reduction in false positives vs single-model baseline across 15+ email categories",
      "Sub-100ms real-time Kanban state synchronization for 100+ concurrent users",
      "Fernet AES-256 encrypted OAuth 2.0 token storage",
    ],
    challenge: "Job search emails arrive continuously in chaotic formats. Traditional single-LLM solutions are too slow and cost-prohibitive to invoke on every raw incoming email.",
    architecture: "Constructed a 4-stage cascaded classification pipeline over the Gmail API: Rule-based QuickFilter → spaCy NER → Pattern Matching → Groq-hosted Llama-3-8B fallback. Queued asynchronously through Celery and Redis so ingestion never blocks the FastAPI request thread. Downstream LLM stages only fire when upstream confidence falls below strict thresholds, keeping cost near zero while preserving 87% precision.",
    outcomes: "Built a real-time Kanban dashboard with drag-and-drop status transitions, automated Gmail webhook parsing, and conversion funnel analytics.",
    githubUrl: "https://github.com/krishhsuri/Orbit",
    liveUrl: "https://github.com/krishhsuri/Orbit",
  },
  {
    id: "finlagx",
    title: "FinLagX",
    subtitle: "Multi-Asset Market Data & Forecasting Platform",
    category: "fintech",
    statusBadge: "Open Source Forecasting Platform",
    icon: "chart",
    tech: ["Python", "PyTorch", "TimescaleDB", "MongoDB", "Redis", "Docker Compose", "Streamlit", "MLflow"],
    metrics: [
      "10 years of market data aggregated across 22+ global financial instruments",
      "20+ technical indicator and macroeconomic feature engineering layer",
      "63% directional accuracy on lead-lag baseline",
      "Four-service Docker Compose stack: TimescaleDB, MongoDB, Redis, and a Streamlit research UI",
    ],
    challenge: "Financial markets move together with delays — one instrument reacts hours or days before another — and those relationships drift over time, so standard models both miss them and quietly leak future information into their own backtests, producing results that look great and mean nothing.",
    architecture: "Aggregated 10 years of tick and daily price data into TimescaleDB with automated ingestion scripts. Engineered deep learning models in PyTorch spanning LSTM, Temporal Convolutional Networks (TCN), and Transformer architectures with FinBERT financial sentiment as an auxiliary signal. Fixed a persistent train/test performance gap by discovering a date-based hard split distribution shift and implementing chronological 80/20 walk-forward validation.",
    outcomes: "Shipped as a containerized ML platform across 4 microservices (TimescaleDB, MongoDB, Redis, PgAdmin) via Docker Compose, with MLflow tracking and a Streamlit UI for inspecting forecasts.",
    githubUrl: "https://github.com/krishhsuri/FinLagX",
  },
  {
    id: "aegis-sre",
    title: "Aegis-SRE",
    subtitle: "Autonomous Self-Healing Immune System for Kubernetes",
    category: "systems",
    statusBadge: "p50 MTTR · 11s",
    icon: "shield",
    tech: ["Python", "Go", "Kubernetes (K3s)", "Ollama (Llama 3.2/3.1)", "Oracle Cloud (ARM A1)", "Prometheus", "FastAPI", "Cilium"],
    metrics: [
      "Median 11s from Prometheus/Falco alert to a verified-healthy cluster — rollout restart for ops faults, Cilium quarantine for intrusions",
      "Classifies every incident as an operational bug or an active security intrusion before choosing how to respond",
      "Zero-cost K3s cluster provisioned on Oracle Cloud ARM A1 (4 OCPU / 24GB RAM, Always Free tier)",
      "Local LLM diagnostic brain (Ollama Llama 3.2/3.1) with RAG retrieval over SRE runbooks and MITRE ATT&CK notes",
    ],
    challenge: "Standard auto-remediation can't tell an operational bug from an active security intrusion — and blindly restarting a compromised pod destroys forensic evidence while letting the attacker persist elsewhere in the cluster.",
    architecture: "A sensing layer (Prometheus + Falco eBPF + Loki) feeds a local LLM diagnostic brain (Ollama, TF-IDF RAG over SRE runbooks and MITRE ATT&CK mappings) that classifies each alert. A Python guardrail engine vets the LLM's proposed action against blocklists, confidence thresholds, and rate limits before a Go controller executes it — either a rollout restart/scale for operational bugs, or a Cilium NetworkPolicy quarantine that isolates a compromised pod's network while preserving its state for forensic analysis.",
    outcomes: "Provisioned the Oracle Cloud K3s cluster on ARM A1, wired Ollama/RAG for incident diagnosis, and shipped a FastAPI + WebSockets command dashboard with live pod telemetry and a human-in-the-loop remediation drawer. Every action is re-verified against sensors after it lands.",
    githubUrl: "https://github.com/aegis-sre-team/Aegis-SRE",
  },
  {
    id: "litlens",
    title: "LitLens",
    subtitle: "AI Study Companion with Hobby-Based Analogies & Overthinking Detection",
    category: "ai",
    statusBadge: "Full-Stack AI Product",
    icon: "book",
    tech: ["Next.js", "TypeScript", "FastAPI", "SQLModel", "OpenAI API", "Wikipedia/arXiv APIs"],
    metrics: [
      "Generates concept explanations as analogies drawn from a user's own hobbies, across 5 selectable depth levels (ELI5 to Expert)",
      "Heuristic overthinking detector flags excessive regeneration, depth-toggling, or topic-repetition within rolling time windows",
      "Grounds explanations against Wikipedia and arXiv abstracts to reduce hallucinated analogies",
      "Token usage and cost tracked per request against configurable spend limits",
    ],
    challenge: "Generic AI tutoring explains every concept the same way, and overthinkers can spiral into repeatedly regenerating or drilling into a topic without noticing they've stopped learning and started stalling.",
    architecture: "A FastAPI/SQLModel backend takes a topic, a hobby, and a depth level, prompts an OpenAI model for a grounded analogy, and tracks each session's regeneration count, depth-toggle count, and topic-repeat count against rolling 8-minute, 5-minute, and 1-day windows to detect overthinking behavior. A Next.js/TypeScript frontend drives the flow; sessions are anonymous with no PII stored.",
    outcomes: "Shipped as a two-service, fully Dockerized app (FastAPI backend + Next.js frontend) with rate limiting, structured logging, and a feedback endpoint for iterating on analogy quality.",
    githubUrl: "https://github.com/krishhsuri/LitLens",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "atrisi-exp",
    company: "ATRISI Education",
    role: "Applied AI Intern",
    period: "June 2026 – Aug 2026 (3 Months)",
    location: "New Delhi, India (Hybrid)",
    badge: "Internship",
    summary: "Core engineer on ATRISI institutional OS monorepo spanning a production RAG engine, multi-provider LLM gateway, and multi-tenant RBAC across 54 backend services.",
    highlights: [
      "Built and shipped full-stack features across a Fastify/PostgreSQL/React monorepo (713 commits, 901 files), owning backend route design, DB schema changes, and frontend delivery end to end across 40+ routes.",
      "Built a multi-provider LLM gateway integrating OpenAI, Anthropic, Groq, and Ollama with automatic fallback switching handling 429 rate limits, TPM caps, and outages without session interruption.",
      "Implemented an enterprise multi-tenant RBAC system with granular route-level permission gating, reusable resource ownership middlewares, and dynamic role-filtered navigation backed by a centralized permission registry.",
      "Designed a PostgreSQL ETL pipeline (bronze/silver/gold layers) for CRM lead ingestion with transactional multi-table commits, an AI schema recommender, and a Text-to-SQL agent routing queries to relational SQL or vector search.",
      "Resolved mission-critical production hurdles: fixed recurring BullMQ OOM errors by passing storage keys instead of large buffers, and wrote a quote-aware SQL statement splitter for idempotent migrations.",
    ],
    tech: ["Fastify", "PostgreSQL", "React 18", "Drizzle ORM", "pgvector", "BullMQ", "Redis", "Docker", "Railway"],
  },
  {
    id: "terai-exp",
    company: "Terai DataLabs",
    role: "AI/ML Engineering Intern",
    period: "Oct 2025 – Mar 2026",
    location: "New Delhi, India",
    badge: "Internship",
    summary: "Built and deployed an enterprise conversational AI agent and event-driven automation pipelines across messaging, CRM, and analytics platforms.",
    highlights: [
      "Built a full-stack conversational AI agent across WhatsApp Business API, Instagram Graph API, and web widget using RAG with vector embeddings and LLM inference to handle 200+ daily interactions with multi-turn memory.",
      "Engineered n8n and LangChain automation workflows processing 5K+ daily operations, integrating 7 external APIs (Twilio, SendGrid, HubSpot, Slack, etc.) with retry logic.",
      "Achieved 92% intent recognition accuracy across 50+ test scenarios; deployed to staging with secrets management, environment config, and client-facing handoff documentation.",
      "Took full ownership from initial design through production handoff — zero blocked deliverables.",
    ],
    tech: ["LangChain", "ChromaDB", "Python", "FastAPI", "Docker", "n8n", "Meta Business API"],
  },
  {
    id: "worldquant-exp",
    company: "WorldQuant BRAIN",
    role: "Research Consultant",
    period: "Aug 2026 – Present",
    location: "Remote",
    badge: "Research Consultancy",
    summary: "Official Research Consultant building statistical prediction models over large-scale global equity datasets, evaluated on strict out-of-sample criteria.",
    highlights: [
      "Formulated, tested, and submitted 40+ statistical prediction models across global equity datasets.",
      "Evaluated every model on out-of-sample metrics — risk-adjusted return, drawdown, stability, and correlation to existing models — rather than in-sample fit.",
      "Applied rigorous validation discipline (no lookahead, cross-sectional normalization, turnover control) to separate genuine signal from overfitting.",
    ],
    tech: ["Statistical Modeling", "Signal Research", "Time-Series Analysis", "Python", "Backtesting & Validation"],
  },
];

export const NOTES: NoteItem[] = [
  {
    id: "about-me",
    title: "About Me & Engineering Philosophy",
    date: "Sep 12, 2026",
    category: "Personal",
    snippet: "B.Tech CSE student at JIIT Noida. Bridging low-latency systems, statistical rigor, and production AI.",
    content: `# About Me

Hey, I'm **Krish Suri** 👋

I'm a final-year Computer Science student at **Jaypee Institute of Information Technology (JIIT), Noida** (Aug 2023 – Aug 2027) with internships at Terai DataLabs and ATRISI building and shipping production AI systems end to end.

### What I Care About
1. **Low-Latency & Systems Rigor**: Building Matchbook in Rust taught me that correctness and predictable latency beat clever abstractions. Once you are matching millions of events, memory layout, cache behavior, and lock contention decide whether the system holds up or falls over.
2. **Production AI Over Toy Demos**: Anyone can write a prompt wrapper. Shipping a production platform at ATRISI with modular backend services, database migrations, Langfuse OTel tracing, and automatic multi-provider fallback taught me how to make AI reliable at scale.
3. **End-to-End Ownership**: From backend route design and database schemas to containerized Railway deployments and React UI delivery, I take problems from the first commit straight into production.

### Current Status
- 🌟 **Official WorldQuant BRAIN Research Consultant** (40+ statistical models submitted across global equities)
- 🚀 **Applied AI Intern at ATRISI** (Shipping institutional AI platform)
- 🎯 **Open to Relocation & Remote Roles** across Systems, AI/ML, and Full-Stack Engineering.`,
  },
  {
    id: "atrisi-war-stories",
    title: "ATRISI: Production Engineering Deep Dive",
    date: "Aug 28, 2026",
    category: "Engineering",
    snippet: "Deep dive into real production hurdles solved in a full-stack platform.",
    content: `# ATRISI Education: Production Engineering Deep Dive

Over 3 months (June 2026 → Aug 2026), I was the primary contributor to the **ATRISI Education / JoaLLM platform**—spanning TypeScript, React, Fastify, and PostgreSQL.

Here are three real production problems I diagnosed and resolved:

### 1. The Queue Out-Of-Memory (OOM) Meltdown
* **The Symptom**: Workers processing video transcription and media RAG started randomly crashing under concurrency with Node.js heap limit exceptions.
* **The Root Cause**: Large raw video file buffers were being serialized directly into BullMQ job payloads in Redis.
* **The Fix**: Replaced buffer serialization with lightweight storage keys (\`storageKey\`). Video files are uploaded to Cloudflare R2 during the HTTP request handler, and the background queue workers receive only the storage key and metadata. Zero queue crashes since.

### 2. The Circular Dependency in DB Migrations
* **The Symptom**: \`drizzle-kit migrate\` crashed in staging during a schema restructure with foreign key and trigger constraint errors.
* **The Fix**: Reordered the migration graph to establish the \`update_updated_at_column\` trigger function prior to dependent table generation, ensuring 100% idempotent migration runs across our 58 SQL migrations.

### 3. Production Migration Noise & Quote-Aware Parsing
* **The Symptom**: Standard SQL statement splitters broke on stored procedures and trigger definitions containing dollar-quoted (\`$$\`) strings.
* **The Fix**: Authored a custom quote-aware SQL statement parser (covered by comprehensive unit tests) that reliably splits multi-statement migration scripts without mangling procedural functions.`,
  },
  {
    id: "worldquant-brain",
    title: "Becoming a WorldQuant BRAIN Consultant",
    date: "Aug 15, 2026",
    category: "Research",
    snippet: "Building 40+ statistical prediction models and learning how to tell real signal from overfitting.",
    content: `# Journey to WorldQuant BRAIN Consultant

Becoming an official Research Consultant for WorldQuant BRAIN was one of the most rewarding challenges of my engineering journey — and the place where I learned the most about validating a model honestly.

### The Milestones
- Formulated and submitted **40+ statistical prediction models** across diverse market conditions and large equity datasets.
- Evaluated on out-of-sample metrics: predictive correlation, risk-adjusted return after costs, drawdown, and correlation to existing models.
- Demonstrated consistent out-of-sample performance and qualified for the official Research Consultant program.

### Key Takeaways
1. **Overfitting Is the Default**: A result that looks too good almost always means the model memorized noise. Walk-forward testing and strict out-of-sample splits are non-negotiable — a lesson that transfers directly to any ML system.
2. **Reasoning Before Math**: Every model needs a plausible real-world mechanism behind it, not just a correlation that happened to survive the data.`,
  },
  {
    id: "tech-stack-notes",
    title: "Complete Technical Systems Toolkit",
    date: "Aug 02, 2026",
    category: "Systems",
    snippet: "A breakdown of the programming languages, data stores, AI frameworks, and cloud infrastructure I use daily.",
    content: `# Technical Systems Toolkit

### Core Languages
- **Python**: PyTorch, spaCy, LangChain, FastAPI, Polars, NumPy, Statsmodels.
- **Rust**: Systems programming, memory-safe data structures, PyO3/maturin bindings, criterion benchmarking.
- **TypeScript & JavaScript**: Node.js, Fastify, Next.js 16, React 19, Drizzle ORM, Zod.
- **SQL & Bash**: Complex query tuning, recursive CTEs, window functions, shell automation.
- **C++**: Data structures, algorithmic problem solving.

### AI & Machine Learning
- **RAG & Search**: pgvector, Reciprocal Rank Fusion (RRF), HyDE, GraphRAG, adaptive chunking, semantic reranking.
- **Multi-Model Orchestration**: OpenAI, Anthropic Claude, Google GenAI, Groq, Cohere, LLaMA 4, Whisper ASR.
- **Deep Learning**: LSTM, TCN, Transformers, walk-forward validation, FinBERT sentiment.

### Backend & Databases
- **Frameworks**: Fastify, FastAPI, Next.js App Router, RESTful APIs, WebSockets.
- **Databases**: PostgreSQL, TimescaleDB (time-series), MongoDB Atlas, Redis (caching & sessions).
- **Queues & Async**: BullMQ, Celery, event-driven pipelines.

### DevOps & Cloud
- **Containers**: Docker, multi-stage builds, Docker Compose.
- **Orchestration & Deploy**: Kubernetes, Railway PaaS, AWS EC2, Nginx, GitHub Actions CI/CD.
- **Observability**: Langfuse OpenTelemetry tracing, Prometheus metrics, Pino/Winston logging.`,
  },
  {
    id: "contact-notes",
    title: "Open for Opportunities & Contact",
    date: "Jul 20, 2026",
    category: "Career",
    snippet: "Target roles, relocation preferences, and direct contact details.",
    content: `# Let's Build Together

I am actively open to opportunities across:
- **Applied AI / Machine Learning Engineer**
- **Low-Latency / Performance Systems Engineer**
- **Full-Stack Software Engineer**
- **Founding / Early-Stage Startup Engineer**

### Location & Availability
- **Open to Remote Work** (US, UK, Europe, Global)
- **Open to Relocation**
- **Availability**: Immediate for contract/internships; graduating Aug 2027.

### Direct Channels
- 📧 **Email**: [krish050805@gmail.com](mailto:krish050805@gmail.com)
- 📱 **Phone**: +91 9811307202
- 🐙 **GitHub**: [github.com/krishhsuri](https://github.com/krishhsuri)
- 💼 **LinkedIn**: [linkedin.com/in/krish-suri-290866175](https://www.linkedin.com/in/krish-suri-290866175/)
- 💻 **LeetCode**: [leetcode.com/u/krishhsuri/](https://leetcode.com/u/krishhsuri/)`,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Low-Latency & Systems",
    color: "#f59e0b",
    skills: ["Rust", "Go", "PyO3 / maturin", "C++", "Linux & Bash", "Memory-Mapped Files", "Data Structures", "Criterion Benchmarking"],
  },
  {
    title: "AI & LLM Engineering",
    color: "#06b6d4",
    skills: ["Production RAG", "pgvector", "Reciprocal Rank Fusion (RRF)", "HyDE", "GraphRAG", "Multi-Provider LLM Gateway", "LangChain", "Ollama", "OpenAI API", "Whisper ASR", "LlamaParse", "Langfuse OTel"],
  },
  {
    title: "Machine Learning & Modeling",
    color: "#10b981",
    skills: ["PyTorch", "TimescaleDB", "LSTM / TCN / Transformers", "Time-Series Forecasting", "Granger Causality", "Statistical Signal Design", "Walk-Forward Validation", "spaCy NLP"],
  },
  {
    title: "Backend & Data Infrastructure",
    color: "#8b5cf6",
    skills: ["Node.js", "Fastify", "FastAPI", "PostgreSQL", "Drizzle ORM", "Redis", "BullMQ", "Celery", "MongoDB Atlas", "REST APIs", "OAuth 2.0 & JWT"],
  },
  {
    title: "Frontend & Design",
    color: "#ec4899",
    skills: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS", "Zustand", "Lucide Icons", "Glassmorphism UI", "Responsive Design"],
  },
  {
    title: "DevOps & Cloud",
    color: "#ef4444",
    skills: ["Docker & Multi-Stage Builds", "Docker Compose", "Kubernetes", "Cilium", "Oracle Cloud", "Railway PaaS", "AWS EC2", "GitHub Actions CI/CD", "Nginx", "Prometheus"],
  },
];
