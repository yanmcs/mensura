# Design rules

**System:** [Material Design 3](https://m3.material.io), chosen because this is a consumer landing page that people will often open on a phone.
**Gaps filled from:** no second system. Material publishes no page width, section spacing or landing-page hero, so those values are ours and marked below.
**Style:** colours, typeface and imagery are not decided here. They live in the `<style>` block of `index.html`.
**Tokens live in:** the `:root` rules in `index.html`. They are the source of truth for values. This file explains how to use them.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--space-50` | 4 | plan name to price |
| `--space-100` | 8 | step title to its text, header links |
| `--space-200` | 16 | phone side margin, stacked cards, heading to paragraph |
| `--space-300` | 24 | card padding, card gutter, section heading to cards, side margin from 600 up |
| `--space-600` | 48 | between sections below 840, hero column gap |
| `--space-800` | 64 | between sections from 840 up |

- Section spacing goes through `--section-gap` (our values).
- Card padding is 24 at every width.

## Grid and breakpoints

| From | Card columns | Side margin | Card gap | What changes |
| --- | --- | --- | --- | --- |
| 0 | 1 | 16 | 16 | hero picture sits under the text, plan buttons fill the card |
| 600 | 1 | 24 | 16 | plan button moves to the right of its card |
| 840 | 3 | 24 | 24 | hero becomes two columns |
| 1200 | 3 | 24 | 24 | larger page title |

- Widest content: 1200px (ours). Header, hero, sections and footer all use `.wrap`, so they share the same edges.

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Page title | `--text-hero` | 32/40, 36/44 from 600, 45/52 from 1200 | bold |
| Section heading | `--text-headline-md` | 28/36 | bold |
| Card title, logo | `--text-title-lg` | 22/28 | bold |
| Body, buttons | `--text-body-lg` | 16/24 | regular, prices bold |
| Links in header and hero, footer | `--text-label-lg` | 14/20 | regular |

## Shape and controls

- Radius: `--radius-full` for buttons, `--radius-md` for cards, `--radius-lg-inc` for the hero picture.
- Buttons and links outside body text: at least 48px high (`--control`). This is Material's minimum touch target used as the button height; Material's own button heights are 40 and 56.

## Rules for this project

- Use tokens only. If a value is missing, add it to the token block and to this file first.
- One filled button on the page: "Choose your bread". Plan buttons stay neutral.
- Headings align left with the cards below them.
- Muted text uses `--ink-muted`, which passes 4.5:1 on both the page and the hero background.

## Check after every UI change

1. Render the page at 320, 375, 600, 768, 840, 1200, 1280 and 1440px and look at each screenshot.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no sideways scroll, readable at 375px.
3. If the `big-tech-ui-designer` skill is installed, run its checker: `node <skill folder>/scripts/check.mjs index.html --target 48 --widths 320,375,600,768,840,1200,1280,1440`.
4. Fix problems in the token or shared rule, then look again.

## Accepted exceptions

- Hero picture has a 190px minimum height, kept from the original, until a real image sets its own.
- Hero paragraph is limited to `45ch` so its lines stay short.
