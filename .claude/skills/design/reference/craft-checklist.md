# Review rubric

Score each area 0–3 (0 broken, 1 weak, 2 sound, 3 strong). Every finding gets an id (`R1`, `R2`…), an area, a severity (`blocker` / `major` / `minor`), the evidence (selector, screenshot, measurement) and a recommendation: **keep**, **fix** (objective defect, any variant must resolve it) or **explore** (a design opportunity for ideate).

1. **Brief compliance**: copy rules, voice ("I"), scope, no invented claims, offer CTAs lead to the fit call.
2. **Hierarchy**: one clear focal point per screen, the headline readable in one glance, the next action obvious, scannable metrics.
3. **System consistency**: tokens only (no raw hex), existing components reused, no one-off spacing or type sizes, labels use `.eyebrow`, no inline styles.
4. **Typography**: scale steps, line length (45–75ch body), line-height, tracking on small-caps labels, widows in headlines.
5. **Layout and rhythm**: alignment to `.wrap`, consistent section padding, equal-height cards in rows, columns ending together, gutters at 390.
6. **Colour and contrast**: one accent used for meaning (action, emphasis, data), AA for all real text (`scripts/audit.mjs`), not relying on colour alone.
7. **Responsiveness**: 390 / 834 / 1440 with no overflow, sensible stacking order, tap targets ≥ 44px on mobile.
8. **Interaction and motion**: visible focus, hover states that don't move layout, reduced motion respected, nothing animating for its own sake.
9. **Accessibility semantics**: landmarks, heading order, labelled controls, alt text, link text that makes sense out of context.
10. **Performance**: image weight and dimensions, font files, no layout shift.

End with: the three findings that matter most, and what must stay (the **keep** list becomes ideate's invariants).
