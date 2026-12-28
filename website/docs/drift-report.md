# Drift report: vasishtachary.com, 2026-12-28

Compared with the live site on that date, at 1440, 834, 760 and 390.

## What was there
- 391 CSS selectors; 152 matched nothing on any page. 670 of 1,745 declarations had no effect.
- About 50 colours, including leftovers from earlier purple and yellow palettes.
- The same button, card and label styled in several places, with later rules patching earlier ones.

## What is the same
Text, links, image alt text, page titles, descriptions, social tags and structured data are identical on all four pages. On home at 1440, every section has the same height as before.

## What changed on purpose
| Change | Where you would notice |
|---|---|
| Yellow glow, rings and stripes → mint | Contact band on home |
| Purple hairlines → the neutral hairline | Between blocks on offer pages |
| Section labels are all 12px (some were 17 or 19px because a paragraph rule leaked into them) | "About me", offer page labels; offer pages are about 90px shorter |
| Approach heading moved up 32px (a broken sticky rule pushed it down) and now lines up with the list | Approach, above 800px |
| Email link weight and "Back to all services" size match the rest of the site | End of offer pages |
| Near-identical greys merged into named tokens | Not visible side by side |
| 7 breakpoints → 4 (900, 800, 700, 480) | Small differences between 700 and 900 |
| Focus ring is mint on dark bands (it was dark on dark) | Keyboard users |
| Header height and its offset agree between 701 and 800px | Small tablets |
| Fonts served by the site, not Google; images compressed (portrait 3.4 MB → 0.1 MB) | Faster loading |

## Left as is: needs the owner
- **Missing full stops.** Some sentences run together, for example "Two ventures I run myself They're where I test…" (ventures), "…practical next steps Selected institutions…" (colleges), "The plan is yours Run it yourself…" and "No overpromising You get a diagnosis…" (Diagnostic page). The other offer pages have the same pattern.
- **Logos.** IIITDMJ is a 30px file and looks blurry. The GGITS lettering is white, so only its seal shows.
- **Small text.** The journey labels are 8px on phones, and "AI in the work" is 9px on case cards.
