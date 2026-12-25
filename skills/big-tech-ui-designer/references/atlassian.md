# Atlassian Design System

Retrieved 2026-12-25. Native unit: web rem with px equivalents, both published by Atlassian at 1rem = 16px, so the token conversion is theirs, not ours. Radius is published in px; its rem values come from `@atlaskit/tokens`. Anything we calculated is marked "derived".

## Best for / not for
**Best for:** dense, task-focused product UI: dashboards, directories, search results, settings, forms, issue lists, boards, admin and documentation.

**Not for:** expressive marketing pages. The type scale stops at 32px, body defaults to 14px, and Atlassian uses a separate brand font (Charlie Sans) for marketing. Check rights first: the site licence covers ADS only for software that works with Atlassian products, although the npm packages cited here declare Apache-2.0. Outside that, use the system fallback stack, not Atlassian Sans or Mono (our advice).

## Layout principles
### Alignment
- Align top-level containers (cards, tables, forms, text blocks, images) to the columns. Never let them spill into gutters or margins.
- Do not align buttons, icons or card contents to columns. Place them with space tokens.
- Apply the grid to the main content area only: not side nav, panels, modals, menus or tooltips.
- Choose the breakpoint from the viewport width, even when side nav or a panel narrows the content.
- Left-align buttons on full-page forms and content-heavy pages, primary first. Right-align them in dialogs and short focused tasks, primary last.
- Keep forms to one column, with labels above fields and left-aligned.
### Grouping
- Put related items closer together than unrelated ones. Make the gap between groups visibly larger than the gap inside a group.
- Give sibling items identical spacing. A changed gap should mean a changed relationship.
- Let the parent own the gaps (flex or grid `gap`), as Atlassian's Stack and Inline primitives do. Avoiding child margins is our reading.
### Visual hierarchy
- Rank elements with size, weight, colour and surrounding space. Do not give everything equal emphasis.
- Use one primary button per page or area.
- Use one `h1`, never skip heading levels, and make adjacent levels clearly different in size.
- Keep headings at least as large as body text and at most about twice its size.
- Inside components, use heavier body text, not heading styles. Use medium weight (500) beside icons.
### Whitespace
- Match the range to the scale of the thing: 0-8px inside compact UI, 12-24px inside larger components, 32-80px between page regions.
- Repeat one gap for a steady rhythm in lists and tables. Vary it only to create a point of attention.
- Correct optically when something looks off, moving by a token step rather than an arbitrary value.
- Aim for 60-80 characters per line of body text, shorter on small screens.

## Spacing scale
Base unit 8px = `space.100`. The suffix is a percentage of the base.

| Token | px | Use |
|---|---|---|
| space.0 | 0 | Reset |
| space.025 | 2 | Compact button block padding |
| space.050 | 4 | Tight gaps; label to icon |
| space.075 | 6 | Button block padding; field inline padding |
| space.100 | 8 | Button groups, table cells, title to description |
| space.150 | 12 | Button inline padding; grid gutter below 1024px |
| space.200 | 16 | Card padding and content gaps; grid gutter from 1024px |
| space.250 | 20 | Roomier component padding |
| space.300 | 24 | Upper end for component padding and gaps |
| space.400 | 32 | Page regions; grid margin from 1024px |
| space.500 | 40 | Page regions |
| space.600 | 48 | Page regions |
| space.800 | 64 | Large page separation |
| space.1000 | 80 | Largest step |

- The 0-8, 12-24 and 32-80 ranges are Atlassian's. Some row-level uses are our reading of those ranges; button, field and grid uses come from package CSS or the grid page.
- Negative tokens run from `space.negative.025` (-2px) to `space.negative.400` (-32px). Prefer the Bleed primitive.
- The package also ships `space.gap.*` and `space.inset.*`, marked experimental and absent from the docs token list. Button and text field use them only behind a feature flag. Do not build on them.

