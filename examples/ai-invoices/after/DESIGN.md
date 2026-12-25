# Design rules

**System:** spacing, type steps and breakpoints from [IBM Carbon](https://www.carbondesignsystem.com), chosen because this is a dense data dashboard.
**Style:** colours, system font, 10px card corners and status pills are this page's own. Keep them.
**Tokens live in:** the `:root` block of `index.html`. That block is the source of truth for values.

## Spacing

- Label to figure: `--space-02` (4px). Table cells, and KPI cards on phones: `--space-03` (8px).
- Between cards, and heading to content: `--space-05` (16px).
- KPI group to panels: `--space-05` (16px) on phones, where KPI cards sit 8px apart; `--space-06` (24px) from 672px up.
- Card padding: `--card-pad`, 16px on phones, 24px from 672px up.
- Page side margin: `--side`, 16px on phones, 32px from 672px up.
- Header and content both use `.wrap` (1200px maximum, margins included), so their edges line up.

## Layout

| From | KPI cards | Panels |
| --- | --- | --- |
| 0 | Lead card, then rows with label left and value right | One column; invoice date moves under the client |
| 672px | 2 x 2 | One column |
| 1056px | 4 in a row | Two equal columns, sharing the KPI column lines |

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Lead figure | `--text-lead` | 32/40 | 600 |
| Page title, other figures | `--text-title` | 20/28 | 700, 600 |
| Card heading | `--text-body` | 14/20 | 700 |
| Body, tables, KPI labels | `--text-body` | 14/20 | 400 |
| Notes, table headers, pills, chart labels | `--text-label` | 12/16 | 400, 500 |

## Rules for this project

- Use tokens only. Add a missing value to `:root` and to this file first.
- One lead figure: Overdue. Other figures stay at `--text-title`.
- Numbers in tables are right-aligned with tabular figures.
- Draw charts at the container's real width. Never scale the SVG, because its text shrinks with it.

## Check after every UI change

Render at 320, 375, 671, 672, 768, 1055, 1056, 1280 and 1920px and look at each screenshot. If the `mensura` skill is installed, run `node <skill folder>/scripts/check.mjs index.html --widths 320,375,671,672,768,1055,1056,1280,1920`.
