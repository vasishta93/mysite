# vasishtachary.com design system: graph

**First touch point for any design or UI work.** Read this before opening Storybook or source files. It tells you what exists, what each part is for, how parts compose, and which tokens they read. The *Inventory* block is generated from source by `npm run build` (`npm run check` fails if it is stale). Everything else is hand-written: update it when you change the system.

Paths are relative to `website/`.

## Layers

```
tokens (src/styles/tokens.css)
  └─ globals (src/styles: base, typography, layout, motion)
       └─ primitives (brand, button, section, section-head)
            └─ components (hero, case-rail, approach, offer-card, about, venture-card…)
                 └─ shells (site-header, site-footer, page)
                      └─ sections (src/pages/*.js → sections.<name>)
                           └─ pages (4) → generated site/*.html
```

Rules of composition:
- Pages compose **sections**; sections compose **components**; components compose **primitives**. A page never styles anything itself.
- Copy and facts come from `src/content/`, never from a component.
- A component owns the classes it defines (see *Owns classes*). Don't style another component's classes from outside; add a prop or a modifier to the owner. The one exception is a parent placing its parts (`.case-card .metrics`, `.approach .section-head`).

## Page map

| Page | File | Sections, in order | Bands |
|---|---|---|---|
| home | `index.html` | hero → work → approach → services → about → ventures → speaking → contact | ink · paper · ink · paper · paper · soft · soft · ink |
| diagnostic | `gtm-diagnostic.html` | hero → who → deliverables → process → scope → terms → next | ink, then paper |
| pipeline | `pipeline-launch.html` | same recipe (`src/pages/offer-page.js`) | |
| build | `outbound-build.html` | same recipe | |

Anchors other pages rely on: `#work`, `#approach`, `#services`, `#speaking`, `#connect`, `#top`.

## Tokens: what to reach for

| Need | Token | Notes |
|---|---|---|
| Page background / alternate band | `--paper` / `--paper-2` | |
| Dark band or feature card | `.surface-ink` | Sets ink background, paper text **and the mint focus ring**. Use the class, not the colour. |
| Second dark | `--slate` | Venture card 2, mobile menu, dark hairlines. |
| The accent | `--mint`, `--mint-hover`, `rgba(var(--mint-rgb), a)` | Text and lines in mint only on ink; on paper, mint is a fill with ink text. |
| Text on paper | `--ink` (headings) · `--text` (body) · `--text-muted` (captions) | |
| Text on ink | `--paper` (headings) · `--on-dark` (body) · `--on-dark-muted` (captions) | |
| Hairlines | `--line` on paper · `--line-dark` on ink | |
| Texture | `--steel`, `rgba(var(--steel-rgb), a)` | 28px dot grid on ink surfaces. |
| Type | `--font-display` (Manrope) · `--font-body` (Poppins) | Self-hosted in `public/fonts/`. |
| Shape | `--radius-sm` cells · `--radius-md` cards on paper · `--radius-lg` dark cards · `--radius-pill` buttons | |
| Layout | `.wrap` (`--max`, `--gutter`) · `--header-h` | Page heroes add `--header-h` to their top padding: the header is transparent over them. |

Breakpoints, and only these: **900** (wide grids drop a column), **800** (two-column blocks stack), **700** (phone layout, mobile menu), **480** (small phone). Custom properties can't be used in media queries, so they are written out.

## Choosing a component

| You need… | Use | Not |
|---|---|---|
| A page band | `section({ id, tone, tight, size, body })` | a bare `<section>` |
| A section title | `sectionHead({ eyebrow, title, aside })`; second line in `<em>` | a bare `<h2>` |
| The page's h1 | `hero()` on home, `offerHero()` on offer pages | a second h1 |
| The main action | `button({ variant: 'primary' })`, linking to `site.booking` | new link styles |
| A quiet action | `linkAction()` | |
| Client results | `caseRail({ items })` of `caseCard()`; data in `content/cases.js` | new metric markup |
| Four figures on ink | `metrics()` | |
| A numbered sequence on ink | `steps()` | |
| Offers | `offerGrid()` / `offerCard()`; data in `content/offers.js` | |
| Own ventures | `ventureGrid()` | `caseCard()` (that is for client work) |
| A list of organisations | `institutionList()` | a logo wall |
| Long-form offer content | `offerDetail()` inside `offerBody()` | |
| The closing ask | `contactBand()` on home, `offerNext()` on offer pages | |

## Motifs → where they live

| Motif | Implementation |
|---|---|
| Dot texture | Background of `.hero::before`, `.case-card`, `.approach`. Ink surfaces only. |
| Mint poster with stickers | `heroPanel()`. Once per site. |
| Stuck → working path | `journey()`. Tells the brand idea; hero only. |
| Tilted board | `.metrics` (2deg), `.hero-panel` (1.5deg). Flat on phones. |
| Two-line headline, second line light | `<em>` inside `h2` |
| Mint full stop | `.dot`, offer page headings only |

## Behaviour

