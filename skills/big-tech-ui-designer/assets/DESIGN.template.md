# Design rules

<!-- Replace everything in <angle brackets> and delete what does not apply. Keep this file short enough to read before every UI change. -->

**System:** <name and link>, chosen because <one sentence about this product and its users>.
**Gaps filled from:** <second system, and only for what, or "none">.
**Brand:** <colours, typeface and tone that belong to this project, not to the system>.
**Tokens live in:** `<path>`. That file is the source of truth for values. This file explains how to use them.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `<--space-…>` | <8> | <between an icon and its label> |

- Inside a group: `<token>`. Between groups: `<token>`. Between page sections: `<token>`.
- Card padding: `<token>` on phones, `<token>` from `<breakpoint>` up.

## Grid and breakpoints

| From | Columns | Side margin | Gutter | What changes |
| --- | --- | --- | --- | --- |
| 0 | <4> | <16px> | <16px> | <everything stacks, navigation moves into a menu> |

- Widest content: `<px>`. Longest line of body text: about 75 characters.

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| <Page title> | `<--text-…>` | <32/40> | <600> |

## Shape and controls

- Radius: `<token>` for controls, `<token>` for cards, `<token>` for dialogs.
- Control height: `<px>` by default, `<px>` compact. Controls in the same row share one height.
- Smallest click target: `<px>`, and `<px>` on touch screens.

## Rules for this project

- Use tokens only. If a value is missing, add it to the token file and to this file first.
- One primary action per view.
- <decisions specific to this product, such as "numbers in tables are right-aligned">

## Check after every UI change

1. Render the page at <375, 768, 1280 and this project's breakpoints>px and look at each screenshot.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no sideways scroll, readable at 375px.
3. If the `big-tech-ui-designer` skill is installed, run its checker: `node <skill folder>/scripts/check.mjs <url> <flags this project needs>`.
4. Fix problems in the token or shared component, then look again.

## Accepted exceptions

- <what, where and why, or "none">
