---
name: anti-ai-slop
description: >-
  Audits and enforces handcrafted UI, layout, typography, and authentic copy standards
  to prevent generic AI-generated tropes ("AI slop"). Use when creating new components,
  redesigning portfolio sections, editing landing copy, or reviewing visual quality.
---

# Anti-AI-Slop Design & Copy Audit

Use this workflow whenever adding or modifying user-facing UI, copy, or styles in this portfolio so the site stays sharp, authentic, and cohesive with [DESIGN.md](../../../DESIGN.md) and [AGENTS.md](../../../AGENTS.md).

## When to Run This Skill
- Creating a new page, section, modal, or UI component.
- Updating portfolio copy, project descriptions, bio text, or taglines.
- Adjusting Tailwind styling, colors, shadows, gradients, or animations.
- Reviewing existing UI for mobile responsiveness, Light/Dark parity, or generic template vibes.

## Workflow Steps

### Step 1: Audit Copy & Credibility
1. Scan headings, taglines, bios, and project descriptions for synthetic AI buzzwords (see the banned list in [./references/audit-checklist.md](./references/audit-checklist.md)).
2. Verify every claim reflects real work in [src/data/projects.ts](../../../src/data/projects.ts), [src/data/journey.ts](../../../src/data/journey.ts), or Chilldon's actual background.
3. Strip unnecessary emojis from UI headings, cards, and section labels.
4. Keep descriptions scannable (1–2 concise sentences per card/section).

### Step 2: Audit Layout & Visual Restraint
1. Confirm the layout avoids cookie-cutter AI patterns (e.g., identical 3-column icon-circle grids, centered-everything walls of text, decorative stat counters).
2. Check **accent & gradient restraint**: keep gradients limited to primary CTAs and focal display text—never apply neon glows or multi-color borders to every card.
3. Reuse existing components (`Button`, `Badge`, `ProjectCard`, `ScrollReveal`, `ResumeModal`) rather than creating one-off variants.

### Step 3: Verify Assets, Dual-Theme & Mobile Polish
1. Ensure project visuals use real screenshots (`image_light` / `image_dark` in `public/projects/`) rather than fake abstract placeholders or stock photos.
2. Check every changed class for **both Light and Dark mode** contrast (`bg-*`, `text-*`, `border-*`, `shadow-*`, `hover:*`).
3. Inspect mobile layout (`360px–430px`):
   - No horizontal overflow.
   - No truncated key text (`BS Computer Sci...`) caused by `truncate` inside narrow 2-column grids.
   - Modals and scrollable containers keep comfortable side margins even when zoomed.

### Step 4: Validate & Build
1. Review the detailed checklist in [./references/audit-checklist.md](./references/audit-checklist.md).
2. Run `npm run build` and `npm run lint` to confirm zero TypeScript, Vite, or lint regressions.
