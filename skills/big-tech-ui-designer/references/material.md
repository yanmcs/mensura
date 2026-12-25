# Google Material Design 3

Retrieved 2026-12-25. Native units: dp (layout) and sp (type). The docs publish sp / 16 = rem. Our conversion is 1dp = 1 CSS px; the docs define dp only by screen density (dp = px x 160 / density) and give no dp-to-CSS-px rule, but they use "48x48 CSS pixels" and 48dp interchangeably, and Google's web package ships the same numbers as px.

## Best for / not for
- **Best for:** task-based products (mail, chat, files, settings, media, admin tools); apps that share a design with Android; UIs that must work from phone to ultra-wide with touch, mouse and keyboard.
- **Not for:** marketing or editorial pages (Material specifies no hero, section rhythm or page max width), or anyone who needs a maintained web kit. Material Web is in maintenance mode and M3 Expressive is not implemented on web. Take the values, not the library.

## Layout principles
### Structure
- Build in this order: column grid, then bars and rails at the window edges, then panes. Put all content in a pane.
- Use 1 to 3 panes, at least one flexible. Start from a canonical layout: **feed** (browsing cards in a grid), **list-detail** (parent and child, such as inbox and message), **supporting pane** (secondary content that only makes sense beside the main content; main takes about two-thirds).
- Compact list-detail shows the list or the detail, with a back button in the detail. Two-pane list-detail shows a selected row and no back button. With nothing selected, show a placeholder.
- Going from small to large, ask what to reveal, divide, resize, reposition or swap. Do not just enlarge everything.
- Swap only equivalents: navigation bar to rail, full-screen dialog to basic dialog, bottom sheet to menu. Never a button for a menu or chip.
### Alignment
- Pick a few shared vertical lines (margin, title, first content edge) and reuse them on every screen.
- Align leading icons, avatars and thumbnails to one line, at one size. Use start and end, not left and right, for RTL.
- In a split layout, keep the gap between panes at the window's visual center. A rail takes its width from the first pane only.
### Grouping
- Group by proximity first, not a card around everything. Add an outline, divider or card only when spacing is not enough or the item is interactive.
- Keep related items at one gap and separate groups with a clearly larger one. Put buttons beside the content they affect.
- Put padding and gap on the parent, not margins on children.
### Visual hierarchy
- Aim for one filled button per page. Emphasis falls from filled to tonal, outlined, then text. Use the elevated style sparingly.
- Give the most important content the most space and the brightest surface. Lead a feed with one larger item.
### Whitespace
- Large windows can take looser spacing. Data-heavy views may be denser through layout, not by shrinking targets.
- Keep text at 40 to 60 characters per line by changing margins and type style. Lists on large screens may reach 120.
- If one pane fills a desktop window, cap its width and center it.

## Spacing scale
Base 8: the token number is a percentage of 8dp. "Use" lists values found in the official token tables and layout guidance; Google does not assign a use per token. Need another step? Extend by the multiplier (space225 = 18).

| Token | px | Use |
|---|---|---|
| space0 | 0 | gap between navigation bar items |
| space25 | 2 | gap in segmented lists and menus; field to supporting text |
| space50 | 4 | app bar edge padding; XS button icon gap |
| space75 | 6 | chip vertical padding |
| space100 | 8 | button icon gap; gap between dialog buttons; max gap between cards |
| space125 | 10 | list item top and bottom padding |
| space150 | 12 | gap inside list and menu items |
| space175 | 14 | small wide icon button side padding |
| space200 | 16 | compact window margin; card, list, field and small button side padding |
| space250 | 20 | min gap between stacked text fields (guideline, not token-mapped) |
| space300 | 24 | margin and pane spacer from medium up; dialog padding; medium button |
| space400 | 32 | large icon button side padding |
| space450 | 36 | no mapping found |
| space500 | 40 | min space below a rail header |
| space600 | 48 | large button side padding |
| space700 | 56 | no mapping found |
| space800 | 64 | XL button side padding |
| space900 | 72 | XL wide icon button side padding |

