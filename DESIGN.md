# Design System & Anti-Slop Spec (`Chilly.dev`)

This document defines the visual language of the portfolio so every update looks cohesive, intentional, and human-crafted rather than generated from a generic AI template.

---

## 1. Color & Surface Discipline

| Role | Light Mode | Dark Mode (Default) | Notes |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `#f8fafc` (`bg-slate-50`) | `#0b1020` | Subtle indigo dot-grid (`28px` pitch) in `src/index.css`. |
| **Card / Surface** | `rgba(255,255,255,0.95)` | `#12182b` (`0.90`–`0.95`) | Clean `1px` border (`border-slate-200 dark:border-white/[0.10]`). |
| **Primary Text** | `#0f172a` (`slate-900`) | `#ffffff` / `#e2e8f0` | High contrast; never low-contrast gray on light cards. |
| **Secondary Text** | `#475569` (`slate-600`) | `#94a3b8` (`slate-400`) | Concise, scannable descriptions. |
| **Primary Accent** | `#4f46e5` (`indigo-600`) | `#6366f1` / `#818cf8` | Use for key interactive states, links, and active pills. |
| **Gradient Budget** | Max 1 primary CTA per viewport | Max 1 primary CTA per viewport | `blue-600 -> indigo-600 -> purple-600` is reserved for primary action buttons/key display words—never every border or badge. |

### Ambient Glows
- The global canvas in `src/App.tsx` already provides soft radial ambient glows.
- **Do not** add extra competing neon blurs inside individual cards or section wrappers.

---

## 2. Typography & Voice

- **Display (`h1`–`h3`)**: `Geist` (`font-bold` / `font-extrabold`, weight `700`–`800`) with tight tracking (`-0.03em`). Short, punchy titles (2–5 words).
- **Body**: `Inter` (`-0.01em`), concise sentences—prefer 1–2 crisp lines over marketing paragraphs.
- **Technical Metadata / Tags / Code**: `Fira Code` (`font-mono`), `10px–12px`, uppercase tracking for micro-labels (`EDUCATION`, `TARGET ROLE`, category pills).

### Voice Rules
- Sound like an actual 4th-year CS builder documenting shipped work.
- Name real tech (`React Native`, `Node.js`, `MongoDB`, `Groq AI`, `Flutter`, `SQLite`), not vague abstractions.

---

## 3. Layout & Composition Rules

- **Vary section rhythm**: Avoid repeating identical 3-column icon-card grids. Mix asymmetric hero + code block, compact bento highlights (e.g., `About`), clean media-first project cards (`FeaturedProjects`), timeline/journey entries, and focused contact actions.
- **Whitespace & Containment**: Keep generous padding (`p-4 sm:p-6`), crisp concentric corner radii (`rounded-xl` for outer cards/containers, `rounded-lg` for nested cards/buttons/inputs/thumbnails, `rounded-md` for chips/tags), and clean visual alignment. Avoid oversized `rounded-3xl` bubbly cards and repetitive `rounded-full` section eyebrow pills.
- **Mobile Readability**:
  - Do not squeeze long strings into single-line `truncate` blocks on 2-column mobile grids; shorten the mobile phrasing or allow clean wrapping.
  - Keep modal toolbars single-row where possible by hiding secondary labels on `xs`/`sm` while preserving clear icons.

---

## 4. Motion Restraint

- Use `ScrollReveal` / `framer-motion` springs (`damping: 26`, `stiffness: 350`) for purposeful entrances and modal transitions.
- **Avoid**: parallax clutter, constant floating/bobbing cards, staggered 1-second delays that block reading, or decorative glow pulses on buttons.

---

## 5. Quick "AI Slop vs. Chilly Standard" Reference

| AI Slop Signal | Why It Fails | Chilly Portfolio Standard |
| :--- | :--- | :--- |
| *"Revolutionizing full-stack synergy with AI"* | Sounds synthetic and generic | *"AI-powered math solver with step-by-step hints using Groq AI and MERN"* |
| Gradient border + rainbow glow on every card | Visually noisy, dated template look | Subtle `border-black/10 dark:border-white/[0.08]` with clean `hover:border-indigo-500` |
| Fake stats (`50+ Clients`, `99% Uptime`) | Immediately reads as fabricated | Real academic/project milestones (GWA, Dean's Lister, shipped apps & repos) |
| Generic 3-col icon-circle feature grid | Cookie-cutter SaaS layout | Media-first `ProjectCard` with real theme-aware screenshots + live links |
| Hardcoded dark styles only | Breaks Light Mode readability | Explicit paired Light + Dark Tailwind classes tested in both themes |