`src/scripts/site.js` handles the case rail controls, closing the mobile menu, and the header turning solid after the hero. A page without `.hero` or `.offer-hero` keeps a transparent header, so start every page with a dark hero.

## Working on design

Use the design skill family (`.claude/skills/design` → `design-baseline` → `design-review` → `design-ideate` → `design-translate`): freeze a baseline, review it, explore variants in a design artifact with the baseline in view, then translate the pick into `src/` and refresh the baseline. Decisions are logged in `design/decisions.md`; what was cleaned up when this system was built is in `docs/drift-report.md`.

## Inventory (generated)

<!-- graph:start (generated by scripts/graph.mjs; do not edit inside these markers) -->
### Composition

```mermaid
flowchart LR
  subgraph Pages
    page_home[home]
    page_diagnostic[diagnostic]
    page_pipeline[pipeline]
    page_build[build]
  end
  about(about)
  approach(approach)
  brand(brand)
  button(button)
  case_card(case-card)
  case_rail(case-rail)
  contact_band(contact-band)
  hero(hero)
  hero_panel(hero-panel)
  institution_list(institution-list)
  journey(journey)
  metrics(metrics)
  offer_card(offer-card)
  offer_detail(offer-detail)
  offer_hero(offer-hero)
  section(section)
  section_head(section-head)
  steps(steps)
  venture_card(venture-card)
  page[[page]]
  site_footer[[site-footer]]
  site_header[[site-header]]
  approach --> section_head
  approach --> steps
  case_card --> metrics
  case_rail --> case_card
  contact_band --> button
  hero --> button
  hero --> hero_panel
  hero --> journey
  offer_card --> button
  offer_detail --> button
  offer_hero --> button
  page --> site_footer
  page --> site_header
  page_build --> offer_detail
  page_build --> offer_hero
  page_diagnostic --> offer_detail
  page_diagnostic --> offer_hero
  page_home --> about
  page_home --> approach
  page_home --> case_rail
  page_home --> contact_band
  page_home --> hero
  page_home --> institution_list
  page_home --> offer_card
  page_home --> section
  page_home --> section_head
  page_home --> venture_card
  page_pipeline --> offer_detail
  page_pipeline --> offer_hero
  site_footer --> brand
  site_header --> brand
  site_header --> button
```

### Components and shells

| Unit | Owns classes | Composes | Used in | Stories |
|---|---|---|---|---|
| **about** (component)<br>`src/components/about`<br>`about()` | `.about` `.about-portrait` `.about-copy` | — | home/about | yes |
| **approach** (component)<br>`src/components/approach`<br>`approach()` | `.approach` `.approach-areas` `.approach-next` | section-head, steps | home/approach | yes |
| **brand** (component)<br>`src/components/brand`<br>`brand()` | `.brand` `.brand--ink` | — | via site-footer<br>via site-header | yes |
| **button** (component)<br>`src/components/button`<br>`button()` `linkAction()` | `.button` `.button--primary` `.button--outline` `.button--lg` `.link-action` | — | build/hero<br>build/next<br>diagnostic/hero<br>diagnostic/next<br>home/contact<br>home/hero<br>home/services<br>pipeline/hero<br>pipeline/next<br>via contact-band<br>via hero<br>via offer-card<br>via offer-detail<br>via offer-hero<br>via site-header | yes |
| **case-card** (component)<br>`src/components/case-card`<br>`caseCard()` | `.case-card` `.case-card-top` `.case-card-mark` `.case-card-summary` `.case-card-ai` | metrics | home/work<br>via case-rail | yes |
| **case-rail** (component)<br>`src/components/case-rail`<br>`caseRail()` | `.case-hint` `.case-rail` `.case-controls` `.case-counter` | case-card | home/work | yes |
| **contact-band** (component)<br>`src/components/contact-band`<br>`contactBand()` | `.contact-band` | button | home/contact | yes |
| **hero** (component)<br>`src/components/hero`<br>`hero()` | `.hero` `.hero-inner` `.hero-grid` `.hero-copy` `.hero-eyebrow` `.hero-intro` `.hero-focus` `.hero-actions` `.hero-secondary` | button, hero-panel, journey | home/hero | yes |
| **hero-panel** (component)<br>`src/components/hero-panel`<br>`heroPanel()` | `.hero-art` `.hero-panel` `.hero-panel-top` `.hero-panel-bottom` `.hero-panel-main` `.hero-sticker` | — | home/hero<br>via hero | yes |
| **institution-list** (component)<br>`src/components/institution-list`<br>`institutionList()` | `.institutions` `.institution` `.institution-logo` `.speaking-intro` `.speaking-invite` | — | home/speaking | yes |
| **journey** (component)<br>`src/components/journey`<br>`journey()` | `.journey-caption` `.journey` `.journey-stop` | — | home/hero<br>via hero | yes |
| **metrics** (component)<br>`src/components/metrics`<br>`metrics()` | `.metrics` | — | home/work<br>via case-card | yes |
| **offer-card** (component)<br>`src/components/offer-card`<br>`offerCard()` `offerGrid()` | `.offer-grid` `.offer-card` | button | home/services | yes |
| **offer-detail** (component)<br>`src/components/offer-detail`<br>`offerDetail()` `offerNext()` `offerBody()` | `.offer-body` `.offer-detail` | button | build/deliverables<br>build/next<br>build/process<br>build/scope<br>build/terms<br>build/who<br>diagnostic/deliverables<br>diagnostic/next<br>diagnostic/process<br>diagnostic/scope<br>diagnostic/terms<br>diagnostic/who<br>pipeline/deliverables<br>pipeline/next<br>pipeline/process<br>pipeline/scope<br>pipeline/terms<br>pipeline/who | yes |
| **offer-hero** (component)<br>`src/components/offer-hero`<br>`offerHero()` | `.offer-hero` `.offer-hero-back` `.offer-hero-headline` `.offer-hero-lede` | button | build/hero<br>diagnostic/hero<br>pipeline/hero | yes |
| **section** (component)<br>`src/components/section`<br>`section()` | `.section` `.section--soft` `.section--compact` `.section--tight-top` `.section--tight-bottom` | — | home/about<br>home/approach<br>home/contact<br>home/services<br>home/speaking<br>home/ventures<br>home/work | yes |
| **section-head** (component)<br>`src/components/section-head`<br>`sectionHead()` | `.section-head` | — | home/approach<br>home/services<br>home/speaking<br>home/ventures<br>home/work<br>via approach | yes |
| **steps** (component)<br>`src/components/steps`<br>`steps()` | `.steps` | — | home/approach<br>via approach | yes |
| **venture-card** (component)<br>`src/components/venture-card`<br>`ventureCard()` `ventureGrid()` | `.venture-grid` `.venture-card` `.venture-logo` | — | home/ventures | yes |
| **page** (shell)<br>`src/shells/page`<br>`pageFrame()` `pageDocument()` | — | site-header, site-footer | every page | yes |
| **site-footer** (shell)<br>`src/shells/site-footer`<br>`siteFooter()` | `.site-footer` `.site-footer-links` `.site-footer-top` | brand | every page<br>via page | yes |
| **site-header** (shell)<br>`src/shells/site-header`<br>`siteHeader()` | `.site-header` `.site-nav` `.site-menu` | brand, button | every page<br>via page | yes |

