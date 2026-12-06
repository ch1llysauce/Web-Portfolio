# Anti-AI-Slop Audit Checklist

Run through these checks before considering any UI or copy change complete.

## 1. Copy & Tone Checks
- [ ] **Zero AI cliché words**: No *elevate, seamless, empower, cutting-edge, next-gen, revolutionize, harness, delve, tapestry, synergy, passionate innovator, crafting digital experiences*.
- [ ] **Specificity over fluff**: Stack tags and descriptions name concrete tools (`Groq AI`, `React Native`, `SQLite`, `MongoDB`) rather than vague labels (`AI`, `Modern Tech`).
- [ ] **No fabricated social proof**: No invented client testimonials, star ratings, download counts, or fake logos.
- [ ] **Restrained punctuation/emoji**: Avoid emoji clusters and em dashes (`—`) in UI copy, headings, nav links, or feature bullets.

## 2. Visual & Surface Checks
- [ ] **Palette consistency**: Uses `#0b1020` / `#12182b` (dark) and `#f8fafc` / `white` (light) with indigo (`indigo-500` / `indigo-600`) primary accents.
- [ ] **No neon/glow overload**: Cards rely on crisp `1px` borders (`border-slate-200 dark:border-white/[0.10]`) and subtle hover shifts, not glowing rainbow frames.
- [ ] **Typography hierarchy**: `Geist` for headings (`h1–h3`), `Inter` for body copy, `Fira Code` (`font-mono`) for badges/code/metadata.
- [ ] **Motion discipline**: Smooth short transitions (`150–300ms` or calibrated springs); no gratuitous `animate-bounce` or `animate-pulse` on buttons/cards.

## 3. Dual-Theme & Responsive Checks
- [ ] **Light mode contrast**: Headings (`slate-900`), body (`slate-600`), borders (`slate-200`), and modal toolbars are clearly legible without relying on brittle CSS `!important` overrides.
- [ ] **Dark mode depth**: Surfaces (`#12182b`) separate cleanly from `#0b1020` canvas without harsh pure-white borders.
- [ ] **Mobile (`360px`) fit**:
  - [ ] No truncated multi-word labels in 2-column bento cards.
  - [ ] No clipped edges on zoomed/scrollable modals.
  - [ ] Touch targets have clear spacing (`gap-1.5` / `gap-2` minimum).

## 4. Technical Cleanliness
- [ ] Reuses `src/components/ui/*` primitives.
- [ ] `npm run build` passes cleanly (`exit code 0`).
- [ ] `npm run lint` passes with no new warnings or errors.
