# Implementation Plan: Light Mode (Warm Beige & Terracotta Orange) & Content Overhaul

Convert the portfolio website into an editorial light mode with a warm beige/linen background (`#FAF7F2`), crisp white cards (`#FFFFFF`), warm terracotta orange accents (`#EA580C`), deep espresso typography (`#1C1917`), and upgraded storytelling copy.

## Proposed Changes

### Global Theme & Layout
#### [MODIFY] [globals.css](file:///d:/resume-website/src/app/globals.css)
- Switch base background to `#FAF7F2` and primary text to `#1C1917`.
- Create warm grid pattern (`beige-grid-bg`) and warm glass card utilities (`warm-card`, `warm-card:hover`).
- Update custom scrollbars to warm stone tones.
- Update selection highlight to `selection:bg-orange-500/20 selection:text-orange-900`.

#### [MODIFY] [layout.tsx](file:///d:/resume-website/src/app/layout.tsx)
- Set `themeColor: "#FAF7F2"`.
- Remove `dark` class, set `bg-[#FAF7F2] text-stone-900`.

---

### Data & Narrative Content Overhaul
#### [MODIFY] [portfolioData.ts](file:///d:/resume-website/src/data/portfolioData.ts)
- Refine project and experience descriptions using the `content-creation` framework (Hook &rarr; Architecture &rarr; Quantified Outcome).
- Enhance the 3 engineering notes with richer takeaways.

---

### Component Styling & Copy Refinement
#### [MODIFY] [Navbar.tsx](file:///d:/resume-website/src/components/studio/Navbar.tsx)
- Warm frosted glass pill (`bg-[#FAF7F2]/85 backdrop-blur-xl border-stone-200/80`).
- Terracotta logo and hover states.

#### [MODIFY] [Hero.tsx](file:///d:/resume-website/src/components/studio/Hero.tsx)
- Warm beige background with warm grid.
- High-contrast terracotta badges and 4 telemetry cards in crisp white with warm stone borders.
- Refined punchy copy.

#### [MODIFY] [SystemsBento.tsx](file:///d:/resume-website/src/components/studio/SystemsBento.tsx)
- Crisp white cards with warm stone borders, terracotta pills, and subtle warm orange radial glow.
- Deep-dive modal in warm white/cream with sharp espresso typography.

#### [MODIFY] [ExperienceTimeline.tsx](file:///d:/resume-website/src/components/studio/ExperienceTimeline.tsx)
- Warm timeline cards with terracotta calendar badges and clean expandable lists.

#### [MODIFY] [EngineeringNotes.tsx](file:///d:/resume-website/src/components/studio/EngineeringNotes.tsx)
- Editorial paper-style cards with reading modal.

#### [MODIFY] [ResumeSection.tsx](file:///d:/resume-website/src/components/studio/ResumeSection.tsx)
- Crisp white paper CV with terracotta download button and print support.

#### [MODIFY] [TerminalDrawer.tsx](file:///d:/resume-website/src/components/studio/TerminalDrawer.tsx)
- Deep espresso dark console (`#181513`) with warm amber/orange prompt and syntax highlights.

#### [MODIFY] [Footer.tsx](file:///d:/resume-website/src/components/studio/Footer.tsx)
- Warm stone/beige footer with terracotta links.

---

## Verification Plan
1. `npx tsc --noEmit` -> 0 type errors.
2. `npm run lint` -> 0 lint warnings/errors.
3. `npm run build` -> 0 build errors.
4. `curl -I http://localhost:3000/` -> verify HTTP 200 OK.
