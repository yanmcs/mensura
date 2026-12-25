# IBM Carbon Design System
Retrieved 2026-12-25 (v11 line). Web-native: Carbon publishes both rem and px at a 16px root, so conversions are Carbon's, not ours. Items marked "(ours)" are our derivation or suggestion.

## Best for / not for
- Best for: dense product UI, admin consoles, dashboards, data tables, long forms, documentation with a side nav.
- Also works for editorial and marketing pages, if you switch to the expressive type set and the centered grid.
- Not for: soft or playful brands (flat, square-cornered, IBM Plex), or one density everywhere. Choose productive or expressive per page or region first.

## Layout principles
**Alignment**
- Give every page visible key lines, vertical and horizontal, that several objects share.
- Place type exactly on the inner padding edge of its box. Never let type hang into a gutter; only containers may hang.
- Repeat heading position and column starts across screens. Default to a four-column rhythm; halve again for denser content.

**Grouping**
- Show relation by distance: closer means related. Use equal gaps for items of equal weight.
- Separate groups with space before you add lines or boxes.
- Make the gap between groups larger than the gap inside a group (forms: 24 inside, 32 between; or 32 inside, 40 between).
- Use a gutterless grid for closely related content, and a condensed one when the pieces form one picture, such as a dashboard.

**Visual hierarchy**
- Give more important elements more surrounding space, and reduce that space as headings descend in level.
- Do not show all content at one scale. Vary size, column span and negative space.
- Use one high-emphasis button per layout. Support it with secondary, tertiary or ghost buttons.
- On full pages, put the primary button at the left of its group. In dialogs and wizards, put it at the right.
- A large light heading can outrank a small semibold one. Use semibold for section heads, never for long text.

**Whitespace**
- Let some regions be dense, but never the whole page.
- Take margin and padding from the spacing tokens. Let the parent own the gaps (Stack, `gap`), not child margins.
- Tokens do not change by viewport. At a breakpoint, step to another token instead.

**Page model above 1584px**
- Editorial: keep the max width, center the grid.
- Product and docs: keep the max width, align the grid left, expect a left nav.
- High density: use full width and add columns in twos.

## Spacing scale
13 tokens, **2px to 160px** (64 is only step 10 of 13). Docs and `@carbon/layout` agree.
Carbon assigns no use per token. The "use" column lists places where the component or form docs use that value.

| Token | px | Use seen in the docs |
|---|---|---|
| `$spacing-01` | 2 | Top and bottom padding of a single-line tooltip |
| `$spacing-02` | 4 | Field to helper text; popover to its trigger |
| `$spacing-03` | 8 | Label to field; ghost button label to icon; between tags |
| `$spacing-04` | 12 | Icon inset in a clickable tile; large tag side padding |
| `$spacing-05` | 16 | Default box padding; field side padding; between fixed buttons |
| `$spacing-06` | 24 | Between inputs in dialogs and panels; below a table header |
| `$spacing-07` | 32 | Between inputs on a full-page form; button label to icon |
| `$spacing-08` | 40 | Between form sections when inputs are 32 apart |
| `$spacing-09` | 48 | Last input to the button group; below modal content |
| `$spacing-10` | 64 | Right padding of a fixed-width button |
| `$spacing-11` / `-12` / `-13` | 80 / 96 / 160 | No specific use published |

Separate list, do not confuse: the 2x Grid **sizing scale** for fixed boxes, icons and vertical section margins is 8, 16, 24, 32, 48, 64, 80, in multiples of the 8px mini unit.

## Grid and breakpoints
Mobile first (min-width). Grid max width is 1584px (99rem), including margins.

| Name | Min width | Columns | Margin | Gutter (wide) | Text inset from grid edge (ours) |
|---|---|---|---|---|---|
| sm | 320px / 20rem | 4 | 0 | 32px | 16px |
| md | 672px / 42rem | 8 | 16px | 32px | 32px |
| lg | 1056px / 66rem | 16 | 16px | 32px | 32px |
| xlg | 1312px / 82rem | 16 | 16px | 32px | 32px |
| max | 1584px / 99rem | 16 | 24px | 32px | 40px |

