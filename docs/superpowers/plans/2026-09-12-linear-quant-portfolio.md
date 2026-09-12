# Implementation Plan: Linear / Quant Systems Studio Portfolio Rebuild

Transform Krish Suri's portfolio website into a high-end, dark-mode, blisteringly fast Linear/Quant Systems Studio. Fix Turbopack memory leaks and OOM errors by pruning unused 3D dependencies and configuring stable Webpack dev mode.

## Proposed Changes

### Dependency & Engine Optimization (Zero OOM)
#### [MODIFY] [package.json](file:///d:/resume-website/package.json)
- Remove unused 3D dependencies: `@react-three/fiber`, `@react-three/drei`, `three`, `@types/three`.
- Configure `"dev": "next dev --webpack"` to eliminate Turbopack heap memory leaks on Windows.
#### [DELETE] Legacy 3D components (`src/components/Scene3D/`)
- Delete unused `Scene3D.tsx` to prevent AST bundling overhead.

---

### Core Layout & Global Styles
#### [MODIFY] [globals.css](file:///d:/resume-website/src/app/globals.css)
- Add dark-mode styles, linear gradients, grid backgrounds, glassmorphism card utilities, and smooth scrolling.
#### [MODIFY] [layout.tsx](file:///d:/resume-website/src/app/layout.tsx)
- Enable smooth scrolling `html className="scroll-smooth dark"`, remove overflow: hidden, set responsive metadata.

---

### Studio Components & Sections
#### [NEW] [Navbar.tsx](file:///d:/resume-website/src/components/studio/Navbar.tsx)
- Floating frosted glass navigation pill with logo, section jump links (`#systems`, `#experience`, `#writing`, `#resume`), live status pill (`🟢 Available for Roles`), and Terminal drawer trigger `[>_ Terminal]`.

#### [NEW] [Hero.tsx](file:///d:/resume-website/src/components/studio/Hero.tsx)
- High-impact systems & quant introduction.
- Telemetry strip:
  1. `40+` Alphas Submitted · WorldQuant BRAIN Consultant
  2. `713` Commits / `901` Files · ATRISI Monorepo
  3. `50 / 63` Tests Passing · Matchbook Rust LOB
  4. `200+` Daily Conversations Automated · Terai DataLabs
- CTAs: `[Download Resume PDF]`, `[Launch Terminal Console]`, `[Contact]`.

#### [NEW] [SystemsBento.tsx](file:///d:/resume-website/src/components/studio/SystemsBento.tsx)
- Bento grid showcasing the 4 flagship systems with interactive deep-dive modals:
  1. **Matchbook**: Rust + PyO3 Limit Order Book & Avellaneda-Stoikov market-making lab.
  2. **ATRISI Education**: 10-month production AI monorepo (54 services, Fastify, pgvector RAG, Whisper + LLaMA 4 Scout).
  3. **Orbit**: 4-stage Gmail ML classifier & real-time Kanban (spaCy NER, Groq Llama-3-8B).
  4. **FinLagX**: TimescaleDB + PyTorch multi-asset forecasting engine (IMSCI publication).

#### [NEW] [ExperienceTimeline.tsx](file:///d:/resume-website/src/components/studio/ExperienceTimeline.tsx)
- Clean timeline cards for WorldQuant BRAIN (Quant Consultant), ATRISI Education (Applied AI Intern), and Terai DataLabs (AI/ML Intern).

#### [NEW] [TerminalDrawer.tsx](file:///d:/resume-website/src/components/studio/TerminalDrawer.tsx)
- Interactive slide-up console accessible via floating header or `Cmd+K`/`Ctrl+K`. Supports commands: `help`, `whoami`, `alphas`, `atrisi`, `matchbook`, `stack`, `resume`, `contact`, `hire`.

#### [NEW] [EngineeringNotes.tsx](file:///d:/resume-website/src/components/studio/EngineeringNotes.tsx)
- Three detailed engineering war stories:
  - "The 713-Commit ATRISI Monorepo: Production Lessons from Fastify, Drizzle & pgvector"
  - "Designing 40+ Alpha Models at WorldQuant BRAIN"
  - "Why Rust + PyO3 for Microsecond Limit Order Book Research"

#### [NEW] [ResumeSection.tsx](file:///d:/resume-website/src/components/studio/ResumeSection.tsx)
- Clean document viewer displaying Krish's 10 Sep resume, with direct download for `/resume.pdf` and browser print.

#### [NEW] [Footer.tsx](file:///d:/resume-website/src/components/studio/Footer.tsx)
- Minimalist footer with GitHub, LinkedIn, email, and location.

#### [MODIFY] [page.tsx](file:///d:/resume-website/src/app/page.tsx)
- Mount all Studio sections in a smooth vertical layout with terminal modal and interactive drawers.

---

## Verification Plan

### Automated Verification
- Run `npm run lint` -> verify 0 errors.
- Run `npx tsc --noEmit` -> verify 0 type errors.
- Run `npm run build` -> verify 0 build errors.
- Test `npm run dev` -> verify memory stability and fast boot without OOM.
