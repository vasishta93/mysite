# Review: home-services (2026-12-28, first baseline)
Scores: brief 3 · hierarchy 2 · system 3 · type 2 · layout 2 · colour 2 · responsive 2 · interaction 1 · a11y 3 · perf 3

Audit: 0 axe violations, 0 text nodes below AA, 0px overflow at 390 / 834 / 1440.

## Findings
| id | area | severity | finding | evidence | rec |
|---|---|---|---|---|---|
| R1 | layout | minor | "See what's included" sits at a different height in each card, because it follows the text instead of the card's bottom edge | desktop.png: card 2 is 25px higher; tablet.png: 3 heights | fix |
| R2 | interaction | minor | Hover only turns a 1px border mint on paper (1.2:1), and only the small link is clickable although the whole card reacts | `.offer-card:hover` | fix |
| R3 | hierarchy | major | The three offers look identical, so nothing helps a visitor choose; the "start with the Diagnostic" advice is only in the aside | desktop.png | explore |
| R4 | hierarchy | minor | Who each offer is for (team size) is buried at the end of the teaser | desktop.png, card text | explore |
| R5 | colour | minor | The quietest band on the page: no ink, no mint, no texture, between two of the strongest bands | page screenshot | explore |
| R6 | responsive | minor | At 834 the cards are narrow: names wrap to 2 or 3 lines and text to 8 | tablet.png | explore |

## Keep
- Duration first, name second: it answers "how long" at once.
- The two-line headline with the light second line.
- One link per offer, no competing buttons.

## Top three
1. R3: show how the offers differ and where to start.
2. R1: align the links.
3. R2: a hover and click target that match.
