---
slug: home-services
target: section:home/services
status: reviewed   # draft -> reviewed -> exploring -> translated
---

# Baseline: home-services

<!-- auto:start (rewritten by scripts/baseline.mjs) -->
Snapshot: `snapshot.html` · Screenshots: `desktop.png` (1440) · `tablet.png` (834) · `mobile.png` (390)
Source commit: 2cc0885 · Taken: 2026-12-28 · Horizontal overflow: desktop 0px, tablet 0px, mobile 0px

### Components and classes in play
- `components/button/button`: .link-action
- `components/offer-card/offer-card`: .offer-grid .offer-card
- `components/section-head/section-head`: .section-head
- `components/section/section`: .section
- `styles/layout`: .wrap
- `styles/typography`: .eyebrow
<!-- auto:end -->

## Intent
Help a founder or team lead pick the one offer that fits them, and open its page. Mode: persuade.

## Invariants (must survive every variant)
- Copy, metrics and client names stay exactly as they are (from src/content/).
- One accent colour (mint); ink and paper bands unless the exploration brief says otherwise.
- Exactly three offers, in this order: Marketing Diagnostic (1 WEEK), Pipeline Launch Sprint (3 WEEKS), AI & Automation Build (3 WEEKS + 30 DAYS).
- Each offer links to its own page: `gtm-diagnostic.html`, `pipeline-launch.html`, `outbound-build.html`.
- The section keeps `id="services"` (the nav and the offer pages link to it).
- Duration stays visible on each offer without a click.
- AA contrast, visible focus, no horizontal overflow at 390 / 834 / 1440.

## Free to change
Layout, density, type scale, surfaces, decoration, how durations are shown, hover states. The cards don't have to stay cards.

## Known issues
- R1: links sit at different heights across the three cards.
- R2: the only hover cue is a 1px mint border on paper, which is close to invisible.

## Open questions
- Is one offer the recommended first step? The Approach section points to the Diagnostic; this section treats all three equally.
