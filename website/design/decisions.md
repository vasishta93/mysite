# Design decisions (newest first)

## 2026-12-28: Design system for vasishtachary.com

- **Context:** the site was hand-edited HTML with one stylesheet that had been patched through several palettes. The owner asked for one set of components and stories, a graph agents can read first, and a family of design skills.
- **Decision:** rebuild the four live pages from components in `src/`, and generate `site/` from them. Copy, links and metadata stay identical. The look stays the same apart from the drift fixes in `docs/drift-report.md`.
- **Rationale:** the same functions render the stories and the shipped pages, so the two can't disagree.
- **Consequences:** edit `src/`, never the HTML. The first baseline is `home-services`. Review findings are recorded but not applied: they are choices for the first exploration round.
