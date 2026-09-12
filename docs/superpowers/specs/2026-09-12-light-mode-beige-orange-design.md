# Design Spec: Light Mode (Warm Beige & Terracotta Orange) Editorial Portfolio

**Date:** 2026-09-12  
**Target:** Krish Suri's Personal Portfolio Website  
**Aesthetic Style:** High-End Editorial Studio (Warm Beige `#FAF7F2` Base, Terracotta Orange `#EA580C` Accents, Crisp White Surfaces `#FFFFFF`, Deep Espresso Typography `#1C1917`)  
**Core Deliverables:**
1. Complete Light Mode aesthetic overhaul centered on beige and orange.
2. Content refinement using the `content-creation` framework: high-signal narrative copy, problem-solution-impact case study structure, and authentic engineering voice.

---

## 1. Color Palette System

| Token | Hex / Class | Purpose |
|---|---|---|
| **Background Base** | `#FAF7F2` | Warm natural linen / light beige canvas for the entire page |
| **Surface Card** | `#FFFFFF` | Crisp white cards with 1px border `rgba(120, 80, 40, 0.08)` and soft shadow |
| **Surface Hover** | `#FDFBF7` | Subtle warm tint on card hover |
| **Primary Accent** | `#EA580C` (Orange-600) | Terracotta orange buttons, active tabs, metric callouts |
| **Accent Dark / Hover** | `#C2410C` (Orange-700) | Button hover state, high-contrast links |
| **Subtle Accent Pill** | `#FFF7ED` (Orange-50) | Pill backgrounds with `#FED7AA` (Orange-200) borders |
| **Primary Text** | `#1C1917` (Stone-900) | Deep espresso charcoal text for maximum readability |
| **Secondary Text** | `#57534E` (Stone-600) | Body descriptions and subheadings |
| **Muted Text** | `#78716C` (Stone-500) | Tickers, dates, and metadata |
| **Code / Tickers** | `#292524` on `#F5F0E8` | JetBrains Mono for metrics and math formulas |
| **Terminal Console** | `#181513` | Deep espresso dark console with warm amber/orange prompt |

---

## 2. Content & Copywriting Strategy (`content-creation`)

1. **Hero Narrative:**
   - Sharp hook that avoids clichés:
     *"I build high-throughput systems at the edge of quantitative finance and artificial intelligence."*
   - Clear value proposition: Sub-microsecond limit order books in Rust/PyO3, mathematical alpha models surviving WorldQuant's Gold threshold, and 10-month production monorepo engineering at ATRISI Education.
2. **Flagship Systems (Challenge &rarr; Engineering &rarr; Measurable Impact):**
   - **Matchbook:** Focus on why Rust was chosen over C++ for memory safety and zero-cost abstractions, and how PyO3 bridges to Python research pipelines without latency penalty.
   - **ATRISI Education:** The 10-month monorepo grind: 713 commits, 54 services, 58 migrations, zero-downtime pgvector RAG, and multi-model AI gateway failover.
   - **Orbit:** End-to-end autonomous email classification pipeline processing real Gmail threads with 4-tier filtering.
   - **FinLagX:** PyTorch multi-asset time-series forecasting with Granger causality verification.
3. **Engineering Notes:**
   - Editorial essays presenting real takeaways from production and research.

---

## 3. Component Updates
- `globals.css`: Define light-mode beige grid, paper scrollbars, warm shadows.
- `layout.tsx`: Update theme color to `#FAF7F2`, remove dark class, set stone typography.
- `Navbar.tsx`: Frosted warm beige header with terracotta KS badge.
- `Hero.tsx`: Warm beige hero with 4 high-contrast telemetry cards.
- `SystemsBento.tsx`: Crisp white cards with terracotta badges, warm deep-dive modal.
- `ExperienceTimeline.tsx`: Clean expandable timeline with warm amber/orange highlights.
- `EngineeringNotes.tsx`: Editorial publication style cards.
- `ResumeSection.tsx`: Clean white paper CV with terracotta download CTAs.
- `TerminalDrawer.tsx`: Deep espresso console with terracotta/amber syntax highlighting.
- `Footer.tsx`: Warm linen footer with terracotta social links.
