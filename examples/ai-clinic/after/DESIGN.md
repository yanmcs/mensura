# Design rules

**System:** [Ant Design](https://ant.design/docs/spec/layout/), for its spacing, type steps and control sizes: this is a back-office page with a table and a form.
**Style:** colours and the system font are the page's own. They live in `:root` in `index.html`.
**Tokens live in:** `:root` in `index.html`. That is the source of truth for values.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--space-xxs` | 4 | label to its field |
| `--space-xs` | 8 | between controls in a row, inside controls |
| `--space-sm` | 12 | table cell top and bottom |
| `--space-md` | 16 | between form fields and stat cards, card padding, phone side margin |
| `--space-lg` | 24 | between sections, side margin from 768 |

## Breakpoints

| From | What changes |
| --- | --- |
| 0 | One column. Stats are one list. Each table row is a block with its button on the right. Below 375 the date drops under "Schedule" and the vet under the reason |
| 768 | Real table, four stat cards sized to their content, two-column form |
| 1024 | Schedule beside the form (`--form-width`), equal stat cards |

Header and content share `--container` (1100px) and `--page-margin`.

## Type

| Role | Token | Phone / from 768 | Weight |
| --- | --- | --- | --- |
| Page title | `--text-title` | 20 / 28 | 700 |
| Section title, stat value | `--text-heading` | 16 / 20 | 700 / 600 |
| Everything else | `--text-base` | 14 | 400, patient name 700 |
| Table header, badge | `--text-sm` | 12 | 600 |
| Form field | `--text-field` | 16 / 14 | 400 |

28 is this project's own step: Ant's 30 is close, but its 24 is too near the section title.

## Shape and controls

- Radius: `--radius-md` (6) for controls, `--radius-lg` (10) for cards, `--radius-pill` for badges. 10 is the page's original value.
- Every control is `--control` high: 32, or 44 on phones and touch screens.

## Rules for this project

- Use tokens only. If a value is missing, add it to `:root` and here first.
- One filled button: "Add appointment". All others are outlined.
- Status buttons start on one edge: the badge has a fixed column (`--badge-col`).

## Check after every UI change

1. Render at 320, 360, 375, 768, 1024 and 1280px and look at each screenshot, during working hours or with a fixed clock so "Next up" has a value.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no overlap, no sideways scroll.
3. If the `mensura` skill is installed, run its checker: `node <skill folder>/scripts/check.mjs index.html --widths 320,360,375,768,1023,1024,1280`, and once with `--widths 375 --target 44`.
