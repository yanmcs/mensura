# Design rules

**System:** [Material Design 3](https://m3.material.io), chosen because this is a consumer landing page read mostly on phones. We use its spacing, type steps, breakpoints and control sizes, not its look.
**Gaps filled from:** our own decisions where Material publishes nothing: section spacing, page width, hero size.
**Brand:** warm bakery colours (cream, tan, crust brown). Georgia for headings, Verdana for text, buttons and prices. Plain, friendly wording.
**Tokens live in:** the `:root` block at the top of `index.html`. That block is the source of truth for values. This file explains how to use them.

## Spacing

| Token | px | Use for |
| --- | --- | --- |
| `--space-50` | 4 | plan name to price |
| `--space-100` | 8 | step title to text, nav link padding, stacked hero actions |
| `--space-200` | 16 | between items inside a card or the hero text, narrow button padding |
| `--space-300` | 24 | card padding, gap between cards and columns, button padding |
| `--space-400` | 32 | section heading to its content, footer padding |
| `--space-600` | 48 | gap between hero text and picture |
| `--space-page-margin` | 16, then 24 from 600 | left and right page margin |
| `--space-section` | 48, then 72 from 840 | above and below every page section |

## Grid and breakpoints

| From | Side margin | Gutter | What changes |
| --- | --- | --- | --- |
| 0 | 16px | 24px | everything stacks, hero actions are full width |
| 600 | 24px | 24px | steps and plans become rows: title left, text or button right |
| 840 | 24px | 24px | hero has two columns (3:2), steps and plans have three |

- Header, sections and footer all put their content in `.wrap`, so they share the same edges. Widest content: 1200px. Longest text line: 60ch.

## Type

| Role | Token | Size / line height | Weight |
| --- | --- | --- | --- |
| Main heading | `--text-hero` | 36 to 56, fluid / 1.1 | bold |
| Section heading | `--text-headline-lg` | 32, then 36 from 840 / 1.2 | bold |
| Price | `--text-headline-md` | 28 / 1.3 | bold, Verdana |
| Logo | `--text-headline-sm` | 24 / 1.2 | bold |
| Step and plan title | `--text-title-lg` | 22 / 1.2 | bold |
| Text, buttons | `--text-body-lg` | 16 / 24 | normal, bold in buttons |
| Header links, footer | `--text-body-md` | 14 / 21 | normal |

## Colour

- `--color-text` for headings, `--color-muted` for paragraphs. Both pass 4.5:1 on every light background here.
- `--color-accent` for button fills and borders. For link text use `--color-accent-dark`: the lighter accent fails contrast on the hero tan.
- `--color-crust` and `--color-line` are decorative only, never text.

## Shape and controls

- Radius: `--radius-full` for buttons, `--radius-lg` for cards, `--radius-xl` for the hero picture.
- Button height: 56px everywhere. Smallest click target: 48px.

## Rules for this project

- Use tokens only. If a value is missing, add it to the token block and to this file first.
- One filled button per section. In Plans it belongs to the most popular plan; the others are outlined.
- Only plans are cards. Steps are plain text under a rule.
- Section headings are left-aligned with the logo.

## Check after every UI change

1. Render the page at 320, 375, 600, 768, 840, 1024 and 1280px and look at each screenshot.
2. Check: clear first focus, visible grouping, shared edges, equal control heights, no sideways scroll, readable at 375px.
3. If the `big-tech-ui-designer` skill is installed, run its checker: `node <skill folder>/scripts/check.mjs index.html --widths 320,375,600,768,840,1024,1280 --target 48`.
4. Fix problems in the token or shared component, then look again.

## Accepted exceptions

- The header nav has an 8px negative right margin, so the link text rather than its padding meets the page edge.