## Grid and breakpoints
| Name | Min width | Columns | Margin | Gutter |
|---|---|---|---|---|
| xxs (mobile) | 0 (docs range starts at 320px) | 2 | 16px | 12px |
| xs (tablet) | 480px / 30rem | 6 | 16px | 12px |
| s (tablet) | 768px / 48rem | 6 | 16px | 12px |
| m (desktop) | 1024px / 64rem | 12 | 32px | 16px |
| l (desktop) | 1440px / 90rem | 12 | 32px | 16px |
| xl (desktop) | 1768px / 110.5rem | 12 | 32px | 16px |

These are defaults; Atlassian says individual apps may differ. Code names `s`, `m`, `l` as `sm`, `md`, `lg`.

| Container | Max width, margins included | Use |
|---|---|---|
| Fixed-wide (default) | 1296px | Dashboards, directories, search results |
| Fixed-narrow | 864px | Articles, blogs, documentation |
| Fluid | none | Boards and canvases that grow sideways; use sparingly |

- Centre fixed containers. Use `box-sizing: border-box` with the margin as inline padding, so the maximum includes it.
- Typical spans on 12 columns: 12, 6 or 4; for a centred block: 8, 10 or 12.
- App shell: top nav 56px high; side nav 320px wide by default (240px minimum), becoming an overlay below 1024px. Main, panel and chat panel have a 320px minimum.
- Content must reflow at 320px, which equals a 1280px viewport at 400% zoom. Data tables and maps are exceptions.
- **Package differs:** `@atlaskit/grid` 1.3.6 is deprecated. It uses 12 columns at every size, gutters 16/16/16/24/32/32, margins 16/16/24/32/32/40 (xxs to xl) and max widths 1128/744. The breakpoint config in `@atlaskit/primitives` 23.2.3 carries the same old gutters and margins. Use the table above. The replacement Grid primitive is plain CSS Grid: you set the columns.

## Typography
| Role | Size/line-height/weight | Use |
|---|---|---|
| heading.xxlarge | 32/36/bold | Brand and marketing content |
| heading.xlarge | 28/32/bold | Brand content, page titles |
| heading.large | 24/28/bold | App page titles |
| heading.medium | 20/24/bold | Modals, large components |
| heading.small | 16/20/bold | Small components |
| heading.xsmall | 14/20/bold | Small components |
| heading.xxsmall | 12/16/bold | Fine print; sparingly |
| body.large | 16/24/400 | Long-form reading; 16px between paragraphs |
| body (default) | 14/20/400 | Components, short text; 12px between paragraphs |
| body.small | 12/16/400 | Secondary text; sparingly; 8px between paragraphs |
| metric.large | 28/32/bold | Number in a large donut |
| metric.medium | 24/28/bold | Number in a medium donut |
| metric.small | 16/20/bold | Single-value tile, small donut |
| code | 12/20/400 | Code blocks |

- Weights in `@atlaskit/tokens` 20.17.0: regular 400, medium 500, semibold 600, bold **653** (an in-between weight, so it needs a variable font). With a static fallback font use 700 (our suggestion). Avoid semibold: fallback fonts render it as bold.
- The package defines `font.code` as `0.875em/1`, relative to its parent (12.25px inside 14px text). The docs table gives 12/20 for blocks.
- Sans fallback: `ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Ubuntu, "Helvetica Neue", sans-serif`. Mono fallback: `ui-monospace, Menlo, "Segoe UI Mono", "Ubuntu Mono", monospace`. Use tabular figures in tables and lists. Use all caps only for acronyms.

## Radius
| Token | px | Use |
|---|---|---|
| radius.xsmall | 2 | Badges, checkboxes, keyboard shortcuts |
| radius.small | 4 | Tags, lozenges, tooltips, compact buttons |
| radius.medium | 6 | Buttons, inputs, selects, nav items |
| radius.large | 8 | Cards, dropdown menus, floating UI |
| radius.xlarge | 12 | Modals, tables, board columns, large containers |
| radius.xxlarge | 16 | Video players |
| radius.full | 999 (package: 9999) | Avatars, people, reactions, pills |
| radius.tile | 25% | Tile components only; left out of the CSS block because it is a percentage |

