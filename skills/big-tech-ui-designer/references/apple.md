# Apple Human Interface Guidelines

Retrieved 2026-12-25. Native unit: the point (pt). Conversion used here: **1 Apple pt = 1 CSS px**, then rem at a 16px root. This conversion is ours, not Apple's. Never write the CSS `pt` unit: 1 CSS pt is 1.333px.

Read first: Apple publishes type sizes, control sizes and a few paddings and margins. It does **not** publish a spacing scale, an "8pt grid", a web column grid, numeric breakpoints or a corner-radius scale. Values marked *suggested* below are ours.
## Best for / not for
- **Best for:** calm, content-first pages; reading views; settings, lists and detail panes; touch-first web apps; companion pages for iOS or Mac apps.
- **Not for:** dense enterprise tables and dashboards (no density tokens), 12-column marketing grids (none published), or a brand that must look the same on every OS (the system font changes per platform).
- HIG is written for native apps. Take its hierarchy, type, targets and adaptivity. Do not redraw iOS chrome in a browser.
## Layout principles
**Alignment**
- Put the most important item near the top and the leading side. Use logical CSS (`margin-inline`, `text-align: start`) so right-to-left languages mirror.
- Share leading edges. People read aligned items as related and indented items as children of the item above, so indent only to show that.
- Keep spacing consistent inside a repeated grid. Uneven gaps make it hard to scan.

**Grouping**
- Group with negative space, a container shape or a separator. Start with space and add a line or box only if the group is still unclear (that order is our advice).
- Do not nest boxes. Use padding and alignment for subgroups. A box nearly as large as its parent no longer separates anything.
- Stack form fields vertically, space them evenly, and use consistent widths. Make it obvious which label belongs to which field.
- In a toolbar, aim for three groups at most: navigation and title leading, common actions centre, primary action trailing.

**Visual hierarchy**
- Build hierarchy with weight, size and colour, using few typefaces. Keep the order intact when text is enlarged.
- Allow one or two prominent buttons per view. Show preference by style, not size. Never make a destructive action primary.
- Keep controls visually distinct from content. Reserve translucent "glass" for floating navigation and controls, use it sparingly, and keep it out of the content layer.
- Hide secondary detail behind disclosure, menus or nested views. Let partly visible items hint at scrolling.

**Whitespace and adaptivity**
- Treat space between controls as seriously as control size.
- Lay out from available space, never from device type or orientation. Test the largest and smallest layouts first.
- Keep functionality the same at every width. Change how much is visible: for example, a tab bar when narrow and a sidebar when wide.
- Limit text line length, and keep content centred at very large widths (Apple says the latter for visionOS).
- Let full-bleed art run under bars, but keep text and controls inside the safe area.
- At large text sizes, stack side-by-side items, reduce columns, let rows grow, and avoid truncation.
## Spacing scale
There is no published scale. These are individual spacing values, each with its real scope.

| Token | px | Use |
|---|---|---|
| `--space-8` | 8 | Default inner margin of a plain iOS view (archived Auto Layout guide) |
| `--space-12` | 12 | Padding around a control that has a bezel (visible background or border) |
| `--space-16` | 16 | Standard margin for most widgets (current); iOS root-view side margin, smaller value (archived); visionOS: space around interactive items (current) |
| `--space-20` | 20 | iOS root-view side margin, larger value (archived) |
| `--space-24` | 24 | Padding around the visible edges of a control with no bezel |
| no token | 4; 11; 14 | visionOS: extra padding around buttons 60 or larger; widgets: tighter margin for content groupings; Live Activities: Lock Screen margin |
| no token | 10 | macOS: image to image-button edge (Apple writes "pixels") |
| no token | 40 / 100 | tvOS grid: horizontal gap / minimum vertical gap |
| no token | 60 / 80 | tvOS safe area: top and bottom / sides |

- 12 and 24 are "about" values for padding around one element, to make its hit region comfortable. They are not general gap tokens.
- The archived guide says side margins are "either 16 or 20" depending on presentation. It does not tie 16 to compact or 20 to regular.
## Grid and breakpoints
iOS and iPadOS use two size classes per axis, compact and regular. Apple gives no numeric threshold for either.

| Name | Min width | Columns | Margin | Gutter |
|---|---|---|---|---|
| Compact width | not published | not published; prefer a single pane | 16 or 20 (archived) | not published |
| Regular width | not published | not published; split views of 2 or 3 panes fit | 16 or 20 (archived) | not published |
| tvOS media grid | fixed TV canvas | 2 to 9 | 80 sides, 60 top and bottom | 40 horizontal, 100 vertical minimum |

- tvOS item widths for 2 to 9 columns: 860, 560, 410, 320, 260, 217, 184, 160. These suit a TV viewed from a distance, not a web page.
- A tvOS split view defaults to one third primary and two thirds secondary; half and half is also allowed. No ratio is given for iPad or Mac.
- Height has size classes too. Check short windows, not only narrow ones.
- Web safe area: set `viewport-fit=cover`, then pad with `max(16px, env(safe-area-inset-left))` and the matching right side. The technique is from WebKit; the 16 is our choice.
## Typography
iOS and iPadOS, Dynamic Type at **Large (default)**. Tracking is Apple's SF Pro value, converted to em.

