---
name: design-review
description: Review a vasishtachary.com baseline (or a variant) against the brief, the design system and a craft and accessibility rubric, producing review.md with ranked findings (keep / fix / explore) that design-ideate uses. Use after design-baseline, when asked to critique a page or section, or to check a variant before translating it.
---

# design-review

Read `.claude/skills/design/SKILL.md`, `DESIGN-SYSTEM.md` and `.claude/skills/design/reference/brief.md` first.

## Inputs
- `design/baselines/<slug>/baseline.md`, `snapshot.html`, `desktop.png`, `tablet.png`, `mobile.png`.
- For a variant: `design/explorations/<x>/round-NN/_build/vN.html` and its screenshots.

## Steps
1. **Measure** (objective, do this first):
   ```bash
   node scripts/audit.mjs <target>                 # baseline (target from baseline.md)
   node scripts/audit.mjs --file <variant>.html    # a variant
   ```
   Record axe violations, every text node below AA, overflow per width, h1 count, alt, external requests.
   Optional: `npx impeccable detect <file.html>` lists generic design tells. Treat its findings as prompts to look, not verdicts; the brief wins.
2. **Look**: read the three screenshots. For each width write what the eye lands on first, second, third, and where it gets lost.
3. **Check the system**: compare the target's source (`src/components/...`, `src/pages/<page>.js`) to `DESIGN-SYSTEM.md`: raw values that should be tokens, inline styles, one-off classes, components bent out of their documented use, near-duplicates of existing components.
4. **Check the brief**: copy, voice, scope, claims, CTA destinations. Any breach is a `blocker`.
5. **Score** with `.claude/skills/design/reference/craft-checklist.md`. Be specific and short. Every finding needs evidence.

## Output: `design/baselines/<slug>/review.md`
```markdown
# Review: <slug> (<date>, against <commit or variant>)
Scores: brief 3 · hierarchy 2 · system 2 · type 2 · layout 2 · colour 1 · responsive 3 · interaction 2 · a11y 2 · perf 2

## Findings
| id | area | severity | finding | evidence | rec |
|---|---|---|---|---|---|
| R1 | colour | blocker | Teaser text 3.9:1 on --paper-2 | audit: .offer-card ×3 | fix |
| R2 | hierarchy | major | Duration label competes with the offer name | desktop.png, cards row | explore |

## Keep
- What works and must survive (these become ideate invariants)

## Top three
1. …
```
Then add the `fix` items to **Known issues** in `baseline.md`, add any new **keep** items to its **Invariants**, and set `status: reviewed`.

## Rules
- Review what is there; don't redesign in the review. Opportunities go in as `explore`.
- `fix` means an objective defect (contrast, overflow, broken semantics, brief breach). Taste goes under `explore`.
- When reviewing a variant before translation, any `blocker` stops translation until it is fixed in a new round.
