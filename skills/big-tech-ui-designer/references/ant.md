# Ant Design
Retrieved 2026-12-25 (docs site, cross-checked with npm `antd` 6.7.5). Native unit is already CSS px, so no conversion is needed. Token names are Ant's; the `--*` names under Web tokens are ours.

## Best for / not for
- **Best for (this section is our judgment):** enterprise and back-office web apps: tables, forms, detail pages, dashboards. Mouse and keyboard first, dense, 14px text.
- **Use with care:** landing pages. Ant only covers them in passing (taller nav, one call-to-action button per screen).
- **Not for:** touch-first mobile UI (default controls are 32px high), long-form reading, or brand-led editorial pages.

## Layout principles
**Alignment**
- Start a title and its body text on the same left edge. Offset them only when you mean to stress the difference.
- Right-align numbers in a column and give them all the same count of decimals. Set `font-variant-numeric: tabular-nums`.
- In forms with side labels, right-align labels so the colons form one vertical line. Top labels are fine for long or English labels. Pick one style for the whole product.
- Define every block by its start column and end column, not by an arbitrary width.

**Grouping (proximity)**
- Put related things closer together than unrelated things. Use three vertical steps: 8 small, 16 middle, 24 large. Our mapping: 8 inside a group, 16 between related groups, 24 between sections.
- Need another level? Go up by 8 (`y = 8 + 8n`, n >= 0) or add an element such as a divider. Do not invent an in-between gap.
- Vary horizontal gaps inside a component too: an icon sits closer to its own label than to the next option.
- Separate content by how related it is, from close to distant: inset divider, full-width divider, card, tab.

**Visual hierarchy (contrast)**
- Make contrast obvious or drop it. A slight difference looks like a mistake.
- Allow at most one primary button per button group. With no clear main action, use default buttons only.
- You can also raise one item by quieting its neighbours.
- Stay neutral when the user must decide carefully: give Accept and Reject equal weight.
- Order buttons by importance along the reading direction. Put "back" on the left. Leave space between grouped buttons, or they read as a toggle.
- Keep a product to 3 to 5 font sizes (display pages are exempt) and as few weights and colours as possible.

**Whitespace and adaptation**
- Side nav layout: fix the nav width and let the work area stretch.
- Top nav layout: let the side margins shrink to a set minimum first, then let the content shrink.
- When the window resizes, columns change width and the gutter stays fixed.
- Design at 1440 wide, then check 1920, 1366 and 1280.
- Prefer even numbers for every dimension.

## Spacing scale
| Token (`size*`, `padding*`, `margin*`) | px | Use |
|---|---|---|
| XXS | 4 | icon to text, tight insets |
| XS | 8 | small vertical gap; `Space`/`Flex` small; form label to field when stacked |
| SM | 12 | control inline padding (including the 1px border); small card body |
| (base); also `sizeMS` | 16 | medium vertical gap; `Space`/`Flex` medium; default table cell; smallest recommended gutter |
| MD | 20 | in-between step |
| LG | 24 | large vertical gap; card body; space below a form item |
| XL | 32 | block separation |
| XXL | 48 | largest token (`size` and `margin` only; there is no `paddingXXL`) |

- `MS` exists only as `sizeMS`; there is no `paddingMS` or `marginMS`.
- Uses for 4, 20, 32 and 48 are our reading. The docs only describe those tokens by relative size.
- Seeds: `sizeUnit` 4, `sizeStep` 4. Derived as `unit * (step + k)`.
- Larger layout dimensions (panels, columns, regions) come from two spec arrays:
  - A: 4, 16, 24, 40, 64, 104, 168, 272, 440, 720, 1152, 1920
  - B: 8, 12, 20, 32, 48, 80, 128, 208, 336, 552, 896, 1440
- Compact algorithm (computed from the package): XXS 4, XS 4, SM 8, base 8, MS 12, MD 16, LG 16, XL 32, XXL 48.