- The gutter is not a CSS `gap`. The package puts 16px on each side of every column. If you build with `gap: 32px`, set side padding to the "text inset" value (margin + 16px).
- Gutter is a mode, not a breakpoint value. **Wide 32px** (default): text-heavy pages and all labeled fields. **Narrow 16px**: containers hang 16px so inner text aligns with outer text. **Condensed 1px**: dashboards and tile walls; add 1px borders.
- Mix modes when needed, but keep labeled inputs and dropdowns in wide mode.
- An open left nav keeps the column count and shrinks the columns. A slide-in side panel reduces the column count.
- Preferred box ratios: 1:1, 2:1, 2:3, 3:2, 4:3, 16:9.

## Typography
IBM Plex Sans, Serif, Mono. Weights 300, 400, 600. Sans stack: `'IBM Plex Sans', system-ui, -apple-system, BlinkMacSystemFont, '.SFNSText-Regular', sans-serif`.
- **Productive** (base 14px, `-01` suffix, fixed headings): tasks, forms, tables, anything inside a container.
- **Expressive** (base 16px, `-02` suffix, fluid headings): reading, marketing, page banners outside containers.
- You may blend the sets across a page. Keep one set inside a single component, task or region.

| Role (token) | Size/line-height/weight | Set |
|---|---|---|
| Label, helper, legal, code (`*-01`) | 12/16/400 | Productive |
| Label, helper, legal (`*-02`); large code (`code-02`) | 14/18/400; 14/20/400 | Expressive |
| UI text, up to 4 lines (`body-compact-01`) | 14/18/400 | Productive |
| Long text (`body-01`) | 14/20/400 | Productive |
| UI text, up to 4 lines (`body-compact-02`) | 16/22/400 | Expressive |
| Long text (`body-02`) | 16/24/400 | Expressive |
| Small heading (`heading-compact-01` / `heading-01`) | 14/18/600 or 14/20/600 | Productive |
| Small heading (`heading-compact-02` / `heading-02`) | 16/22/600 or 16/24/600 | Expressive |
| `heading-03` | 20/28/400 | Productive |
| `heading-04` | 28/36/400 | Productive |
| `heading-05` | 32/40/400 | Productive |
| `heading-06` | 42/50/300 | Productive |
| `heading-07` | 54/64/300 | Productive |

Letter spacing: 0.32px at 12px and for code; 0.16px for other 14px styles; 0 from 16px up, except the two largest displays from lg.
Pair headings by line height: `heading-01` with `body-01`, `heading-compact-01` with `body-compact-01`, and the same for `-02`.

Fluid styles, px at each breakpoint (from `@carbon/type`; line-height ratio at sm to max):

| Token | sm | md | lg | xlg | max | Line-height | Weight |
|---|---|---|---|---|---|---|---|
| `fluid-heading-03` | 20 | – | – | 20 | 24 | 1.4 to 1.334 | 400 |
| `fluid-heading-04` | 28 | – | – | 32 | 32 | 1.28572 to 1.25 | 400 |
| `fluid-heading-05` | 32 | 36 | 42 | 48 | 60 | 1.25 to 1.17 | 400 at sm, 300 from md |
| `fluid-heading-06` | 32 | 36 | 42 | 48 | 60 | 1.25 to 1.17 | 600 |
| `fluid-paragraph-01` | 24 | – | 28 | – | 32 | 1.334 to 1.25 | 300 |
| `fluid-display-01` / `-02` | 42 | 42 | 54 | 60 | 76 | 1.19 to 1.13 | 300 / 600 |
| `fluid-display-03` | 42 | 54 | 60 | 76 | 84 | 1.19 to 1.11 | 300 |
| `fluid-display-04` | 42 | 68 | 92 | 122 | 156 | 1.19 to 1.05 | 300 |

"–" means no step is defined; Carbon interpolates linearly to the next defined step.