## Grid and breakpoints
| Name | Min width | Columns* | Margin | Gutter (pane spacer) |
|---|---|---|---|---|
| Compact | 0 | 4 | 16 | none, one pane |
| Medium | 600 | 8 | 24 | 24 |
| Expanded | 840 | 8 | 24 | 24 |
| Large | 1200 | 12 | 24 | 24 |
| Extra-large | 1600 | 12 | 24 | 24 |

*From the diagram on the Grids page, which groups medium with expanded and large with extra-large. Image alt text there confirms 4 on compact and 8 on a foldable; 12 is only drawn. No token states them. Column gutters are not published.

| Name | Panes (default first) | Pane widths | Navigation |
|---|---|---|---|
| Compact | 1 | full | bottom bar, or modal expanded rail |
| Medium | 1, or 2 if low density | 50 / 50 | rail with 1 pane, bottom bar with 2 |
| Expanded | 2, or 1 | fixed 360 + flexible, or 50 / 50 | rail, collapsed or expanded |
| Large | 2, or 1 | fixed 412 + flexible, or 50 / 50 | rail, collapsed or expanded |
| Extra-large | 2, or 1 or 3 | fixed 412 + flexible, or 50 / 50; third pane is a side sheet, max 400 | expanded rail |

- Google's pages disagree on extra-large: the breakpoints overview marks 3 panes as recommended, the panes page says 2. Default to 2.
- Supporting pane: below the main pane on compact and medium, beside it at 360 on expanded. Android's docs instead say 50/50 on medium and 70/30 on expanded.
- Android also defines height classes: compact under 480, medium 480 to 899, expanded 900 and up.

## Typography
Default font: Roboto. Sizes are fixed, not fluid. Pick a few roles; the docs say no product uses all of them.

| Role | Size / line-height / weight (px) | Role | Size / line-height / weight (px) |
|---|---|---|---|
| Display large | 57 / 64 / 400 | Title small | 14 / 20 / 500 |
| Display medium | 45 / 52 / 400 | Body large | 16 / 24 / 400 |
| Display small | 36 / 44 / 400 | Body medium | 14 / 20 / 400 |
| Headline large | 32 / 40 / 400 | Body small | 12 / 16 / 400 |
| Headline medium | 28 / 36 / 400 | Label large | 14 / 20 / 500 |
| Headline small | 24 / 32 / 400 | Label medium | 12 / 16 / 500 |
| Title large | 22 / 28 / 400 | Label small | 11 / 16 / 500 |
| Title medium | 16 / 24 / 500 | | |

- Display: short text or numerals, best on large screens. Headline: short, high-emphasis text. Title: section headings. Body: reading. Label: text in controls (extra small and small buttons use label large; bigger buttons step up, see the button table).
- Emphasized styles keep size and line height and raise weight: 500 for display, headline, title large and body; 700 for title medium, title small and labels (600 in the variable-font set). Use for selection, unread and primary actions.
- Custom type: line height near 1.2x on title and larger, near 1.5x on body and label.
- Tabular numerals in tables and changing values. Underline links in text. Contrast 4.5:1 for small text, 3:1 for large.

## Radius
| Token | px | Typical use |
|---|---|---|
| none | 0 | app bars, navigation bars, full-screen dialogs |
| extra-small | 4 | baseline text fields and menus |
| small | 8 | baseline chips |
| medium | 12 | cards; square XS and small buttons |
| large | 16 | FAB, expressive menus, modal side sheets |
| large-increased | 20 | medium FAB |
| extra-large | 28 | dialogs, large FAB |
| extra-large-increased, extra-extra-large | 32, 48 | no mapping found in the component tables read |
| full | fully round (9999 in Material Web) | default buttons, icon buttons, search bar |

Nested corners: inner radius = outer radius minus padding (48 with 14 padding gives 34). Avoid large or full corners on dense cards.

