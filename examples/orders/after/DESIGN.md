# Design rules

**System:** Plantly's own tokens. No outside design system.
**Brand:** green on cream, Georgia, friendly tone, British spelling.
**Tokens live in:** `styles.css` (`:root`). That file is the source of truth for values. This file explains how to use them.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--gap-s` | 6 | a name and the detail line under it |
| `--gap-m` | 12 | parts of a card, controls in a row, cards in a list, card padding on phones |
| `--gap-l` | 24 | page side margin, title / toolbar / list, card padding from 600px |
| `--gap-xl` | 48 | major page sections |

## Layout

- Use `.wrap` for every page: 960px at most, 24px side margins. Everything inside shares its left and right edges.
- One breakpoint, 600px. Below it, the search field takes its own row and card content stacks beside the picture. Above it, controls share one row and the price sits top right.
- Never set a fixed width on a card.

## Type

| Role | Token | Size |
| --- | --- | --- |
| Page title (`h1`) | `--font-xl` | 34 |
| Card title (`h2`) | `--font-l` | 22 |
| Body, prices, main controls | `--font-m` | 17 |
| Details, buttons inside cards | `--font-s` | 14 |

## Colour, shape and controls

- `--ink` for text, `--ink-soft` for details and field borders, `--line` for card borders only (too faint for controls), `--paper` for cards and fields, `--leaf` for picture placeholders and hover.
- Radius: `--round` everywhere.
- Buttons and fields are at least `--control` (44px) high.
- `.btn` is the one main action in a view. Add `.btn-quiet` for the rest and `.btn-small` inside cards. Text fields use `.field`.

## Check after every UI change

1. Render the page at 375, 768 and 1280px and look at each screenshot.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no sideways scroll.
3. If the `big-tech-ui-designer` skill is installed, run `node <skill folder>/scripts/check.mjs <page> --space 6,12,24,48 --radius 10 --text 14,17,22,34 --target 44`.

## Accepted exceptions

- `index.html` still uses the browser's default heading and paragraph margins.