### Global styles (`src/styles/`)

| File | Defines |
|---|---|
| `base.css` | `*` `html` `body` `a` `a:focus-visible` `button:focus-visible` `summary:focus-visible` `[tabindex]:focus-visible` `.skip-link` `.skip-link:focus` `section[id]` |
| `layout.css` | `.wrap` `.surface-ink` |
| `motion.css` | `html` `*` `*::before` `*::after` |
| `tokens.css` | `:root` |
| `typography.css` | `h1` `h2` `h3` `p` `.eyebrow` `.dot` |

### Tokens

| Token | Value | Read by |
|---|---|---|
| `--ink` | `#20262b` | button, case-rail, hero-panel, journey, metrics, site-header |
| `--slate` | `#34444a` | case-card, metrics, venture-card, site-header |
| `--paper` | `#f2f4f1` | case-rail, contact-band, hero-panel, metrics, venture-card, site-header |
| `--paper-2` | `#e7e9e5` | case-rail, metrics, section |
| `--mint` | `#8df0ce` | approach, button, case-card, contact-band, hero, hero-panel, journey, metrics, offer-card, offer-hero, steps, venture-card, site-header |
| `--mint-hover` | `#b1f6de` | button |
| `--mint-rgb` | `141, 240, 206` | approach, case-card, contact-band, hero |
| `--text` | `#343632` | about, institution-list, offer-card, offer-detail |
| `--text-muted` | `#4a4c49` | case-rail, institution-list |
| `--on-dark` | `#dfe2dd` | approach, case-card, hero, journey, offer-hero, steps, venture-card |
| `--on-dark-muted` | `#c4d0cd` | hero, journey, site-header |
| `--line` | `#afb1ad` | case-rail, institution-list, offer-card, offer-detail |
| `--line-dark` | `#70736d` | approach, steps |
| `--steel` | `#70868b` | case-rail, journey, site-header |
| `--steel-rgb` | `112, 134, 139` | approach, case-card, hero |
| `--ink-rgb` | `32, 38, 43` | hero-panel |
| `--paper-rgb` | `242, 244, 241` | hero |
| `--font-display` | `Manrope, Arial, sans-serif` | globals only |
| `--font-body` | `Poppins, Arial, sans-serif` | globals only |
| `--radius-sm` | `12px` | metrics, venture-card |
| `--radius-md` | `16px` | metrics, offer-card |
| `--radius-lg` | `28px` | case-card, venture-card |
| `--radius-pill` | `999px` | button, hero-panel, site-header |
| `--max` | `1200px` | site-header |
| `--gutter` | `48px` | site-header |
| `--header-h` | `100px` | hero, offer-hero, site-header |
| `--header-h` | `78px` | hero, offer-hero, site-header |
| `--gutter` | `20px` | site-header |
| `--radius-lg` | `22px` | case-card, venture-card |
<!-- graph:end -->