- Focus ring: 2px wide, offset 2px, with a radius 2px larger than the component's (button 6, ring 8). `radius.focus.*` tokens are for design files and are not in the package. In CSS, `outline: 2px solid; outline-offset: 2px` does the job. Borders: 1px default, 2px selected, 2px focused.

## Component sizes and targets
| Control | Height | Details | Evidence |
|---|---|---|---|
| Button, default | 32px | padding 6/12, radius 6, 14/20 medium | package CSS and live docs example |
| Button, compact | 24px | padding 2/12, radius 4; for tables | package CSS and live docs example |
| Icon button | 32 x 32px | compact 24 x 24px | package CSS |
| Text field, default | 40px | radius 6, 1px border, 14/20 text | live docs example |
| Text field, compact | 32px | same shell, less padding | derived from package CSS |

- On coarse pointers up to 30rem wide, text fields switch to 16/24 text to stop iOS zooming on focus. Keep this in custom inputs. Heights stay 40 and 32 (derived). System icons: 16px default, 12px sparingly (chevrons, validation).
- Form docs suggest field widths of 75, 150, 250, 350 or 500px to match the expected content. The text field package uses 80/160/240/320/480.
- Minimum target: Atlassian publishes no number. See "Not published".

## Web tokens
```css
/* Breakpoints (min-width): xs 30rem, s 48rem, m 64rem, l 90rem, xl 110.5rem.
   Columns: 2 base, 6 from 30rem, 12 from 64rem.
   From 64rem set --container-margin: 2rem and --container-gutter: 1rem. */
:root {
  --space-0: 0rem; --space-025: 0.125rem; --space-050: 0.25rem; --space-075: 0.375rem;
  --space-100: 0.5rem; --space-150: 0.75rem; --space-200: 1rem; --space-250: 1.25rem;
  --space-300: 1.5rem; --space-400: 2rem; --space-500: 2.5rem; --space-600: 3rem;
  --space-800: 4rem; --space-1000: 5rem;
  --radius-xsmall: 2px; --radius-small: 4px; --radius-medium: 6px; --radius-large: 8px;
  --radius-xlarge: 12px; --radius-xxlarge: 16px; --radius-full: 999px;
  --text-heading-xxlarge: 2rem; --leading-heading-xxlarge: 2.25rem;
  --text-heading-xlarge: 1.75rem; --leading-heading-xlarge: 2rem;
  --text-heading-large: 1.5rem; --leading-heading-large: 1.75rem;
  --text-heading-medium: 1.25rem; --leading-heading-medium: 1.5rem;
  --text-heading-small: 1rem; --leading-heading-small: 1.25rem;
  --text-heading-xsmall: 0.875rem; --leading-heading-xsmall: 1.25rem;
  --text-heading-xxsmall: 0.75rem; --leading-heading-xxsmall: 1rem;
  --text-body-large: 1rem; --leading-body-large: 1.5rem;
  --text-body: 0.875rem; --leading-body: 1.25rem;
  --text-body-small: 0.75rem; --leading-body-small: 1rem;
  --text-metric-large: 1.75rem; --leading-metric-large: 2rem;
  --text-metric-medium: 1.5rem; --leading-metric-medium: 1.75rem;
  --text-metric-small: 1rem; --leading-metric-small: 1.25rem;
  --text-code: 0.75rem; --leading-code: 1.25rem;
  --control-button: 32px; --control-button-compact: 24px;
  --control-field: 40px; --control-field-compact: 32px;
  --container-wide: 1296px; --container-narrow: 864px;
  --container-margin: 1rem; --container-gutter: 0.75rem;
}
```

Use control values as `min-height`, so labels can wrap and text can scale.

