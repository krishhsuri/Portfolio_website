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
  status: "Software & AI/ML Systems Engineer • Quantitative Research Consultant",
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
    subtitle: "In-Memory Limit Order Book & Market-Making Simulation Engine",
    category: "quant",
    statusBadge: "Building Privately",
    isPrivate: true,
    icon: "chart",
    tech: ["Rust", "PyO3", "Python", "Polars", "proptest", "criterion", "maturin"],
    metrics: [
      "Currently building privately in Rust with zero-copy Python bindings",
      "Deterministic FIFO queue walk & discrete-event wire latency simulation",
      "Avellaneda-Stoikov market-making model with session volatility tracking",
      "Integer basis-point fee accounting (maker rebate & taker fee reconciliation)",
    ],
    challenge: "Building a deterministic, microsecond-accurate limit order book matching engine and market-making simulation without Python latency overhead, exposing an ergonomic zero-copy Python API for analytical quoting models.",
    architecture: "Currently building privately in Rust. Dual-layer architecture: The core matching engine is written in Rust (engine-core) using BTreeMap<Price, VecDeque<Order>> for price levels and strict FIFO time priority. Python bindings (engine-py) are generated via PyO3 and maturin. The Rust engine owns the high-speed historical replay loop, crossing the FFI boundary only on Top-Of-Book (TOB) state changes. Features the Avellaneda-Stoikov quoting model with quadratic variation session volatility, discrete-event wire latency min-heap simulation, and queue position walk.",
    outcomes: "Active private development in Rust. Core matching engine and market-making strategy layers implemented with deterministic FIFO execution and wire latency simulation.",
  },
  {
    id: "orbit",
    title: "Orbit",
    subtitle: "Autonomous Gmail Email & Task Classification Platform",
    category: "ai",
    statusBadge: "Live Demo & Open Source",
    icon: "zap",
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
    subtitle: "Multi-Asset Lead-Lag & Financial Forecasting Platform",
    category: "quant",
    statusBadge: "Research Under Review @ IMSCI",
    icon: "trending",
    tech: ["Python", "PyTorch", "TimescaleDB", "MongoDB", "Redis", "Docker Compose", "Streamlit", "MLflow"],
    metrics: [
      "10 years of market data aggregated across 22+ global financial instruments",
      "20+ technical indicator and macroeconomic feature engineering layer",
      "63% directional accuracy on lead-lag baseline",
      "Academic research paper presented at IMSCI conference",
    ],
    challenge: "Global financial instruments exhibit temporal dependencies and non-stationary lead-lag cross-correlations that standard linear models fail to detect, often suffering from severe data leakage in backtests.",
    architecture: "Aggregated 10 years of tick and daily price data into TimescaleDB with automated ingestion scripts. Engineered deep learning models in PyTorch spanning LSTM, Temporal Convolutional Networks (TCN), and Transformer architectures with FinBERT financial sentiment as an auxiliary signal. Fixed a persistent train/test performance gap by discovering a date-based hard split distribution shift and implementing chronological 80/20 walk-forward validation.",
    outcomes: "Containerized the full ML stack across 4 microservices (TimescaleDB, MongoDB, Redis, PgAdmin) via Docker Compose. Research presented at IMSCI and under publication review.",
    githubUrl: "https://github.com/krishhsuri/FinLagX",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "atrisi-exp",
    company: "ATRISI Education",
    role: "Applied AI Intern",
    period: "Oct 2025 – Aug 2026 (10 Months)",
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
    period: "2025 – Present",
    location: "Remote",
    badge: "Research Consultancy",
    summary: "Official Research Consultant developing quantitative alpha models and statistical trading signals over global market equities.",
    highlights: [
      "Formulated, tested, and submitted 40+ quantitative alpha models targeting global equities.",
      "Researched statistical equity alphas evaluating Sharpe ratio, turnover, drawdown, and information coefficient (IC).",
      "Quantitative Research Consultant developing mathematical trading signals and portfolio optimization strategies.",
    ],
    tech: ["Quantitative Finance", "Alpha Design", "Statistical Arbitrage", "Python", "Portfolio Optimization"],
  },
];

