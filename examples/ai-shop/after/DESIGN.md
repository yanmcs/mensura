# Design rules

**System:** [Ant Design](https://ant.design/docs/spec/introduce), structure only, chosen because this is an admin back-office page.
**Style:** colours, system font, uppercase grey card titles, 10px cards and pill badges belong to the page, not to Ant.
**Tokens live in:** the `:root` block of `index.html`. That is the source of truth for values.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--space-xxs` | 4 | label/value rows, totals rows |
| `--space-xs` | 8 | subheading to its content, table cell sides, badge sides |
| `--space-sm` | 12 | card title to its content, item rows, timeline steps |
| `--space-md` | 16 | between cards; page margin and card padding below 768 |
| `--space-lg` | 24 | between groups in a card; page margin and card padding from 768 |

## Grid and breakpoints

| From | Side margin | What changes |
| --- | --- | --- |
| 0 | 16 | one column: Items, Shipping, Customer, Payment; item price and quantity sit under the product name |
| 576 | 16 | item price and quantity get their own columns |
| 768 | 24 | Customer and Payment share a row; Shipping splits in two |
| 992 | 24 | Items beside Customer and Payment, 2:1; Shipping full width below |

- Widest container: `--container` (1100 including side margins), shared by header and content.

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Page title (h1) | `--text-title` | 24/32 | 700 |
| Grand total | `--text-total` | 20/28 | 700 |
| Card title (h2), body | `--text-base` | 14/22 | 700 uppercase, 400 |
| Subheading (h3), table head, SKU, badge | `--text-sm` | 12/20 (badge 12/22) | 600, SKU 400 |

## Rules for this project

- Use tokens only. If a value is missing, add it to `:root` and here first.
- Numbers are right-aligned with tabular figures; totals labels sit next to their values.
- Every label/value list uses `--label-col`, so values line up between cards.
- A group inside a card gets an h3, never a second h2.

## Check after every UI change

1. Render at 320, 375, 576, 768, 992 and 1280px and look at each screenshot: clear first focus, visible grouping, shared edges, no sideways scroll.
2. If the `mensura` skill is installed: `node <skill folder>/scripts/check.mjs index.html --widths 320,375,576,768,992,1280`.

## Accepted exceptions

- Timeline dot and line offsets are optical, to centre them on the text.