## Traps
- **Copying the old grid.** The 1128/744 widths and 24-32px gutters belong to the deprecated package, not the current guidance.
- **Adding margins outside the maximum.** 1296 and 864 already include them; the content is 1232 and 800 wide at desktop (derived).
- **Assuming 12 columns everywhere.** Mobile has 2 and tablet has 6. Remap spans; do not shrink them.
- **Using 14px for articles.** 14/20 is for components. Long-form text needs 16/24 in the narrow container.
- **Mixing default fields and buttons in one row.** They are 40 and 32 high. Compact buttons are for tables and tight spaces. Pair a compact field with a default button (our inference), or align them deliberately.
- **Misreading suffixes.** `space.200` is 16px, not 200px or step 2. There is no `space.700` or `space.900`.
- **One radius for everything.** Radius follows the element's role. Do not put 12px on a button or `full` on ordinary buttons.
- **Hiding instructions.** Do not put essential help in placeholders, or tooltips on disabled buttons. Keep submit enabled and explain errors.
- **Copying legacy code.** The root `@atlaskit/primitives` entry and its `media` object are deprecated. Use `/compiled` and `@atlaskit/css`.

## Not published
- **Minimum target size.** Atlassian's docs ask for large targets without a number. Suggested default (not Atlassian): at least 24 x 24px, the WCAG 2.2 AA minimum, and 44 x 44px for main touch actions, the WCAG enhanced size.
- **Control heights in prose.** The usage pages give none; ours come from package CSS and rendered examples.
- **Section spacing by page type.** Only the 32-80px range is given. Suggested default: 32px between regions, 48px between major sections, 64-80px on sparse pages.
- **Row gap for the page grid.** Suggested default: match the column gutter.
- **Fluid type, per-breakpoint heading sizes, display type above 32px.** Suggested default: keep sizes fixed and step a page title from 28 to 24px on mobile if it wraps badly.

## Sources
- https://atlassian.design/foundations/spacing : space tokens, ranges, layout guidance
- https://atlassian.design/foundations/grid : columns, gutters, margins, breakpoints, containers
- https://atlassian.design/foundations/typography : type tokens, paragraph spacing, code ; https://atlassian.design/foundations/typography/applying-typography : hierarchy, weights, line length ; https://atlassian.design/foundations/typography/product-typefaces-and-scale : typefaces, tabular figures
- https://atlassian.design/foundations/radius and https://atlassian.design/foundations/border : radius, focus ring, border widths ; https://atlassian.design/foundations/spacing/primitives : Box, Inline, Stack
- https://atlassian.design/foundations/accessibility and https://atlassian.design/foundations/iconography : large targets; icon sizes ; https://atlassian.design/license : permitted use
- https://atlassian.design/components/tokens/all-tokens : current token list
- https://atlassian.design/components/button/usage and https://atlassian.design/components/button/examples : placement; rendered 32/24px heights
- https://atlassian.design/components/textfield/examples and https://atlassian.design/components/form/usage : rendered 40px height; form layout, field widths
- https://atlassian.design/components/navigation-system/layout/usage and https://atlassian.design/components/navigation-system/layout/examples : shell widths, reflow
- https://atlassian.design/components/primitives/responsive/breakpoints/examples : rem breakpoints, `media` deprecation
- https://atlassian.design/components/grid/examples and https://atlassian.design/components/primitives/grid/examples : deprecated grid and its replacement ; https://atlassian.design/llms.txt : compiled primitives recommended over the legacy entry
- https://registry.npmjs.org/@atlaskit/tokens/-/tokens-20.17.0.tgz : rem values, weights, font stacks, experimental tokens
- https://registry.npmjs.org/@atlaskit/primitives/-/primitives-23.2.3.tgz and https://registry.npmjs.org/@atlaskit/grid/-/grid-1.3.6.tgz : breakpoints, old grid values
- https://registry.npmjs.org/@atlaskit/button/-/button-25.8.7.tgz and https://registry.npmjs.org/@atlaskit/textfield/-/textfield-11.0.1.tgz : control CSS
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html : 24px and 44px target sizes
