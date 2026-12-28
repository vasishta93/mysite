# Agent instructions: mysite

**Public repository.** Never commit secrets, private notes, or client data beyond what the live site already shows.

## Two sites live here

| Folder | What it is | Served at |
|---|---|---|
| `website/` | **vasishtachary.com**: source, design system, stories and the generated pages (`website/site/`) | Vercel project `vasishta-portfolio-private`, deployed by hand. **Merging to `main` does not update it.** |
| repo root (`index.html`, `styles.css`, `ai-automation/`, `ai-mvp/`, `problem-discovery-session/`, `api/`, `assets/`) | The older October 2026 site and its API. Leave it alone unless asked. | Vercel project `mysite` (track.vasishtachary.com), deployed from `main` automatically. |

`.vercelignore` keeps `website/` and the agent files out of the `mysite` deployment.

## Working on vasishtachary.com (read in this order)
1. `website/DESIGN-SYSTEM.md`: the graph of tokens, components, shells and pages. **First touch point for any design or UI work**, before stories or source.
2. `.claude/skills/design/reference/brief.md`: content, voice and brand rules. The brief wins.
3. For design work, follow the skill family in `.claude/skills/`: `design` (entry point) → `design-baseline` → `design-review` → `design-ideate` → `design-translate`. Agents without skill support: read those `SKILL.md` files as instructions.

## How the code works (run commands in `website/`)
- `src/` is the source of truth. Components: `src/components/<name>/<name>.{js,css,stories.js}`. Shells: `src/shells/`. Pages: `src/pages/` (`meta`, `sections`, `main`). Copy and facts: `src/content/`. Images, logos and fonts: `public/`.
- `npm run build` generates `site/`, the section and page stories, and the inventory in `DESIGN-SYSTEM.md`. **Never edit generated files.** `npm run check` fails if they are stale, if a component uses a raw colour, or if markup uses a class nobody defines. Run it before committing.
- `npm run storybook` shows every primitive, component, shell, section and page, rendered by the same functions the build uses.

## Rules
- Do not change copy, metrics, client names, links or the email address unless asked. Never invent any of them.
- Copy says "I", not "we".
- Tokens before raw values; reuse components before adding new ones. A new component needs `.js`, `.css`, `.stories.js` and an entry in `scripts/css-order.js`.
- AA contrast, one h1 per page, visible focus, no horizontal overflow at 390 / 834 / 1440, reduced motion respected.
- The site makes no external requests (fonts are self-hosted).
- Work on a branch.
- Deploying to vasishtachary.com needs the owner's go-ahead. The deployable folder is `website/site/`.

## Subagents
When delegating, include: "Read AGENTS.md and website/DESIGN-SYSTEM.md first. Do not edit generated files; run npm run build && npm run check before finishing."