export const NOTES: NoteItem[] = [
  {
    id: "about-me",
    title: "About Me & Engineering Philosophy",
    date: "Sep 12, 2026",
    category: "Personal",
    snippet: "B.Tech CSE student at JIIT Noida. Bridging low-latency systems, quantitative rigor, and production AI.",
    content: `# About Me

Hey, I'm **Krish Suri** 👋

I'm a final-year Computer Science student at **Jaypee Institute of Information Technology (JIIT), Noida** (Aug 2023 – Aug 2027) with 9+ months of intensive internship experience building and shipping production AI systems end to end.

### What I Care About
1. **Low-Latency & Systems Rigor**: Building Matchbook in Rust taught me that correctness and latency predictability trump clever abstractions. When matching limit orders, memory layouts, cache misses, and lock contention are the difference between life and death.
2. **Production AI Over Toy Demos**: Anyone can write a prompt wrapper. Shipping a 10-month production platform at ATRISI with modular backend services, database migrations, Langfuse OTel tracing, and automatic multi-provider fallback taught me how to make AI reliable at scale.
3. **End-to-End Ownership**: From backend route design and database schemas to containerized Railway deployments and React UI delivery, I take problems from the first commit straight into production.

### Current Status
- 🌟 **Official WorldQuant BRAIN Consultant** (40+ alphas submitted across global equities)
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

Over 10 months (Oct 2025 → Aug 2026), I was the primary contributor to the **ATRISI Education / JoaLLM platform**—spanning TypeScript, React, Fastify, and PostgreSQL.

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
    category: "Quantitative",
    snippet: "Formulating 40+ alpha models, statistical risk metrics, and learning quantitative discipline.",
    content: `# Journey to WorldQuant BRAIN Consultant

Becoming an official Research Consultant for WorldQuant BRAIN was one of the most rewarding challenges of my engineering journey.

### The Milestones
- Formulated and submitted **40+ alpha models** across diverse market regimes and asset universes.
- Evaluated on statistical metrics: Information Coefficient (IC), Sharpe ratio (post-turnover costs), drawdowns, and correlation to existing alpha portfolios.
- Demonstrated consistent out-of-sample edge and qualified for the official Research Consultant program.

### Key Takeaways
1. **P-Hacking is Real**: A backtest that looks too good is usually overfitting to noise. Cross-validation and walk-forward testing are mandatory.
2. **Economic Logic First**: Every mathematical expression must be grounded in an underlying market microstructure or behavioral reason (e.g., liquidity imbalance, lead-lag effects, mean-reversion).`,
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
- **Quantitative Software Engineer (Systems & Execution)**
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
    skills: ["Rust", "PyO3 / maturin", "C++", "Linux & Bash", "Memory-Mapped Files", "Data Structures", "Criterion Benchmarking"],
  },
  {
    title: "AI & LLM Engineering",
    color: "#06b6d4",
    skills: ["Production RAG", "pgvector", "Reciprocal Rank Fusion (RRF)", "HyDE", "GraphRAG", "Multi-Provider LLM Gateway", "LangChain", "Whisper ASR", "LlamaParse", "Langfuse OTel"],
  },
  {
    title: "Machine Learning & Quant",
    color: "#10b981",
    skills: ["PyTorch", "TimescaleDB", "LSTM / TCN / Transformers", "Avellaneda-Stoikov Model", "Granger Causality", "Alpha Model Design", "Walk-Forward Validation", "spaCy NLP"],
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
    skills: ["Docker & Multi-Stage Builds", "Docker Compose", "Kubernetes", "Railway PaaS", "AWS EC2", "GitHub Actions CI/CD", "Nginx", "Prometheus"],
  },
];