## Radius
Three different things; do not mix them.
1. **Current default look:** square. Buttons, fields, tiles and modals are 0. Exceptions: popover, tooltip and checkbox 2px, content switcher 4px, toggle track 12px, tag 16px (pill). Inline code snippet: 2px in the docs, 4px in `@carbon/styles`; block snippets are square.
2. **Package tokens** (`@carbon/layout`, no foundation docs page): `$border-radius-00` 0, `-02` 2px, `-04` 4px, `-08` 8px, `-16` 16px, `-24` 24px, `-max` 999999px.
3. **v12 preview**, behind `enable-v12-release` (off by default): pill buttons, 4px fields and tags, 8px cards, menus and modals. Use it only if asked for the v12 look.

## Component sizes and targets

| Size | Height | Button | Text input, dropdown | Table row |
|---|---|---|---|---|
| xs | 24px | yes | yes | yes |
| sm | 32px | yes | yes | yes |
| md | 40px | yes | **default** | default in docs |
| lg | 48px | **default** (package) | yes | default in React code |
| xl | 64px | full-bleed (modals, side panels) | fluid field only | yes, for 2-line rows |
| 2xl | 80px | full-bleed (large tearsheets) | no | no |

- Pick one size for all controls in a form or toolbar. Match table header, toolbar and pagination height to the row height; an xl table uses the lg toolbar and pagination. The toolbar spec lists only xs, sm and lg heights, none for md.
- Tags: 18, 24 (default) or 32px high. Header bar and its icon buttons: 48px. Modal close button: 48 x 48px.
- Tile: min 64px high, 128px wide, 16px padding. Popover: max 352px wide, 16px padding. Button: max 320px wide in code.
- Icons: 16px with 14px text, 20px with 16px text. Checkbox: 16px on its own; checkbox and radio in tables: 20px.
- **Minimum target:** interactive icons need 44px or more; pad smaller icons. Carbon still ships 24, 32 and 40px controls, so for touch layouts use lg, 48px, which clears that minimum (ours).

## Web tokens
```css
/* Breakpoints (min-width): sm 20rem, md 42rem, lg 66rem, xlg 82rem, max 99rem.
   Columns: 4, 8, 16, 16, 16. Weights: 300, 400, 600.
   Fluid type below holds sm values (leading = size x ratio, rounded to 1px). Override size and leading per breakpoint from the fluid table. */
:root {
  --space-01: 0.125rem; --space-02: 0.25rem; --space-03: 0.5rem; --space-04: 0.75rem; --space-05: 1rem; --space-06: 1.5rem; --space-07: 2rem;
  --space-08: 2.5rem; --space-09: 3rem; --space-10: 4rem; --space-11: 5rem; --space-12: 6rem; --space-13: 10rem;
  --space-gutter-wide: 2rem; --space-gutter-narrow: 1rem; --space-gutter-condensed: 1px;
  --radius-none: 0px; --radius-popover: 2px; --radius-switcher: 4px; --radius-tag: 1rem;
  --text-label: 0.75rem; --leading-label: 1rem;  --text-body-compact: 0.875rem; --leading-body-compact: 1.125rem;
  --text-body: 0.875rem; --leading-body: 1.25rem;  --text-body-compact-expressive: 1rem; --leading-body-compact-expressive: 1.375rem;
  --text-body-expressive: 1rem; --leading-body-expressive: 1.5rem;  --text-heading-01: 0.875rem; --leading-heading-01: 1.25rem;
  --text-heading-02: 1rem; --leading-heading-02: 1.5rem;  --text-heading-03: 1.25rem; --leading-heading-03: 1.75rem;
  --text-heading-04: 1.75rem; --leading-heading-04: 2.25rem;  --text-heading-05: 2rem; --leading-heading-05: 2.5rem;
  --text-heading-06: 2.625rem; --leading-heading-06: 3.125rem;  --text-heading-07: 3.375rem; --leading-heading-07: 4rem;
  --text-fluid-heading-05: 2rem; --leading-fluid-heading-05: 2.5rem;  --text-fluid-display-01: 2.625rem; --leading-fluid-display-01: 3.125rem;
  --control-xs: 1.5rem; --control-sm: 2rem; --control-md: 2.5rem; --control-lg: 3rem; --control-xl: 4rem; --control-2xl: 5rem;
  --control-target-min: 2.75rem;
  --container-max: 99rem; --container-popover: 22rem;
  /* Side padding when you use gap (ours): sm, md to xlg, max */
  --container-inset-sm: 1rem; --container-inset-md: 2rem; --container-inset-max: 2.5rem;
}
```