| Role | Size / line-height / weight | Emphasized weight | SF tracking |
|---|---|---|---|
| Large Title | 34 / 41 / Regular | Bold | +0.012em |
| Title 1 | 28 / 34 / Regular | Bold | +0.014em |
| Title 2 | 22 / 28 / Regular | Bold | -0.012em |
| Title 3 | 20 / 25 / Regular | Semibold | -0.023em |
| Headline | 17 / 22 / Semibold | Semibold | -0.026em |
| Body | 17 / 22 / Regular | Semibold | -0.026em |
| Callout | 16 / 21 / Regular | Semibold | -0.020em |
| Subhead | 15 / 20 / Regular | Semibold | -0.016em |
| Footnote | 13 / 18 / Regular | Semibold | -0.006em |
| Caption 1 | 12 / 16 / Regular | Semibold | 0 |
| Caption 2 | 11 / 13 / Regular | Semibold | +0.006em |

macOS built-in styles, for dense pointer-first tools. macOS has no Dynamic Type.

| Role | Size / line-height / weight |
|---|---|
| Large Title | 26 / 32 / Regular |
| Title 1, 2, 3 | 22 / 26, 17 / 22, 15 / 20, all Regular |
| Headline; Body | 13 / 16 / Bold; 13 / 16 / Regular |
| Callout; Subheadline | 12 / 15; 11 / 14, both Regular |
| Footnote, Caption 1; Caption 2 | 10 / 13 / Regular; 10 / 13 / Medium |

- Default / minimum text size: iOS and iPadOS 17 / 11; macOS 13 / 10; visionOS 17 / 12; watchOS 16 / 12; tvOS 29 / 23.
- Aim to support at least 200% text enlargement (Apple words it as an ideal; 140% on watchOS). For scale, iOS Body goes from 14 (xSmall) to 53 / 62 (AX5), while Large Title only reaches 60 / 70: large styles grow proportionally less.
- Use Regular, Medium, Semibold or Bold. Avoid Ultralight, Thin and Light, above all at small sizes.
- Use looser leading for wide columns and long passages. Never use tight leading for three or more lines.
- Font stack: `font-family: -apple-system, system-ui, sans-serif`. Do not self-host SF: the licence on Apple's font page limits it to mock-ups for Apple platforms and bars website content.
- Native apps apply SF tracking automatically; the table is meant for mock-ups, and using it as CSS `letter-spacing` is our idea. Do not copy these values to another typeface.
## Radius
There is no radius scale. The only UI radius number we found in the HIG is 16, for an accessory view in a visionOS alert. Otherwise Apple gives a rule and shape advice:

- **Concentric corners:** nested corners share a centre. In CSS, inner radius = outer radius minus the gap between them, never below 0. The formula is our reading of Apple's definition.
- Use capsules for a standalone button or a horizontal row. Use rounded rectangles for a vertical stack of text buttons. (visionOS guidance; sensible on the web.)
## Component sizes and targets
| Platform | Default control | Minimum control |
|---|---|---|
| iOS, iPadOS | 44x44 | 28x28 |
| macOS | 28x28 | 20x20 |
| visionOS | 60x60 | 28x28 |
| watchOS | 44x44 | 28x28 |
| tvOS | 66x66 | 56x56 |

- The Buttons page separately asks for a **hit region of at least 44x44** (60x60 in visionOS). On the web, use 44 for anything touchable. A smaller visual is fine if padding brings the hit area to 44.
- visionOS button heights: mini 28, small 32, regular 44, large 52, extra large 64. Keep button centres at least 60 apart there. We found no such list for iOS or macOS.
- Give every custom button a pressed state. Show progress inside the button for slow actions.
- Keep toolbar titles under 15 characters. macOS split-view thin divider: 1. macOS menu bar: 24 high. tvOS tab bar: 68 high, 46 from the top.

