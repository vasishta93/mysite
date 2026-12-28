---
name: design-baseline
description: Freeze the current design of a page or section of the vasishtachary.com as a baseline (snapshot, screenshots at 390/834/1440, notes, and a Frozen-vs-Current story) before creating or editing a design. Use at the start of any redesign, restyle or new-design request, and to refresh a baseline after design-translate.
---

# design-baseline

A baseline is the agreed "before". Ideation is judged against it and translation updates it, so drift is visible instead of silent. Read `.claude/skills/design/SKILL.md` first if you haven't this session.

## 1. Pick the target and slug
- Target: `page:<key>` for a whole page, `section:<page>/<section>` for one section (keys of `sections` in `src/pages/<page>.js`). Prefer the smallest target that contains the change; use a page target when the change affects rhythm across sections.
- Slug: kebab-case, `<page>-<section>` (e.g. `home-services`, `services-page`).
- **New design (nothing exists yet):** baseline the closest existing neighbour (the section it will sit next to, or the page it joins) so the new work inherits its context. Name the slug after the new thing and say so in Intent.
- If `design/baselines/<slug>/` exists, read its `baseline.md`. If the code changed since (`Source commit` is old and `Baselines/<slug>` Frozen ≠ Current), ask whether to refresh it or keep the old one as the reference.

## 2. Freeze it
```bash
npm run build
node scripts/baseline.mjs <slug> --target <target>
```
This writes `design/baselines/<slug>/` (`snapshot.html`, `desktop.png`, `tablet.png`, `mobile.png`, `baseline.md` with an auto-generated inventory) and `src/baselines/<slug>.stories.js` (story **Baselines/<slug>**: Frozen vs Current, desktop and mobile).

## 3. Look at it
Open the three screenshots (Read the PNGs). Note what you see at each width; don't rely on the inventory alone.

## 4. Fill in `baseline.md`
Keep the auto block. Complete, briefly and concretely:
- **Intent**: what the surface must do for the visitor, and the mode (persuade for this site).
- **Invariants**: what every variant must keep. Start from the defaults and add the specific facts on this surface (headline copy, the exact metrics, CTA destinations, which components carry them). These lines appear in the ideate gallery.
- **Free to change**: what is open (layout, density, type scale, decoration, imagery, motion…). Narrow it if the user's request is narrow.
- **Open questions**: anything only the owner can answer.
Set `status: draft`.

## 5. Check and hand off
```bash
npm run build-storybook && node scripts/shots.mjs --filter baselines-<slug>
```
Must report 0 problems. Then go to `design-review` (or straight to `design-ideate` if the user explicitly skips review).

## Refresh (after translate)
```bash
node scripts/baseline.mjs <slug> --refresh
```
Archives the old snapshot under `history/<date>/`, takes a new one and rewrites only the auto block. Update Invariants if the agreed design changed them, and set `status: translated`.
