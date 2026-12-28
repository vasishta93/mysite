---
name: design-translate
description: Translate the picked design-ideate variant into real vasishtachary.com code (tokens, component CSS/JS, pages, stories), verify it against the frozen baseline, then refresh the baseline and update DESIGN-SYSTEM.md and the decision log. Use when the user picks a variant ("go with v2", "ship it", "apply this").
---

# design-translate

Read `.claude/skills/design/SKILL.md` and `DESIGN-SYSTEM.md` first.

## Inputs
- The final round: `design/explorations/<slug>/round-NN/round.json` with `pick`, plus the picked `vN.css` / `vN.html` / `tokens` / `googleFonts`.
- `design/baselines/<slug>/baseline.md` (+ `review.md`).

If `pick` is not set, ask which variant. If the variant has open `blocker` findings (from `design-review` on the variant, or from the audit), stop and fix them in a new round first.

## 1. Plan the mapping (write it down before editing)
For every change in the variant, decide where it lives:
| Variant change | Goes to |
|---|---|
| `tokens` entry that restyles an existing concept | change the value in `src/styles/tokens.css` |
| `tokens` entry for a new concept | a new, named token in `tokens.css` |
| CSS on `.some-class` | the component that owns the class (`DESIGN-SYSTEM.md` lists owners) |
| markup change | the component's `.js`: add an optional prop or variant; do not fork the component |
| new font from `googleFonts` | self-host it (step 3) |
| page-specific arrangement | `src/pages/<page>.js` |

**Scope decision.** A change to a shared component or token affects every use. List the uses from `DESIGN-SYSTEM.md`. If the user asked for one section only, add a variant prop (e.g. `offerCard({ tone: 'slab' })` → `.offer-card--slab`) instead of a global change. If you can't tell, ask.

## 2. Implement in `src/`
- Edit tokens, component CSS and JS, and pages. Keep class names meaningful (BEM-ish modifiers for variants).
- Add or update stories: every new prop or variant gets a story; the component's existing stories must still render.
- New component? `.js` + `.css` + `.stories.js`, add it to `scripts/css-order.js`, and add a node to `DESIGN-SYSTEM.md`.
- No raw hex in component CSS, no inline styles, no copy or metric changes.

## 3. Self-host new fonts (the shipped site makes no external requests)
```bash
curl -s -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36" \
  "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap" > /tmp/font.css   # read the latin src: url(...)
curl -s -o public/fonts/archivo-black-400.woff2 "<latin woff2 url from /tmp/font.css>"
```
Add an `@font-face` to `public/fonts.css` (`font-display: swap`) and a token in `tokens.css` (e.g. `--font-display`). Check the licence is OFL or Apache. Remove fonts that no longer ship.

## 4. Verify against the frozen baseline
```bash
npm run build && npm run check
npm run build-storybook && node scripts/shots.mjs              # all stories: 0 problems
node scripts/audit.mjs <target>                                # 0 axe violations, 0 contrast failures
```
- Open story **Baselines/<slug>**: Frozen (before) vs Current (after). Current should match the picked variant; anything else that changed is drift and must be explained or reverted.
- Shared component changed? Screenshot the other pages that use it (`node scripts/shots.mjs --filter pages- --out /tmp/after`) and look at them.
- Compare Current with the variant's `_build/vN-1440.png` / `vN-390.png`. Differences must be deliberate (self-hosted font metrics, real responsive behaviour).

## 5. Close the loop
```bash
node scripts/baseline.mjs <slug> --refresh
```
- Update `baseline.md`: Invariants if they changed, `status: translated`, and a line linking the exploration round.
- Update `DESIGN-SYSTEM.md`: the inventory block regenerates on `npm run build`; edit the hand-written parts (token guide, motifs, "Choosing a component", page map) for anything new or changed.
- Append to `design/decisions.md`: date · context · decision (which variant, what it changed) · rationale · consequences (what else changed, follow-ups).
- Commit on a feature branch. Merging to `main` does not deploy vasishtachary.com (see `AGENTS.md`); deploying `site/` needs the owner's go-ahead every time.
