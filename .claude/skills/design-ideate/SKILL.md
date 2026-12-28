---
name: design-ideate
description: Generate several design variants of a vasishtachary.com page or section from a prompt or style reference (an example, a URL, or a named style like neo-brutalism), shown side by side with the frozen baseline in a design artifact, then iterate in rounds on the user's pick while keeping the baseline in context to avoid drift. Use after design-baseline/design-review, or whenever the user asks for variants, directions, options or a new style.
---

# design-ideate

Read `.claude/skills/design/SKILL.md`, `DESIGN-SYSTEM.md`, `.claude/skills/design/reference/brief.md` and `.claude/skills/design/reference/variant-format.md` first.

## Inputs
- A baseline: `design/baselines/<slug>/` with `baseline.md` (Intent, **Invariants**, Free to change). If none exists, run `design-baseline` first.
- `review.md` if present. Every `fix` finding must be resolved in every variant; `explore` findings are starting points.
- The user's prompt, plus any reference: a named style, a URL, a screenshot or an example. If the reference is a URL, take structure, palette and type cues only. Never copy its text, layout wholesale, images or logos.

## Round 1: diverge
1. **Translate the style into decisions.** Before writing CSS, write down for the reference: palette (bg, surface, ink, accent), type (display, body, label; Google Fonts allowed for exploration), shape (radius, border weight), depth (shadows, layering), density (spacing scale), motifs and motion. Map each to the site's tokens and components (`DESIGN-SYSTEM.md` names the classes).
2. **Plan 3–4 variants on different axes**, not shades of one idea. A good default spread:
   - **v1 faithful**: the reference applied as fully as the content allows.
   - **v2 hybrid**: the reference merged with the site's current identity (keeps mint and the dot texture, for example).
   - **v3 push**: the boldest credible version (layout as well as skin).
   - **v4 restrained**: the smallest change that still clearly reads as the new style.
   Adjust the spread to the request (e.g. "only palettes" means four palettes on the same layout).
3. **Write the round** in `design/explorations/<slug>/round-01/`: `round.json` plus `vN.css` (and `vN.html` only if the layout or markup must change). Prefer tokens, then CSS on existing component classes, then markup. Keep copy, metrics, names and links byte-for-byte; the drift check in step 5 depends on it.
4. **Build and look**:
   ```bash
   npm run build
   node scripts/explore.mjs design/explorations/<slug>/round-01 --shots
   for f in design/explorations/<slug>/round-01/_build/v*.html; do node scripts/audit.mjs --file "$f"; done
   ```
   Read the `_build/vN-1440.png` and `vN-390.png` screenshots. Fix any variant that overflows, fails AA, or looks broken before the user sees it. Write `notes.md`: one paragraph per variant (what works, what doesn't, which review findings it addresses).
5. **Drift check** each variant against the baseline Invariants and fill its `drift` field: "Kept: … Changed on purpose: …". A variant that breaks an invariant on purpose must say so; never break one silently.
6. **Show it.**
   - **With the claude-artifacts tools:** on the first round of an exploration call `guide` with `intent: "design"` and follow its answer. Unless it points to a better fit, publish the whole `_build/` folder (index.html plus every frame `.html`; leave out the PNGs) with `publish_files`, title `<Title> · round N`, icon `palette`. Store the returned slug and version in `round.json` as `"artifact": {"slug": …, "version": …}`. Later rounds republish to the same slug (`mode: "replace"`, `base_version` from the last publish), so the link stays stable and every round stays in its version history.
   - **Without them:** give the user the path `design/explorations/<slug>/round-NN/_build/index.html` to open in a browser.
   Then summarise each variant in one line and ask which to take forward, and what to change.

## Round 2+: converge
1. Record the pick in the old round (`"pick": "v2"`, plus mixes like "v2 + v3 type").
2. Create `round-0N/` with `"previous": {"round": "round-0(N-1)", "id": "v2"}`. The gallery shows **baseline → previous pick → new variants**, so both the origin and the last step stay in view.
3. Vary only what the user asked about (fonts, palette, density, one component…), keeping everything else identical to the pick. Typical rounds: 3 type pairings; 3 palettes; tighten vs relax density; one component's treatment.
4. Build, look, audit, drift-check and publish as in round 1.
5. **Drift guard:** if a round's variants have moved away from an invariant or a review `keep`, or from the user's original prompt, call it out in your summary and ask before continuing.

## Done
When the user is happy, set `pick` on the final round, set `status: exploring` in `baseline.md`, and hand off to `design-translate`. Nothing in `src/` changes during ideation.

## Rules
- Exploration files never ship. They live in `design/explorations/` (`_build/` is gitignored) and never alter `src/`, or `site/`.
- Real content only. Variants use the real copy and metrics; no lorem ipsum, no invented numbers or quotes.
- Respect the brief's content and voice rules even when the visual identity changes completely.