## Grid and breakpoints
| Name | Min width | Columns | Margin | Gutter (docs' responsive example) |
|---|---|---|---|---|
| xs | 0 (base style, `<576`) | 24 | not published | 8 |
| sm | 576 | 24 | not published | 16 |
| md | 768 | 24 | not published | 24 |
| lg | 992 | 24 | not published | 32 |
| xl | 1200 | 24 | not published | 32 (carried up) |
| xxl | 1600 | 24 | not published | 32 (carried up) |
| xxxl | 1920 (since 6.3.0) | 24 | not published | 32 (carried up) |

- **Gutter rule:** use `16 + 8n` px (16, 24, 32...). `Row` defaults to 0, so set it yourself. Vertical gutter is a separate value: `gutter={[h, v]}`.
- **Spans:** 24 = full, 12 = half, 8 = third, 6 = quarter. Spans past 24 wrap to a new line. Put at most four boxes in one row.
- **How it is built:** each Col is `span / 24 * 100%` wide with half the gutter as inline padding. Row has a negative inline margin of half the gutter, so content meets the container edge.
- **Mobile-first:** a value set at `md` applies upward until a larger breakpoint overrides it.

Layout widths:

| Region | px | Source |
|---|---|---|
| Design board | 1440 | layout spec |
| Content at 1440, top nav layout | 1168 | layout spec text |
| Content column in usage diagram | 720, 896, 1152, 1200 | layout spec image |
| Side nav | 200 + 8n (200 default, 80 collapsed) | Layout component |
| Side nav in usage diagram | 208 or 272 (also a 64 rail, and 168 + 168) | layout spec image |
| Top nav | 64 first level, 48 second level (48 + 8n) | Layout component |
| Top nav, landing page | 80 first level, 56 second level | Layout component |
| Modal | 520 | Modal docs |
| Drawer | 378, large 736 | Drawer docs |

## Typography
| Role | Size / line-height / weight |
|---|---|
| Small, caption (`fontSizeSM`) | 12 / 20 / 400 |
| Body, controls (`fontSize`) | 14 / 22 / 400 |
| Large body, h5 (`fontSizeLG`, `Heading5`) | 16 / 24 / 400, heading 600 |
| h4 (`fontSizeXL`, `Heading4`) | 20 / 28 / 600 |
| h3 (`Heading3`) | 24 / 32 / 600 |
| h2 (`Heading2`) | 30 / 38 / 600 |
| h1 (`Heading1`) | 38 / 46 / 600 |
| Display steps, in the spec but with no token | 46 / 54, 56 / 64, 68 / 76 (weight not published) |

- Line height is always font size + 8. Tokens store it as a ratio (14px gives 1.5714).
- Weights: the spec says 400 and 500 cover most cases, with 600 for bold English. The heading token `fontWeightStrong` is 600. Using 500 for emphasis is our reading.
- `Typography` headings use `margin-bottom: 0.5em`, and `margin-top: 1.2em` when they follow other content.
- Stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'Noto Sans', sans-serif`, then emoji fonts.
- Aim for 7:1 contrast on body text and titles.

## Radius
| Token | px | Use |
|---|---|---|
| `borderRadiusXS` | 2 | arrows, Segmented, tiny parts |
| `borderRadiusSM` | 4 | small controls, tags, checkboxes |
| `borderRadius` | 6 | default buttons, inputs, selects |
| `borderRadiusLG` | 8 | cards, modals, dropdowns, large controls |
| `borderRadiusOuter` | 4 | docs say only "outer border radius"; the package uses it for tooltip and popup arrows |

These derive from the seed 6. Change the seed and the others follow in steps, not in proportion.

## Component sizes and targets
| Part | px |
|---|---|
| Control height: XS / small / default / large | 16 / 24 / 32 / 40 |
| Compact control height (computed from package) | 14 / 21 / 28 / 35 |
| Control text: small / default / large | 14 / 14 / 16 |
| Button inline padding, including 1px border | small 8, default 16, large 16 |
| Input inline padding, including 1px border | small 8, default 12, large 12 |
| Checkbox and radio box | 16 |
| Vertical menu item height | 40 |
| Card: header height, body padding | 56, 24 (small: 38, 12) |
| Table cell padding, block x inline | large 16x16, medium 12x8, small 8x8 |
| Form item bottom margin | 24 |
| Header inline padding; footer padding | 50; 24 x 50 |

- Default size is `medium` for Button, Input and Card, but `large` for Table.
- Minimum target: Ant publishes none. See Not published.

## Web tokens
```css
:root {
  /* Breakpoints (min-width): sm 576, md 768, lg 992, xl 1200, xxl 1600, xxxl 1920.
     Below 576 is the base style. Write these literally in @media. */
  --space-xxs: 4px;      --space-xs: 8px;
  --space-sm: 12px;
  --space-md: 16px;   /* Ant `size` / `padding` / `margin` */
  --space-ml: 20px;   /* Ant `sizeMD` */
  --space-lg: 24px;      --space-xl: 32px;      --space-xxl: 48px;
  --radius-xs: 2px;      --radius-sm: 4px;
  --radius-md: 6px;      --radius-lg: 8px;
  --text-sm: 12px;      --leading-sm: 20px;
  --text-base: 14px;    --leading-base: 22px;
  --text-lg: 16px;      --leading-lg: 24px;   /* also h5 */
  --text-h4: 20px;      --leading-h4: 28px;
  --text-h3: 24px;      --leading-h3: 32px;
  --text-h2: 30px;      --leading-h2: 38px;
  --text-h1: 38px;      --leading-h1: 46px;
  --control-xs: 16px;   /* checkbox box, not a tap target */
  --control-sm: 24px;      --control-md: 32px;      --control-lg: 40px;
  --container-narrow: 720px;  --container-medium: 896px;
  --container-page: 1168px;   --container-wide: 1200px;
  --container-sider: 200px;   --container-sider-collapsed: 80px;
  --container-modal: 520px;
}
```

## Traps
- **"Everything is a multiple of 8."** The layout page says so, but its own arrays include 4, 12 and 20. The token unit is 4. Use 8 for page rhythm and 4 or 12 inside components.
- **`MD` is not the default.** In Ant, `paddingMD` is 20 and plain `padding` is 16. Our `--space-md` is 16.
- **Two values for xs.** `screenXS` is 480, but Col `xs` means everything below 576. Do not add a 480 breakpoint for the grid.
- **Treating 8/16/24/32 as mandatory gutters.** That is a docs example; its 8 is below the `16 + 8n` recommendation.
- **Rebuilding the grid as `repeat(24, 1fr)` with `gap`.** 23 gaps of 16 are already 368px, which overflows a phone. Use Ant's percentage and padding model, or fewer tracks on small screens. (Our derivation.)
- **Negative row margin.** Without parent padding of at least half the gutter, the row causes sideways scroll. (Our derivation.)
- **Content placed directly in a Row, or a non-Col child.** Only Cols go in a Row; content goes in the Col.
- **Forgetting the base span.** Setting only `md` leaves phones without a span. Set `xs={24}` as well.
- **Skipping gutter in width maths.** 1168 covers 24 columns and 23 gutters, with no outer gutter.
- **Large table padding in a dense view.** Table defaults to `large`; ask for `medium` or `small`.
- **Mixing compact and default values.** Compact changes spacing, type and heights together. Switch the whole algorithm.
- **Old version values.** Breakpoint `xxxl` needs 6.3.0, and `medium` is the current size name (older code says `middle`).

## Not published
| Gap | Suggested default (ours, not Ant's) |
|---|---|
| Page side margin per breakpoint | 16 below 768, 24 from 768, 48 from 1200. Ant demos use 24 and 48 |
| Max content width as a rule (1168 and the diagram widths are examples) | `--container-page`; use full width for data tables |
| Minimum tap target | 24 minimum (WCAG 2.2 AA); 44 on touch screens (WCAG AAA), so extend the hit area around 32 and 40 controls |
| Single gutter number for the 1168 example (the diagram has no value) | 24 |
| Gutter per breakpoint as a rule | 16 below 768, 24 from 768 |
| Section spacing above 48 | 64, then 80, from the layout arrays |
| Reading line length | about 720 wide at most (`--container-narrow`) |
| Fluid type, or smaller headings on phones | h1 30/38 and h2 24/32 below 768 |
| Line height for `fontSizeXL` as its own token | 28, from the type scale |

## Sources
- https://ant.design/docs/spec/layout/ : 1440 board, 1168 content, base unit 8, 24 columns, fixed gutter, adaptation types. Its images supply the [two arrays](https://gw.alipayobjects.com/zos/rmsportal/ZBeDQMLMHLRfmUlUaaII.png), [usage widths](https://gw.alipayobjects.com/zos/rmsportal/QWsZUeuqYGQJqJxIPHOx.png) and [column diagram](https://gw.alipayobjects.com/zos/rmsportal/YPUZpPCzFgQHVxXCIAzq.png).
- https://ant.design/docs/spec/proximity : 8/16/24 and `8 + 8n`. https://ant.design/docs/spec/alignment : text, form and number alignment. https://ant.design/docs/spec/contrast : emphasis.
- https://ant.design/docs/spec/font : base 14/22, weights, tabular numbers, 7:1, 3 to 5 sizes; [scale image](https://gw.alipayobjects.com/zos/rmsportal/iFjgfIBExksqCqGMwUlw.png).
- https://ant.design/docs/spec/buttons : button emphasis, order, spacing. https://ant.design/docs/spec/data-entry and https://ant.design/docs/spec/detail-page (read as docs source on GitHub): label position; separation methods.
- https://ant.design/components/grid : breakpoints, spans, four boxes. [Gutter demo](https://github.com/ant-design/ant-design/blob/master/components/grid/demo/gutter.md) : `16 + 8n` and the responsive example.
- https://ant.design/components/layout : nav heights and widths, header and footer padding; its demos show 24 and 48 page padding. https://ant.design/components/button , https://ant.design/components/input , https://ant.design/components/card , https://ant.design/components/table , https://ant.design/components/menu , https://ant.design/components/form , https://ant.design/components/typography , https://ant.design/components/modal , https://ant.design/components/drawer : sizes and component tokens.
- https://ant.design/docs/react/customize-theme : default values of seed, map and alias tokens.
- https://registry.npmjs.org/antd/-/antd-6.7.5.tgz : `es/theme/themes/*`, `es/theme/util/alias.js`, `es/grid/*`, and component styles. The spacing, type size, radius, control height and breakpoint tokens listed here matched the docs. It is also the source for compact values, `Space`/`Flex` gaps, row and column mechanics, and which parts use the smaller radii.
- https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html and https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html : 24 and 44 targets.
