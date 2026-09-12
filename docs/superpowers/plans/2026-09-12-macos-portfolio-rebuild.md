# KrishOS: macOS Web Desktop Portfolio — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild Krish Suri's portfolio into an authentic, interactive macOS Sonoma/Sequoia Web Desktop ("KrishOS") showcasing his achievements in Quantitative Systems, Applied AI, and Full-Stack Engineering.

**Architecture:** A client-side desktop operating system shell in Next.js 16 with a fixed Top Menu Bar, draggable/resizable/minimizable frosted-glass windows with z-index stacking, a parabolic magnification Dock, and 6 native apps (Finder, Notes, Terminal, System Settings, Preview, Mail), seamlessly degrading to an iOS card sheet layout on mobile.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React.

**Spec:** [`docs/superpowers/specs/2026-09-12-macos-portfolio-rebuild-design.md`](file:///d:/resume-website/docs/superpowers/specs/2026-09-12-macos-portfolio-rebuild-design.md)

## Global Constraints
- Target platform: Next.js 16 App Router on Windows / Vercel.
- Clean TypeScript with zero `any` or compilation errors (`npm run build` must pass cleanly).
- Private IP Protection: Matchbook repo must remain marked as proprietary/private research — no raw source code or public lab exposed.
- Content Strategy: All project writeups must strictly follow the `content-creation` case study format (Challenge, Architecture, Verified Metrics).
- Mobile Responsiveness: Screen width $< 768\text{px}$ must render as a mobile-optimized iOS sheet view instead of cramped desktop windows.

---

### Task 1: Portfolio Data Model & Content Architecture

**Files:**
- Create: `src/data/portfolioData.ts`
- Create: `src/types/desktop.ts`

**Interfaces:**
- Produces: `PortfolioData`, `ProjectItem`, `ExperienceItem`, `NoteItem`, `SkillCategory`, `WallpaperOption` types and rich constants populated with verified facts (Matchbook 50/63 tests, ATRISI 713 commits/901 files, WorldQuant BRAIN 40+ alphas, Orbit, FinLagX, Terai DataLabs).

- [ ] **Step 1: Define TypeScript interfaces for desktop applications, window states, and portfolio items**
- [ ] **Step 2: Implement `src/data/portfolioData.ts` with complete data following the `content-creation` case-study framework**
- [ ] **Step 3: Verify data integrity with type check (`npx tsc --noEmit`)**
- [ ] **Step 4: Commit data layer**

---

### Task 2: Desktop State Management & Window Engine

**Files:**
- Create: `src/context/DesktopContext.tsx`
- Create: `src/hooks/useDesktop.ts`

**Interfaces:**
- Produces: `DesktopProvider`, `useDesktop` hook exposing:
  - `windows`: dictionary of window states (id, title, isOpen, isMinimized, isMaximized, position, size, zIndex)
  - `activeWindowId`: currently focused app ID
  - `openApp(id: AppId)`: opens window, elevates zIndex, updates Menu Bar title
  - `closeApp(id: AppId)`: closes window
  - `minimizeApp(id: AppId)`: minimizes window
  - `toggleMaximizeApp(id: AppId)`: toggles maximize state
  - `focusApp(id: AppId)`: brings window to top
  - `updateWindowPos(id: AppId, pos: { x: number, y: number })`: updates position during drag
  - `wallpaper`: active wallpaper state (`sonoma`, `sequoia`, `nebula`, `midnight`)
  - `setWallpaper(id: WallpaperId)`: updates desktop wallpaper
  - `soundEnabled`: audio toggle state

- [ ] **Step 1: Implement `DesktopContext.tsx` with initial window configurations and reducer**
- [ ] **Step 2: Add window position boundaries and z-index recalculation logic**
- [ ] **Step 3: Implement `useDesktop` hook and export helpers**
- [ ] **Step 4: Commit desktop state manager**

---

### Task 3: macOS System Top Menu Bar & Desktop Canvas

**Files:**
- Create: `src/components/desktop/MenuBar.tsx`
- Create: `src/components/desktop/DesktopCanvas.tsx`
- Create: `src/components/desktop/WindowFrame.tsx`

**Interfaces:**
- Consumes: `useDesktop`
- Produces:
  - `MenuBar`: Top bar with Apple dropdown, active app title, File/Edit/View/Window/Help menus, status badge, clock, and battery.
  - `DesktopCanvas`: Wallpapers container, desktop shortcuts (`Projects`, `Notes`, `Resume`, `Terminal`), drag selection marquee box.
  - `WindowFrame`: Reusable window wrapper with frosted glass, traffic lights (close, minimize, maximize), drag handles, active glow, and content slot.

- [ ] **Step 1: Build `MenuBar.tsx` with dynamic clock and active application name**
- [ ] **Step 2: Build `WindowFrame.tsx` with traffic light buttons and drag handlers**
- [ ] **Step 3: Build `DesktopCanvas.tsx` rendering desktop shortcut icons and wallpaper layers**
- [ ] **Step 4: Verify window framing and traffic lights behavior**
- [ ] **Step 5: Commit menu bar and desktop canvas**

---

### Task 4: macOS Parabolic Magnification Dock

**Files:**
- Create: `src/components/desktop/Dock.tsx`
- Create: `src/components/desktop/DockIcon.tsx`

**Interfaces:**
- Consumes: `useDesktop`
- Produces: Floating bottom dock with Gaussian/parabolic icon scaling on hover, running indicator dots, app launch bounce, and tooltips.

- [ ] **Step 1: Implement mathematical parabolic distance formula for smooth icon scaling ($1.0 \to 1.35\times$)**
- [ ] **Step 2: Implement `DockIcon.tsx` with launch bounce animation and frosted tooltip**
- [ ] **Step 3: Wire up click handlers to `openApp` and active running dots**
- [ ] **Step 4: Commit dock component**

---

### Task 5: Finder Application (Work & Experience Showcase)

**Files:**
- Create: `src/components/apps/Finder/Finder.tsx`
- Create: `src/components/apps/Finder/FinderSidebar.tsx`
- Create: `src/components/apps/Finder/ProjectCard.tsx`
- Create: `src/components/apps/Finder/ProjectDetailDrawer.tsx`

**Interfaces:**
- Consumes: `useDesktop`, `portfolioData.projects`, `portfolioData.experiences`
- Produces: macOS Finder application with categorized sidebar, search filter, grid/list view toggle, and rich case-study drawer for:
  - **Matchbook** (Proprietary Limit Order Book Engine, 50 Rust / 63 Python tests)
  - **ATRISI Education** (713 commits, 901 files, RAG & Media AI)
  - **Orbit** (Autonomous Email Pipeline & Kanban)
  - **FinLagX** (Market Forecasting & IMSCI Paper)
  - **Terai DataLabs** (RAG Support Agent, 5K+ ops)
  - **WorldQuant BRAIN Consultant** (40+ alphas)

- [ ] **Step 1: Implement `FinderSidebar.tsx` with category filters**
- [ ] **Step 2: Implement `ProjectCard.tsx` and `ProjectDetailDrawer.tsx`**
- [ ] **Step 3: Assemble `Finder.tsx` with search and view switching**
- [ ] **Step 4: Verify project links, private badges, and statistics display**
- [ ] **Step 5: Commit Finder app**

---

### Task 6: Notes Application (Engineering War Stories & Bio)

**Files:**
- Create: `src/components/apps/Notes/Notes.tsx`

**Interfaces:**
- Consumes: `portfolioData.notes`
- Produces: macOS Notes two-pane interface:
  - Note list with title, timestamp, and snippet.
  - Rich reading pane formatted with markdown/typography:
    1. *About Me & Systems Philosophy*
    2. *ATRISI: 713 Commits of War Stories (BullMQ OOM, quote-aware SQL parser)*
    3. *Becoming an Official WorldQuant BRAIN Consultant*
    4. *Full-Stack & Systems Toolkit*
    5. *Open for Roles & Collaboration*

- [ ] **Step 1: Build Notes two-pane layout with search**
- [ ] **Step 2: Format markdown content with high-contrast typography**
- [ ] **Step 3: Verify note switching and responsive mobile folding**
- [ ] **Step 4: Commit Notes app**

---

### Task 7: Terminal Application (Developer Shell)

**Files:**
- Create: `src/components/apps/Terminal/Terminal.tsx`

**Interfaces:**
- Consumes: `portfolioData`
- Produces: macOS dark terminal (`krish@krish-macbook-pro ~ %`) with interactive command execution:
  - `help`, `whoami`, `ls`, `cat atrisi`, `cat matchbook`, `cat skills`, `contact`, `clear`, `sudo hire`.

- [ ] **Step 1: Implement command parser and execution history**
- [ ] **Step 2: Add formatted outputs for ASCII scorecards and test suite results**
- [ ] **Step 3: Add auto-scrolling and cursor blink animation**
- [ ] **Step 4: Commit Terminal app**

---

### Task 8: System Settings, Preview (Resume), & Mail Applications

**Files:**
- Create: `src/components/apps/Settings/SystemSettings.tsx`
- Create: `src/components/apps/Preview/ResumePreview.tsx`
- Create: `src/components/apps/Mail/MailCompose.tsx`

**Interfaces:**
- Produces:
  - `SystemSettings`: Wallpaper switcher with live desktop updates + About This Mac hardware/uptime specs.
  - `ResumePreview`: Document viewer for the 10 Sep resume with one-click PDF download.
  - `MailCompose`: macOS Mail window pre-filled to `krish050805@gmail.com`.

- [ ] **Step 1: Implement `SystemSettings.tsx` with wallpaper selector**
- [ ] **Step 2: Implement `ResumePreview.tsx` with download action**
- [ ] **Step 3: Implement `MailCompose.tsx` with email dispatch**
- [ ] **Step 4: Commit utility apps**

---

### Task 9: Page Integration, Mobile iOS Adaptation & Verification

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: Root integration mounting `DesktopProvider`, `MenuBar`, `DesktopCanvas`, all native windows, and `Dock`. Handles mobile viewport detection and presents windows as iOS sheets on mobile.

- [ ] **Step 1: Integrate all desktop components into `src/app/page.tsx`**
- [ ] **Step 2: Add Tailwind / glassmorphism utility classes in `src/app/globals.css`**
- [ ] **Step 3: Implement mobile iOS sheet mode for small screens**
- [ ] **Step 4: Run full verification: `npm run build` and `npm run lint`**
- [ ] **Step 5: Verify all interactive apps, dock magnification, window dragging, and resume download**
