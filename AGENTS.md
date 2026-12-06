# Project Rules — Chilly Portfolio (`Web-Portfolio`)

This portfolio belongs to **Chilldon Paul Carreon** (`Chilly` / `Chilly.dev` / `<C />`), a 4th-year BS Computer Science student (TIP QC) focusing on Full-Stack Web, Mobile, and AI applications.

## Tech Stack & Repo Conventions
- **Framework**: React 19 + TypeScript + Vite 8 + React Router v7.
- **Styling**: Tailwind CSS v4 (`@custom-variant dark (&:where(.dark, .dark *));`) with design tokens in [src/index.css](src/index.css) and theme state in [src/context/ThemeContext.tsx](src/context/ThemeContext.tsx).
- **Motion & Icons**: `framer-motion` and `lucide-react`.
- **Shared Primitives**: Always reuse existing UI components under `src/components/ui/` (`Button`, `Badge`, `ProjectCard`, `ScrollReveal`, `ResumeModal`, `LogoMark`, `ThemeToggle`) instead of duplicating card/button markup.
- **Content Data**: Keep project and timeline entries in [src/data/projects.ts](src/data/projects.ts) and [src/data/journey.ts](src/data/journey.ts), typed via `src/types/`.

## Non-Negotiable Anti-AI-Slop Standards

1. **Grounded, Authentic Copy (No Buzzword Soup)**
   - Write concrete, verifiable statements about real projects, architectures, coursework, and tools.
   - **Banned phrases**: *"Elevate your digital presence"*, *"Crafting seamless experiences"*, *"Passionate innovator"*, *"Pushing the boundaries"*, *"Cutting-edge solutions"*, *"Next-gen"*, or empty marketing filler.
   - **Never fabricate** metrics, client counts, fake testimonials, fake awards, or placeholder text.
   - **No emoji spam or em dashes (`—`)** in UI headings, section titles, badges, prose, or bullet points; use commas, periods, or crisp `lucide-react` icons sparingly where functional.

2. **Intentional Visual Craft (See [DESIGN.md](DESIGN.md))**
   - Maintain a **dark-first** (`#0b1020`) and **light** (`#f8fafc`) editorial-tech aesthetic with disciplined indigo (`#6366f1`) primary accents.
   - **Avoid AI template clichés**:
     - Do not put glowing neon purple/pink gradients on every card border, badge, and CTA at once.
     - Do not generate repetitive 3-column "icon in a colored circle + title + 2-line blurb" sections back-to-back.
     - Do not over-stack `backdrop-blur`, heavy drop shadows, and thick borders inside light surfaces.
     - Reserve `animate-pulse` / `animate-bounce` strictly for small live status indicators (e.g., availability dot).

3. **Real Media Over Synthetic Placeholders**
   - Projects must render real theme-aware screenshots (`image_light` / `image_dark` in `public/projects/light/` and `public/projects/dark/`).
   - Never pull random stock photos or invent fake UI wireframe blobs when an actual screenshot exists.

4. **Dual-Theme Parity & Mobile Discipline**
   - Every new or edited UI element must look intentional in **both Light Mode and Dark Mode** using explicit `dark:` Tailwind classes (do not rely on broad CSS `!important` hacks in `src/index.css`).
   - Test mentally and visually down to **360px mobile width**:
     - Zero horizontal page overflow (`overflow-x-hidden` is a safety net, not an excuse for clipped cards).
     - Never `truncate` critical identity/education/role labels into unreadable ellipses (`BS Computer Sci...`) on mobile; adjust copy length, grid columns, or font sizing instead.
     - Keep interactive buttons/links comfortably tappable and well-spaced.

## Verification After UI Changes
- Run `npm run build` (`tsc -b && vite build`) and fix any TypeScript/Vite errors before finishing.
- Run `npm run lint` when modifying TypeScript/JSX structure or hooks.
