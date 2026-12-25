# Design rules

**System:** [Ant Design](https://ant.design/docs/spec/layout/), structure only, chosen because this is an admin back office made of tables, forms and settings.
**Gaps filled from:** no second system. Values marked "ours" are project decisions, because Ant publishes none.
**Style:** colours and typeface are not decided here. They live in the `<style>` block of `index.html`.
**Tokens live in:** the `:root` block of `index.html`. That block is the source of truth for values. This file explains how to use them.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--space-xxs` | 4 | vertical inset of the navigation strip |
| `--space-xs` | 8 | between controls in one row, tag padding |
| `--space-sm` | 12 | table cells, field padding, navigation item padding |
| `--space-md` | 16 | between related blocks, card and button side padding |
| `--space-lg` | 24 | top of the content area, side margin from 768px |
| `--space-xl` | 32 | between page sections |

## Breakpoints

| From | Side margin | What changes |
| --- | --- | --- |
| 0 | 16 (ours) | Section navigation is a strip that scrolls sideways. Summary is one card with a row per figure. Each table row is a stacked block |
| 768 | 24 (ours) | Summary becomes three cards. The table is a real table |
| 992 | 24 (ours) | Section navigation becomes a 200px sidebar. Controls shrink to mouse sizes |

- Widest content: 1168px.
- From 992px, the brand fills the sidebar column, so the top links start on the content's left edge.

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Page title (h1) | `--text-h3` | 24/32 | bold |
| Section title (h2), brand, summary figures | `--text-lg` | 16/24 | bold |
| Body, buttons, table | `--text-base` | 14/22 | regular; the name in each row is bold |
| Table headers, emails, tags | `--text-sm` | 12/20 | table headers bold, the rest regular |

Search and select text is 16px below 992px, because iOS zooms into smaller fields.

## Shape and controls

- Radius: `--radius-md` (6) for controls, `--radius-lg` (8) for cards, `--radius-sm` (4) for tags and navigation items.
- Control height (`--control`): 44 below 992px (ours, for touch), 32 from 992px. Controls in the same row share one height.
- Navigation items (`--nav-item`): 44 below 992px, 40 from there up.
- Smallest click target: 24px, and 44px below 992px.

## Rules for this project

- Use tokens only. If a value is missing, add it to `:root` and to this file first.
- One filled (primary) button per page, on the title row.
- Numbers in table columns are right-aligned with `tabular-nums`, header included.
- When a table stacks on phones, a value that is unclear alone shows its column name through `data-label`. Keep the ARIA `role` attributes on the table markup: they preserve its meaning when `display` changes.

## Check after every UI change

1. Render the page at 375, 767, 768, 991, 992 and 1280px and look at each screenshot.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no sideways page scroll, readable at 375px.
3. If the `big-tech-ui-designer` skill is installed, run its checker twice:
   - `node <skill folder>/scripts/check.mjs index.html --widths 375,767,768,991 --target 44`
   - `node <skill folder>/scripts/check.mjs index.html --widths 992,1280`
4. Fix problems in the token or shared rule, then look again.

## Accepted exceptions

- None.
