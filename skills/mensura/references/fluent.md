# Microsoft Fluent 2

Retrieved 2026-12-25. Native web unit is the CSS px (iOS uses pt, Android dp/sp), so web needs no unit conversion. The rem values below are our conversion at 16px = 1rem.

Evidence labels: **docs** = fluent2.microsoft.design. **package** = published `@fluentui/tokens` 1.0.0-alpha.25 or the Fluent UI React v9 source. **computed** = added up from package paddings, line heights and borders. **ours** = a suggestion, not Fluent.

## Best for / not for
- Best for (our judgment): dense work apps, admin panels, dashboards, settings, forms, data tools, and anything that sits next to Microsoft 365.
- Not for (our judgment): marketing or editorial pages without changes. Body is 14px, nothing sits between 40px and 68px, and the docs give no section spacing above 56px.
- Not for (our judgment): touch-first pages with default sizes. The default control is 32px high, below the 44px web touch target in the docs.
- For native mobile apps, use the iOS and Android ramps on the docs site, not these web values.

## Layout principles
### Alignment
- Left-align text in left-to-right languages; mirror for right-to-left. In left-to-right languages, never right-align long text.
- Center only short text, or one thing that must hold all attention.
- In rows that mix icons and text, center the icons as objects and keep the text on one left edge. Adjust the spacer if the icon width would break that edge.
- Measure space from the bounding box, not from the visible ink of an icon.
- Left-align buttons on a single-page form. Right-align them in dialogs and step-by-step panels. In both, the primary button is the leftmost of the group (rightmost in right-to-left languages).
### Grouping
- Group with distance first. Add a line or a box only when distance is not enough.
- Give equal items equal gaps. Use small steps inside a component, larger steps between groups and regions.
- Put labels above fields. Use side labels only when space is tight and the fields share a type and width. Match input width to the expected answer.
### Visual hierarchy
- Give the most important content the largest region of the grid and the most space around it.
- Use one primary button per layout. With more than two buttons of equal priority, make them all neutral.
- Build levels with the type ramp, weight, color and spacing (docs); reach for them in that order (our advice). Keep heading levels in logical order. Write in sentence case. Do not use all caps for emphasis.
### Whitespace and adaptation
- Isolate what must be noticed; tightly packed items read as one group and get skipped.
- Consistent rhythm beats one repeated number. Change a spacer when the same value looks uneven.
- Per breakpoint, choose on purpose: reposition, resize, reflow, show/hide, or re-architect (for example list to list + detail).
- Reflow with no horizontal scroll at 400% zoom, which means designing down to 320px. Allow 200% text zoom with no clipping.

## Spacing scale
Base unit 4px. 2, 6 and 10 exist to correct icon padding. Token and px come from docs. The "use" column is ours unless a source is named.

| Token (docs / package suffix) | px | use |
|---|---|---|
| sizeNone / None | 0 | joined parts, such as a split button |
| size20 / XXS | 2 | icon-to-text correction |
| size40 / XS | 4 | small button icon gap (package) |
| size60 / SNudge | 6 | medium button icon gap; menu item padding (package) |
| size80 / S | 8 | icon-to-label gap (docs image; React medium button uses 6); dialog inner gap, small card padding (package) |
| size100 / MNudge | 10 | medium input side padding with an icon (package) |
| size120 / M | 12 | medium button side padding; medium card padding and gap (package) |
| size160 / L | 16 | large button side padding; large card padding (package) |
| size200 / XL | 20 | between related fields |
| size240 / XXL | 24 | dialog padding (package); page title to body (docs image) |
| size320 / XXXL | 32 | body to tab row (docs image) |
| size480 / - | 48 | tab row to content (docs image) |
| size280, 360, 400, 520 / - | 28, 36, 40, 52 | between groups and sections |
| size560 / - | 56 | largest published step |

Package names are `spacingHorizontal*` and `spacingVertical*`, with identical values. The package stops at 32; the docs go to 56. The docs ramp skips 44.

## Grid and breakpoints
The docs publish the ranges but no columns, margins or gutters. See Not published for a default.

| name | min width | columns | margin | gutter |
|---|---|---|---|---|
| small | 320 | not published | not published | not published |
| medium | 480 | not published | not published | not published |
| large | 640 | not published | not published | not published |
| x-large | 1024 | not published | not published | not published |
| xx-large | 1366 | not published | not published | not published |
| xxx-large | 1920 | not published | not published | not published |

- The docs call 12 columns typical for web apps but do not tie it to a breakpoint.
- Gutters must be a multiple of the 4px base unit. Gutters and margins may change per breakpoint; margins may be fixed or a percentage.
- Pick the grid by content: column (apps), manuscript (one column for long reading), modular (a matrix of rows and columns; suits cards and tiles, our reading), baseline (text rhythm).

