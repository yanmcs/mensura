# Design rules

**System:** [Ant Design](https://ant.design/docs/spec/layout/), chosen because this is an admin back office built from tables, filters and small actions.
**Gaps filled from:** none. Values marked "ours" below are not published by Ant.
**Brand:** Tidewater purple: `--color-brand` #4b50c9 for the main action and focus, `--color-brand-dark` #2b2f77 for the header, `--color-brand-tint` #dcdcf0 for the current page. System fonts only.
**Tokens live in:** the `:root` block at the top of `index.html`. That block is the source of truth for values.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--space-xxs` | 4 | between navigation items |
| `--space-xs` | 8 | between controls in a row, inside narrow table cells |
| `--space-sm` | 12 | input padding, table cell top and bottom |
| `--space-md` | 16 | card padding, heading to its content, cards in a row |
| `--space-lg` | 24 | top of the page content |
| `--space-xl` | 32 | between page sections |

`--page-margin` and `--cell-inline` choose from this scale by width.

## Grid and breakpoints

| From | Side margin | What changes |
| --- | --- | --- |
| 0 | 16 | Section navigation is a strip that scrolls sideways. Stats are one list. Each member is a stacked block. |
| 576 | 16 | Search, role filter and invite button share one row. |
| 768 | 24 | Stats become three cards. Members become a table with 8px cell sides. |
| 992 | 32 | Section navigation moves to a 200px side column. |
| 1200 | 32 | Table cell sides grow to 16px. |

- Widest content area: 1200px, including its margins.
- Navigation text, brand and content line up on the side margin below 992. From 992, navigation text lines up with the brand.

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Page title | `--text-h3` | 24/32 | 600 |
| Section title, stat number | `--text-h4` | 20/28 | 600 |
| Brand, input text on touch layouts | `--text-lg` | 16/24 | 600 / 400 |
| Body, buttons, table | `--text-base` | 14/22 | 400, 500 on buttons, 600 on names |
| Email, table header, tag | `--text-sm` | 12/20 | 400, 600, 500 |

## Shape and controls

- Radius: `--radius-sm` 4 for tags, `--radius-md` 6 for controls, `--radius-lg` 8 for cards and the table.
- `--control` sets the height of every input, select and button: 32 from 768 up, 44 below 768 and on touch screens (44 is ours). Never set a height on one control.
- `--nav-item`: 40 from 768 up, 44 below 768 and on touch screens.
- Input text is 16px on touch layouts, because iOS zooms the page on smaller text.
- Smallest click target: 24px, and 44px on touch layouts.

## Rules for this project

- Use tokens only. If a value is missing, add it to `:root` and to this file first.
- One filled purple button per view. Row actions stay outlined; Remove turns red only on hover and focus.
- Numbers in tables are right-aligned with `tabular-nums`.
- Status is always a word in a tag, never colour alone.
- Every table cell except the name, status and actions needs a `data-label`: it is the visible label on phones. Keep the `role` attributes, because the phone layout would otherwise lose the table meaning for screen readers.
- Text contrast is at least 4.5:1. Control borders use `--color-control-line` (at least 3:1); `--color-line` is only for dividers and cards.

## Check after every UI change

1. Render the page at 320, 375, 576, 767, 768, 992, 1200 and 1280px and look at each screenshot.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no sideways page scroll, readable at 375px.
3. If the `big-tech-ui-designer` skill is installed, run its checker: `node <skill folder>/scripts/check.mjs index.html --widths 320,375,576,767,768,992,1200,1280`, then again with `--widths 320,375,767 --target 44`.
4. Fix problems in the token or shared rule, then look again.

## Accepted exceptions

- The section navigation strip scrolls sideways inside itself on phones. "Team members" stays visible without scrolling.
