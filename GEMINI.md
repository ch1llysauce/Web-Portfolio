# Antigravity Workspace Instructions

Follow [AGENTS.md](AGENTS.md) and [DESIGN.md](DESIGN.md) on every task in this repository.

## Workflow Expectations
- **Before creating or redesigning any UI section, card, modal, or landing copy**, activate the `anti-ai-slop` skill at [.agents/skills/anti-ai-slop/SKILL.md](.agents/skills/anti-ai-slop/SKILL.md) and review its checklist.
- **Check both themes**: Default theme is `dark` (`#0b1020`), but every change must remain crisp and high-contrast in `light` (`#f8fafc`) without broken `text-white` on white backgrounds.
- **Keep mobile first-class**: Ensure text does not clip or truncate awkwardly on narrow viewports (`360px`–`430px`) and modals/overlays leave clean margins.
- **Verify builds**: Run `npm run build` after code changes and confirm zero TypeScript or bundler errors.