Container widths (**package**): dialog max 600, and full width at 480 and below. Drawer 320 (small, default) / 592 (medium) / 940 (large) / 100vw (full).

## Typography
Docs web ramp. Regular 400, semibold 600, bold 700 (numbers from package).

| role | size/line-height/weight |
|---|---|
| Caption 2 | 10/14/400 (Strong 600) |
| Caption 1 | 12/16/400 (Strong 600, Stronger 700) |
| Body 1 (default) | 14/20/400 (Strong 600, Stronger 700) |
| Body 2 (package only) | 16/22/400 |
| Subtitle 2 | 16/22/600 (Stronger 700) |
| Subtitle 1 | 20/26/600 (package: 20/28) |
| Title 3 | 24/32/600 |
| Title 2 | 28/36/600 |
| Title 1 | 32/40/600 |
| Large Title | 40/52/600 |
| Display | 68/92/600 |

- Font stack (package): `'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif`. Other platforms get their system font on purpose.
- Contrast: 4.5:1 for normal text. 3:1 for large text (above 18.5px bold or 24px regular), icons and interactive parts.

## Radius
| Docs token | px | docs usage | package name for that value |
|---|---|---|---|
| None | 0 | navigation bars, tab bars | None |
| Small | 2 | small badges | Small |
| Medium | 4 | buttons, dropdowns (default) | Medium |
| Large | 8 | large buttons | **XLarge** |
| X-Large | 12 | popovers, sheets (docs print "Button sheets") | **2XLarge** |
| Circle | 50% | personas | Circular (10000px) |

- Docs and package disagree on names: package `borderRadiusLarge` is **6px**. The package also has 16, 24, 32 and 40 (3XLarge to 6XLarge), which the docs page does not list.
- Docs rule: shapes under 32px drop to 2px. The React button does not follow this; it is 4px at all three sizes. React cards are 2 / 4 / 6 and dialogs 8.
- Keep corners square where a component touches the screen edge, and on inner edges of joined controls.
- Stroke widths on web: 1, 2, 3, 4.

## Component sizes and targets
The docs pages opened here do not list control heights. These come from the React v9 source.

| Control | small | medium (default) | large |
|---|---|---|---|
| Button height (computed) | 24 | 32 | 40 |
| Button min width / side padding | 64 / 8 | 96 / 12 | 96 / 16 |
| Button text | 12/16/400 | 14/20/600 | 16/22/600 |
| Icon-only button width | 24 | 32 | 40 |
| Button icon | 20 | 20 | 24 |
| Input, select height | 24 | 32 | 40 |
| Input text | 12/16 | 14/20 | 16/22 |
| Textarea min height (inner field; wrapper padding and border add 4, so 44 / 56 / 68 outside, computed) | 40 | 52 | 64 |
| Card padding and gap | 8 | 12 | 16 |

- Menu item: min height 32, max width 290. Dropdown min width: 250. Horizontal tab height (computed): small 32, medium 44.
- Checkbox mark: 16, or 20 large. Radio mark: 16. Both have 8px padding, so the medium hit area is 32 (computed). Switch track: 40 x 20, or 32 x 16 small.
### Minimum target
- Docs: 44 x 44 on web and iOS, 48 x 48 on Android. The docs state this for mobile devices.
- Package button guidance: never below 24 x 24 (the WCAG minimum target size).
- Our reading: 32px controls are fine for mouse and keyboard. On touch, extend every hit area to 44, because even the large control is only 40.

## Web tokens
```css
:root {
  /* spacing: docs ramp, numbered by px */
  --space-0: 0px;    --space-2: 2px;   --space-4: 4px;   --space-6: 6px;   --space-8: 8px;
  --space-10: 10px; --space-12: 12px; --space-16: 16px; --space-20: 20px;
  --space-24: 24px; --space-28: 28px; --space-32: 32px; --space-36: 36px;
  --space-40: 40px; --space-48: 48px; --space-52: 52px; --space-56: 56px;
  /* radius: docs names (package "Large" is 6px) */
  --radius-none: 0px;    --radius-small: 2px;   --radius-medium: 4px;
  --radius-large: 8px;  --radius-xlarge: 12px; --radius-circle: 10000px; /* package value, also pills; docs say 50% */
  /* type: px / 16 */
  --text-caption-2: 0.625rem;  --leading-caption-2: 0.875rem;
  --text-caption-1: 0.75rem;   --leading-caption-1: 1rem;
  --text-body-1: 0.875rem;     --leading-body-1: 1.25rem;
  --text-body-2: 1rem;         --leading-body-2: 1.375rem; /* package only */
  --text-subtitle-2: 1rem;     --leading-subtitle-2: 1.375rem;
  --text-subtitle-1: 1.25rem;  --leading-subtitle-1: 1.625rem;
  --text-title-3: 1.5rem;      --leading-title-3: 2rem;
  --text-title-2: 1.75rem;     --leading-title-2: 2.25rem;
  --text-title-1: 2rem;        --leading-title-1: 2.5rem;
  --text-large-title: 2.5rem;  --leading-large-title: 3.25rem;
  --text-display: 4.25rem;     --leading-display: 5.75rem;
  /* controls: use as min-height so zoomed text is not clipped */
  --control-small: 24px; --control-medium: 32px; --control-large: 40px; --control-touch: 44px;
  /* containers */
  --container-dialog: 600px;        --container-drawer-small: 320px;
  --container-drawer-medium: 592px; --container-drawer-large: 940px;
  --container-reading: 640px; --container-page: 1366px; /* both ours */
  /* breakpoints, min-width: 480 medium, 640 large, 1024 x-large,
     1366 xx-large, 1920 xxx-large. Small is the base, from 320. */
}
```