## Traps
- Reading "margin 0" at sm as text touching the screen edge. Text still sits 16px in, from the half gutter.
- Copying a `fluid-*` size from the docs page as its base. The page shows one breakpoint at a time (1056px when loaded).
- Replacing fluid steps with one min-to-max `clamp()`. Carbon interpolates between each pair of steps, so mid widths will be wrong.
- Calling `type-style('fluid-heading-05')` without `true` as the second argument. The type stays fixed.
- Using fluid or display styles inside a card, tile or modal. They belong outside containers only.
- Placing a default button (48px) beside a default input (40px). Set the size on both.
- Setting long paragraphs in a compact style. Past four lines, use `body-01` or `body-02`.
- Rounding every corner because radius tokens exist. The v11 default is square.
- Treating the package's `$container-01` to `-05` (24 to 64px) as page widths. They are not.
- Trusting token names in the live data table toolbar spec. It swaps `$spacing-02` and `$spacing-03`; use the px values.
- Using a 12-column grid by habit. Carbon uses 16; a 12-column option exists for old three-column layouts (`$flex-grid-columns: 12`).

## Not published
- Radius guidance as a foundation page. Suggested default: the current per-component values above.
- A use for each spacing token. Suggested page-section gap (ours): 64px, or 80px on editorial pages, both from the 2x Grid sizing scale, which the docs prescribe for space between sections.
- Maximum line length. Suggested default (ours): `max-width: 65ch` for body text. Carbon only says modal text takes 80% of the modal width.
- A minimum target size for non-icon controls. Suggested default (ours): treat 44px as the floor for every touch target, which the lg size (48px) meets.
- Values for `$fluid-spacing-01` to `-04` (package: 0, 2vw, 5vw, 10vw) and scale sizes above 92px (package: up to 156px).

## Sources
Live docs, base `https://www.carbondesignsystem.com/building-blocks` (used where sources differ):
- `/foundations/spacing/overview`, `/foundations/spacing/code`: scale, grouping, whitespace, `$fluid-spacing` names.
- `/foundations/2x-grid/overview`, `/foundations/2x-grid/guidelines`: breakpoints, margins, gutter modes, ratios, page models.
- `/foundations/typography/overview`, `/style-strategies`, `/type-sets`, `/code` (same folder): Plex, weights, both sets, sizes, fluid usage.
- `/foundations/icons/guidelines`: 44px target, icon pairing.
- `/core/components/<name>/guidelines` and `/specifications` for button, text-input, dropdown (guidelines only), data-table, tag, tile, modal, popover, ui-shell-header; `/specifications` for content-switcher, code-snippet, tooltip, checkbox: heights, padding, documented radii.
- `/core/patterns/forms`: form spacing.
Packages (source files read):
- https://unpkg.com/@carbon/layout@11.65.0/ (`scss/generated/`): spacing, size, container, fluid-spacing, border-radius.
- https://unpkg.com/@carbon/grid@11.68.0/ (`scss/_config.scss`, `_css-grid.scss`): breakpoints, half-gutter columns, max width.
- https://unpkg.com/@carbon/type@11.73.0/ (`scss/_styles.scss`, `_scale.scss`, `_font-family.scss`): fluid steps, ratios, font stacks.
- https://unpkg.com/@carbon/styles@1.122.0/ (`scss/components/`, `scss/_feature-flags.scss`): default sizes, radii, v12 flag state.
- https://unpkg.com/@carbon/react@1.123.0/es/components/DataTable/Table.js: React table default `lg`.
Repo: https://github.com/carbon-design-system/carbon-website at `5e9cd1d` (archived 2026-09-30). Spacing, grid and button sizes match the live site. It lists three text input sizes; the live site adds xs (24px).