## Component sizes and targets
| Button size | Height | Side padding | Icon | Icon gap | Square radius | Label size / line |
|---|---|---|---|---|---|---|
| Extra small | 32 | 12 | 20 | 4 | 12 | 14 / 20 |
| Small (default) | 40 | 16 | 20 | 8 | 12 | 14 / 20 |
| Medium | 56 | 24 | 24 | 8 | 16 | 16 / 24 |
| Large | 96 | 48 | 32 | 12 | 28 | 24 / 32 |
| Extra large | 136 | 64 | 40 | 16 | 28 | 32 / 40 |

| Item | Value (px) |
|---|---|
| Minimum target | 48 x 48 touch; 44 x 44 for pointer; about 8 between targets ([source](https://m3.material.io/foundations/designing/structure)) |
| Icon buttons | same heights as buttons; icon 20 / 24 / 24 / 32 / 40 |
| Search bar; text field | 56; field is a min height, side padding 16 (docs give 12 for baseline fields), icon 24 |
| Chip | height 32, icon 18, gap between chips 8; radius 8 baseline, 12 expressive |
| FAB | 56, medium 80, large 96 (small 40 is no longer recommended) |
| List item | 56 / 72 / 88 for one, two, three lines |
| Tabs; app bar | tabs 48, or 64 with icon and label (tokens; the spec table says 47 and 63, listing a 1px divider separately); app bar 64, medium 112, large 120 (flexible) |
| Navigation bar | 64 (baseline 80 is no longer recommended); 3 to 5 items |
| Navigation rail | collapsed 96, narrow 80; expanded 220 to 360 |
| Dialog | width 280 to 560, padding 24; full-screen variant on compact only |
| Focus ring | 3 thick, 2 outside the edge; 3 inside the edge on tabs, lists, menus, navigation bar and expressive text fields |

Where the docs and Google's packages differ, the table uses the docs:
- Small button padding is 16 in the docs (24 "no longer recommended"); Material Web's filled button still ships 24, with an 18 icon.
- Extra-small icon gap is 4 in the docs table, 8 in MDC-Android and in Material Web's newer generated tokens.
- Text field radius: the docs contradict themselves for the expressive field (spec table 16, token 12). Baseline and Material Web use 4.

## Web tokens
```css
:root {
  /* breakpoints (min-width): 600 medium, 840 expanded, 1200 large, 1600 extra-large */
  --space-0: 0px; --space-25: 2px; --space-50: 4px; --space-75: 6px; --space-100: 8px; --space-125: 10px;
  --space-150: 12px; --space-175: 14px; --space-200: 16px; --space-250: 20px; --space-300: 24px; --space-400: 32px;
  --space-450: 36px; --space-500: 40px; --space-600: 48px; --space-700: 56px; --space-800: 64px; --space-900: 72px;
  --space-page-margin: 16px; /* set to 24px from 600 up */
  --space-pane-gap: 24px;
  --radius-none: 0px; --radius-xs: 4px; --radius-sm: 8px; --radius-md: 12px; --radius-lg: 16px; --radius-lg-inc: 20px;
  --radius-xl: 28px; --radius-xl-inc: 32px; --radius-2xl: 48px; --radius-full: 9999px;
  --text-display-lg: 3.5625rem; --leading-display-lg: 4rem;   --text-display-md: 2.8125rem; --leading-display-md: 3.25rem;
  --text-display-sm: 2.25rem;   --leading-display-sm: 2.75rem; --text-headline-lg: 2rem;    --leading-headline-lg: 2.5rem;
  --text-headline-md: 1.75rem;  --leading-headline-md: 2.25rem; --text-headline-sm: 1.5rem; --leading-headline-sm: 2rem;
  --text-title-lg: 1.375rem;    --leading-title-lg: 1.75rem;  --text-title-md: 1rem;        --leading-title-md: 1.5rem;
  --text-title-sm: 0.875rem;    --leading-title-sm: 1.25rem;  --text-body-lg: 1rem;         --leading-body-lg: 1.5rem;
  --text-body-md: 0.875rem;     --leading-body-md: 1.25rem;   --text-body-sm: 0.75rem;      --leading-body-sm: 1rem;
  --text-label-lg: 0.875rem;    --leading-label-lg: 1.25rem;  --text-label-md: 0.75rem;     --leading-label-md: 1rem;
  --text-label-sm: 0.6875rem;   --leading-label-sm: 1rem;
  --control-xs: 32px; --control-sm: 40px; --control-md: 56px; --control-lg: 96px; --control-xl: 136px;
  --control-field: 56px; --control-chip: 32px; --control-target-min: 48px;
  --container-pane-fixed: 360px; /* set to 412px from 1200 up */
  --container-side-sheet-max: 400px; --container-dialog-min: 280px; --container-dialog-max: 560px;
}
```

## Traps
- **Reading `space100` as 100px.** It is 8px.
- **A 40px button with a 40px hit area.** Extra-small and small controls still need a 48px target; extend it with padding or a pseudo-element.
- **Large and extra-large buttons as everyday sizes.** They are 96 and 136 tall and belong to M3 Expressive, as do extra small and medium. The default is 40.
- **A phone layout stretched to desktop.** Full-width buttons and fields belong on mobile. Add a pane or cap the width.
- **Two dense panes at 600 to 839.** Use one, unless the content is as light as a settings list.
- **Bottom bar and rail together,** or a bottom bar from 840 up.
- **Tying density to breakpoints.** Let people opt in, and keep the density control itself at 48.
- **Old names and numbers.** "Window size classes" became "breakpoints" in May 2026. Material Web's shipped component tokens still use the 80px navigation bar and 24px button padding; its `tokens/versions/latest` folder already has 64 and 16, but the filled button does not use it.
- **One line height for every script.** The table suits Latin, Greek, Cyrillic and Hebrew. Chinese, Japanese, Arabic, Hindi and Vietnamese need about 7% more; Burmese and Telugu about 30%.

## Not published
Suggested defaults are ours, not Google's.
- **Column gutter.** Suggested: 16px compact, 24px from 600 up, to match the margins.
- **Page or content max width.** The docs say only "cap and center". Suggested: `60ch` for text; about 1200px for a single-pane app view.
- **Vertical section spacing for long pages.** Suggested: 48 to 72px between sections, from the top of the scale.
- **Fluid type between breakpoints.** None defined. Suggested: change roles at a breakpoint, such as headline large to display small.
- **Feed card minimum width.** Android sample code uses 180dp, as an example only.
- **Spacing tokens on web.** The docs mark them as Jetpack Compose only; the CSS names above are ours.

## Sources
Component numbers come from the token tables behind the specs pages (site data version 2026-12-17).
- https://m3.material.io/foundations/layout/canonical-examples/overview (and /feed, /list-detail, /supporting-pane): canonical layouts
- https://m3.material.io/foundations/layout/breakpoints (and /compact, /medium, /expanded, /large-extra-large): widths, margins, panes, navigation
- https://m3.material.io/foundations/layout/grids-spacing (and /grids, /spacing, /density): columns, alignment lines, grouping
- https://m3.material.io/foundations/layout/scaffold/panes and https://m3.material.io/foundations/layout/layout-overview: pane types and rename
- https://m3.material.io/foundations/desktop/layout (and /components) and https://m3.material.io/foundations/designing/structure: width capping, no stretching; touch and pointer targets (structure page)
- https://m3.material.io/styles/spacing/tokens, https://m3.material.io/styles/shape/corner-radius-scale, https://m3.material.io/styles/typography/type-scale-tokens: scales
- https://m3.material.io/components/buttons/specs; same path for icon-buttons, text-fields, cards, chips, lists, menus, tabs, search, dialogs, side-sheets, app-bars, navigation-bar, navigation-rail, floating-action-button: sizes
- https://m3.material.io/develop/web: maintenance status; https://github.com/material-components/material-web/tree/main/tokens: type, shape, size cross-check
- https://github.com/material-components/material-components-android/tree/master/docs (theming/Shape.md, theming/Typography.md, components/CommonButton.md) and /lib/java/com/google/android/material/button/res/values/tokens.xml: cross-check
- https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes (widths, height classes) and /canonical-layouts (pane ratios, 180dp sample)