## Traps
- **Radius names.** Docs "Large" is 8 and package `borderRadiusLarge` is 6. Match the px value, not the word.
- **Breakpoint names.** Fluent "large" starts at 640, a small tablet, not a desktop. "Medium" is still phone-sized.
- **Breakpoint cutoffs.** The docs table also prints limits such as "< 479" and "> 1024", which skip edge pixels. Use the ranges as inclusive min-widths.
- **Copying another platform's ramp.** Body 1 is 14 on web, 17 on iOS and 16 on Android. The same name does not mean the same size.
- **Setting long articles in Body 1.** 14px suits app UI. For long reading use Body 2 (16/22) and a narrow column.
- **Shipping 32px controls to phones.** Enlarge the hit area to 44, and check that neighboring hit areas do not overlap.
- **Using 2, 6 and 10 as layout gaps.** They are optical corrections. Use multiples of 4 for layout.
- **Boxing everything in cards.** Use space first; keep a card for one concept or object.
- **Using Caption 2 (10px) for content people must read.** Keep it for minor metadata (our advice).

## Not published
- Columns, margins and gutters per breakpoint. Default (ours), as columns/margin/gutter: from 320 4/16/16, from 640 8/24/16, from 1024 12/32/24, from 1920 12/48/24.
- Page max width and reading width: the docs only ask for an optimal line length. Default (ours): 1366px and 640px.
- Spacing above 56px. Default for marketing sections (ours): 64, 80 or 96px, still multiples of 4.
- Fluid or responsive type sizes. Default (ours): below 640, step Display down to Large Title, and Large Title down to Title 1.
- Spacing by role (field gap, section gap). Default (ours): 20 between fields, 32 between groups, 48 between sections.
- Control heights as design tokens. They exist only as component code.
- A web rule for switching control size by pointer type. Default (ours): apply the 44px target under `@media (pointer: coarse)`.

## Sources
- https://fluent2.microsoft.design/layout - spacing ramp, grid anatomy and types, alignment, breakpoints, responsive techniques, touch targets; its images give 12 side padding and 8 icon gap in a button, and 24 / 32 / 48 page spacing
- https://fluent2.microsoft.design/typography - type ramps, casing, alignment, text contrast
- https://fluent2.microsoft.design/shapes - radius tokens and rules, stroke widths
- https://fluent2.microsoft.design/accessibility - 320px reflow, zoom, contrast, heading order
- https://fluent2.microsoft.design/components/web/react/core/button/usage - one primary button, placement
- https://fluent2.microsoft.design/components/web/react/core/input/usage - input width
- https://fluent2.microsoft.design/components/web/react/core/field/usage - label position
- https://fluent2.microsoft.design/components/web/react/core/card/usage - what a card is for
- https://fluent2.microsoft.design/components/web/react/core/drawer/usage - drawer size names and default
- https://unpkg.com/@fluentui/tokens/lib/global/ (`fonts.js`, `spacings.js`, `borderRadius.js`) - token values
- https://github.com/microsoft/fluentui/tree/master/packages/tokens/src/global (`typographyStyles.ts`, `strokeWidths.ts`) - Body 2, role mapping, strokes
- https://github.com/microsoft/fluentui/tree/master/packages/react-components (`master` on the retrieval date, not a pinned release) - `use*Styles.styles.ts` for button, input, select, textarea, combobox (dropdown), menu, tabs, checkbox, radio, switch, card, dialog and drawer: sizes, padding, radius, widths. `react-dialog/library/src/contexts/constants.ts`: dialog padding, gap and 480 query
- https://github.com/microsoft/fluentui/blob/master/packages/react-components/react-button/stories/src/Button/ButtonBestPractices.md - 24px minimum, button alignment