Contrast, as Apple lists it: 4.5:1 up to 17 pt; 3:1 at 18 pt; 3:1 for bold. **On the web apply WCAG instead:** 3:1 starts at about 24px regular or 18.5px bold, so 17px Headline and 20 to 22px Regular titles still need 4.5:1. For custom colours, the Dark Mode page aims for 7:1, especially for small text. Never signal state by colour alone.
## Web tokens
```css
:root {
  /* Spacing. Scopes are in the Spacing table; this is not an Apple scale. */
  --space-8: 0.5rem;     /* Apple archived, iOS view margin */
  --space-12: 0.75rem;   /* Apple, padding around bezeled control */
  --space-16: 1rem;      /* Apple, widget margin; archived iOS side margin */
  --space-20: 1.25rem;   /* Apple archived, iOS side margin */
  --space-24: 1.5rem;    /* Apple, padding around borderless control */
  --space-section: 3rem; /* suggested, not Apple */
  /* Radius: all suggested, not Apple */
  --radius-control: 12px;
  --radius-card: 20px;
  --radius-capsule: 999px;
  /* Type: Apple, iOS Large (default) */
  --text-large-title: 2.125rem; --leading-large-title: 2.5625rem;
  --text-title-1: 1.75rem;      --leading-title-1: 2.125rem;
  --text-title-2: 1.375rem;     --leading-title-2: 1.75rem;
  --text-title-3: 1.25rem;      --leading-title-3: 1.5625rem;
  --text-headline: 1.0625rem;   --leading-headline: 1.375rem; /* weight 600 */
  --text-body: 1.0625rem;       --leading-body: 1.375rem;
  --text-callout: 1rem;         --leading-callout: 1.3125rem;
  --text-subhead: 0.9375rem;    --leading-subhead: 1.25rem;
  --text-footnote: 0.8125rem;   --leading-footnote: 1.125rem;
  --text-caption-1: 0.75rem;    --leading-caption-1: 1rem;
  --text-caption-2: 0.6875rem;  --leading-caption-2: 0.8125rem;
  --control-touch: 44px;       /* Apple, iOS default and hit region */
  --control-touch-min: 28px;   /* Apple, iOS minimum visual size */
  --control-pointer: 28px;     /* Apple, macOS default */
  --control-pointer-min: 20px; /* Apple, macOS minimum */
  --container-text: 42rem;     /* suggested, not Apple */
  --container-page: 70rem;     /* suggested, not Apple */
}
/* Breakpoint (suggested, not Apple): compact below 48rem, regular from 48rem.
   @media (min-width: 48rem) { ... }  or the same width in a container query. */
```
## Traps
- Citing an "Apple 8pt grid". The 8 is an archived default view margin, nothing more.
- Reading 28x28 as the iOS touch target. It is the minimum control size; the hit region rule is 44x44.
- Applying Apple's "18 pt gets 3:1" row to 18px web text.
- Using `font-size: 17pt` (about 22.7px), macOS 13px body text on phones, or both type tables on one page.
- Fixing type and row heights in px, which defeats or clips enlarged text.
- Copying visionOS or tvOS numbers into ordinary web layouts.
- Blurring every card. Glass is for the control layer, and needs a legible fallback.
- Branching on "iPhone" or "iPad" instead of available width and height.
- Giving nested cards the same radius as their parent, which breaks concentric corners.
- Using old device-size tables as current guidance: the live Layout page no longer has them.
## Not published
Not found in the pages under Sources, or in a number search of every HIG page in Apple's index:
- A spacing scale or base unit; section, card or list-row spacing for app layouts.
- Numeric size-class thresholds; column counts, margins or gutters for iOS, iPadOS or macOS.
- Maximum text width in pt or characters. UIKit has a readable-width guide that varies with text size, but its page gives no number.
- A corner-radius scale, and iOS or macOS heights for buttons, fields, rows, toolbars and iOS tab bars.
- Any web version of these rules, including a pt to px conversion.

**Suggested defaults (ours, not Apple's), only where a web build needs a value:**

| Need | Suggested | Why |
|---|---|---|
| Compact to regular switch | 48rem (768px) | Move it to where your content breaks |
| Section gap | 48px | Twice the 24 padding above |
| Text / page container | 42rem (672px) / 70rem (1120px) | Limits line length / keeps wide pages centred |
| Control / card radius | 12px / 20px | With an 8px inset the pair is concentric |
| Capsule | 999px | Always exceeds half the control height |
## Sources
HIG pages were read through Apple's JSON at `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`. Base URL for the pages: `https://developer.apple.com/design/human-interface-guidelines/`.

- `layout`: hierarchy, size classes, safe areas, tvOS grid (page updated 2026-09-09)
- `typography`: type tables, minimums, tracking, leading, Dynamic Type
- `accessibility`: control sizes, 12/24 padding, contrast table, 200% enlargement
- `buttons`: 44x44 hit region, prominence, visionOS sizes and shapes, macOS image padding
- `pointing-devices`: confirms 12/24 padding; `dark-mode`: 4.5:1 floor and 7:1 target
- `split-views`, `sidebars`, `tab-bars`, `toolbars`: panes, adaptive navigation, groups, divider, title length
- `materials`, `boxes`, `text-fields`, `scroll-views`: glass, nesting, forms, scroll hints; `alerts`: 16 radius; `the-menu-bar`: 24 height
- `widgets`: 16 and 11 margins; `live-activities`: 14 margin; `eyes`, `spatial-layout`: 16 space around items in visionOS
- https://developer.apple.com/documentation/uikit/uiview/readablecontentguide : readable width, no number
- https://developer.apple.com/documentation/swiftui/concentricrectangle : concentric definition
- https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/AutolayoutPG/WorkingwithConstraintsinInterfaceBuidler.html : 8, 16 and 20 margins (**archived**; Apple's URL spelling)
- https://developer.apple.com/fonts/ : SF description and licence
- https://webkit.org/blog/3709/using-the-system-font-in-web-content/ : `-apple-system` (iOS 9 era); https://www.w3.org/TR/css-fonts-4/ : `system-ui`
- https://webkit.org/blog/7929/designing-websites-for-iphone-x/ : `viewport-fit`, `env()` (iOS 11 era)
- https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html : large-text sizes, 1pt = 1.333px
