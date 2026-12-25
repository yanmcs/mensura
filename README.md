<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/media/logo-dark.svg">
    <img src="docs/media/logo.svg" width="320" alt="Mensura">
  </picture>
</h1>

<p align="center"><b>Fixes the hierarchy and layout mistakes AI makes in your UI.</b></p>

![An AI-made clinic page before and after Mensura. Before: the title is 20px and the numbers 26px, the header is 90px out of line, and the phone version is cut off by 77px. After: the title leads at 28px, everything shares one line, and the page fits the phone](docs/media/before-after.png)

<sub>A real page: Claude Haiku built it from a one-sentence request, then Claude fixed it with Mensura and one more. [Files](examples/ai-clinic)</sub>

Mensura is a skill for Claude Code, Codex and Google Antigravity. It measures your real page in a browser, compares it with published design guidelines, and fixes what is off: what should stand out, what belongs together, what lines up, and what breaks on a phone. **Your colours, fonts, images and wording stay yours**, except text too pale to read. It checks the finished page, so it works with React, Vue, Svelte, Tailwind or plain HTML.

<p align="center">The rules come from guidelines published by</p>

<p align="center">
  <a href="https://developer.apple.com/design/human-interface-guidelines/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/brands/apple-dark.svg"><img src="docs/media/brands/apple.svg" width="120" alt="Apple Human Interface Guidelines"></picture></a>
  <a href="https://m3.material.io/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/brands/google-dark.svg"><img src="docs/media/brands/google.svg" width="120" alt="Google Material 3"></picture></a>
  <a href="https://fluent2.microsoft.design/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/brands/microsoft-dark.svg"><img src="docs/media/brands/microsoft.svg" width="120" alt="Microsoft Fluent 2"></picture></a>
  <a href="https://carbondesignsystem.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/brands/ibm-dark.svg"><img src="docs/media/brands/ibm.svg" width="120" alt="IBM Carbon"></picture></a>
  <a href="https://atlassian.design/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/brands/atlassian-dark.svg"><img src="docs/media/brands/atlassian.svg" width="120" alt="Atlassian Design System"></picture></a>
  <a href="https://ant.design/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/media/brands/antdesign-dark.svg"><img src="docs/media/brands/antdesign.svg" width="120" alt="Ant Design"></picture></a>
</p>

## Install

**The easy way: paste this to your agent**

```text
Install the Mensura skill from https://github.com/yanmcs/mensura
so you can use it in all my projects.

Copy the whole folder skills/mensura from that repo into your own
personal skills folder:
- Claude Code: ~/.claude/skills
- Codex: ~/.agents/skills
- Antigravity: ~/.gemini/config/skills

If a mensura folder is already there, ask me before replacing it.
Change nothing else. Then tell me where you put it and whether I
need to start a new session.
```

**Claude Code**, as a plugin:

```bash
claude plugin install mensura --marketplace yanmcs/mensura
```

**Codex**, typed in a session:

```text
$skill-installer install https://github.com/yanmcs/mensura/tree/main/skills/mensura
```

**Any agent**, with npm:

```bash
npx skills add yanmcs/mensura
```

<details>
<summary>By hand, for one project, older versions, and updates</summary>

**By hand.** Use the folder your agent reads:

| Agent | All projects | One project |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |
| Antigravity | `~/.gemini/config/skills/` | `.agents/skills/` |

```bash
git clone https://github.com/yanmcs/mensura
mkdir -p ~/.claude/skills && cp -r mensura/skills/mensura ~/.claude/skills/
```

**Older Claude Code**, without `--marketplace`:

```bash
claude plugin marketplace add yanmcs/mensura
claude plugin install mensura@yanmcs
```

**One project only:** add `--scope project` to the Claude Code command.

**Update the plugin:** `claude plugin update mensura@yanmcs`

</details>

The page checker needs Node 22 or later and Chrome, Chromium or Edge. The skill's results have been tested with Claude and with Gemini in Antigravity. In Codex, only the installation has been tested.

## Use

Type `/mensura` with what you want (`$mensura` in Codex), or just ask in your own words. If you installed the plugin and `/mensura` doesn't appear, use `/mensura:mensura`.

```text
/mensura an AI built this page, fix the hierarchy and layout
/mensura audit the checkout page, don't change anything
/mensura this table runs off the screen on my phone
```

<details>
<summary>More things to ask</summary>

**Check without changing anything**

- `What did the AI get wrong in the hierarchy of this page?`
- `Which buttons are too small to tap on a phone?`
- `Is all the text on the pricing page readable enough?`

**Fix one thing**

- `Everything on this page has the same weight. Make the right thing stand out.`
- `This dashboard has too many main buttons. Fix it.`
- `Fix the spacing so I can see what belongs together.`
- `The search box, filters and buttons are all different heights. Make them match.`

**Set up rules, so the next page matches**

- `Which design system fits this project? Set it up and write DESIGN.md.`
- `Use Fluent 2 spacing and type sizes here, but keep our colours and font.`
- `Add a billing page that follows DESIGN.md.`

**Ask about the guidelines**

- `What do Material, Apple and Carbon say about touch targets?`
- `Does Apple publish a spacing scale?`

</details>

## What it fixes

**Hierarchy**

| Mistake | What Mensura does |
| --- | --- |
| Everything has the same weight, so nothing leads | Decides what you should see first, second and third, and makes only one thing first |
| A section title is bigger than the page title | Puts text sizes back in heading order |
| Several main buttons compete | Keeps one main action and quiets the rest |
| Labels are as loud as the numbers they describe | Makes the value lead and the label support it |
| Five text sizes that all look alike | Cuts them to a few clearly different steps |

**Layout and consistency**

| Mistake | What Mensura does |
| --- | --- |
| The same gap everywhere, or a random one each time | Uses smaller gaps inside a group than between groups |
| Sections start at slightly different left edges | Lines them up on one shared edge |
| Buttons and fields in one row have different heights | Gives them one height |
| The phone version is a squeezed desktop page | Decides what stacks, scrolls or moves into a menu |
| Small pale grey text | Measures the contrast and darkens what fails |
| New one-off values with every prompt | Writes the rules in `DESIGN.md`, so the next page matches |

It does not choose colours, fonts, logos or illustrations, and it does not write native iOS or Android code.

## More pages an AI made

Same method: one sentence to Claude Haiku, then one request to Claude with Mensura. We made three pages and show all three.

| What the AI made | After Mensura |
| --- | --- |
| ![Invoicing dashboard where four figures have the same size](docs/media/ai-invoices-before.png) | ![The same dashboard, where the overdue amount leads](docs/media/ai-invoices-after.png) |
| **Invoicing.** Four equal figures, and the title 40px left of the cards | The overdue amount leads at 32px, and one shared edge. On phones, chart labels went from 4.9px to 12px. [Files](examples/ai-invoices) |
| ![Order page with a large empty area and headings that all look alike](docs/media/ai-shop-before.png) | ![The same order page with clear headings and no empty area](docs/media/ai-shop-after.png) |
| **Order details.** Every heading looks the same, with 437px of empty space under the items | The order number and total lead, subheadings step down, and the gap is gone. [Files](examples/ai-shop) |

The AI pages were decent to begin with, and results vary from run to run.

## The guidelines, measured

[![Hierarchy, spacing, alignment and contrast measured on two pages, before and after](docs/media/guidelines.gif)](https://cdn.jsdelivr.net/gh/yanmcs/mensura@c1a9f688dcff382d690326999617ed99ab3db6c6/docs/media/guidelines.mp4)

<sub>These two sample pages are ours, with typical mistakes put in on purpose. [Watch as video](https://cdn.jsdelivr.net/gh/yanmcs/mensura@c1a9f688dcff382d690326999617ed99ab3db6c6/docs/media/guidelines.mp4) or see the [files](examples)</sub>

<details>
<summary>See all seven: hierarchy, spacing, alignment, control sizes, contrast, phone layout, consistency</summary>

![Hierarchy. Before: page title 18px, section title 21px, body text 13px. After: 24, 16 and 14px](docs/media/hierarchy.png)

The section title was larger than the page title, so the page seemed to start halfway down.

![Spacing. Before: gaps of 2, 27, 11 and 11px. After: 16px inside sections and 32px between them](docs/media/spacing.png)

Blue marks the gap between sections; the others are inside one. Before, the gaps inside a section jumped from 2 to 11px, so the title stuck to its cards.

![Alignment. Before: sections start at 7, 23, 18 and 31px. After: all start at 40px](docs/media/alignment.png)

![Control sizes. Before: heights of 25, 26, 33 and 17px. After: all 32px](docs/media/controls.png)

These are the desktop sizes. On phones and tablets the same controls are 44px high.

![Readable text. Before: contrast of 2.1:1, 2.0:1 and 1.6:1. After: 4.6:1, 4.9:1 and 4.6:1](docs/media/contrast.png)

![Phone layout. Before: 765px of the page is off the screen. After: everything fits, and each person is a stacked block](docs/media/phone.png)

![Consistency. Before: 11 spacing values, 9 text sizes, 4 corner radii and 4 control heights. After: 5, 4, 3 and 1](docs/media/consistency.png)

</details>

<details>
<summary>See a real audit and a guideline answer</summary>

Shortened from real runs, with one source link corrected.

**An audit.** `Audit index.html against design guidelines. Don't change anything. Keep the report short enough to paste into a ticket.`

> **High: broken or unreadable**
> - **Table runs off the screen.** `table` is fixed at 940px, so the page is 1140px wide on both phone and tablet. *Judgement.* Fix: `width: 100%`, and scroll the table inside its own container on small screens.
> - **Text is too faint.** WCAG asks for 4.5:1. Status tags: 1.6:1. Emails: 2.0:1.
>
> **Medium: hard to use or scan**
> - **Headings are reversed.** The page title (h1) is 18px, but "Everyone in Tidewater" (h2) is 21px. Fix: for example, h1 24px and h2 20px, both Ant sizes.
>
> **Low: alignment and consistency**
> - **Toolbar heights differ.** Search is 25px, the role filter 26px and Invite 33px. Fix: make all three 32px (Ant default) with 8px gaps.

"Judgement" marks advice that no published rule covers.

**A question.** `What are the minimum touch target sizes in Material, Apple HIG and Carbon, and which should I use for a web admin that people also open on phones?`

> Use 44 x 44px for anything tappable on touch screens. With a mouse, controls can stay at 32-40px, but never go below 24 x 24px.
>
> | System | Minimum target |
> | --- | --- |
> | [Material 3](https://m3.material.io/foundations/designing/structure) | 48 x 48dp for touch |
> | [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/buttons) | 44 x 44pt tap area |
> | [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) | 44px, for interactive icons only |

</details>

## How it works

1. **Reads your project.** If you already have a design system or tokens, it keeps them.
2. **Otherwise picks one system**, with a second one only to fill gaps:

   | Project | Main system | Gaps from |
   | --- | --- | --- |
   | Personal site, landing page, consumer web app | Material 3 | Apple HIG |
   | SaaS product, data dashboard | IBM Carbon | Ant Design |
   | Admin back office | Ant Design | IBM Carbon |
   | Productivity or document tool | Fluent 2 | Atlassian |
   | Team collaboration, planning | Atlassian | Fluent 2 |

3. **Writes it down** in `DESIGN.md` and your token file, and adds a short note to `AGENTS.md` or `CLAUDE.md` so later sessions follow the same rules.
4. **Builds, measures and fixes** the real page at phone, tablet and desktop widths.

## The page checker

You can also run the checker yourself. It has no dependencies.

```bash
node skills/mensura/scripts/check.mjs http://localhost:3000
```

[![The checker lists 20 findings on the old orders page, then none on the fixed one](docs/media/checker.gif)](https://cdn.jsdelivr.net/gh/yanmcs/mensura@04d61c80fb9b2c489775aa24176025bafd6b15f6/docs/media/checker.mp4)

<sub>Its real output on the [orders page](examples/orders), at phone width: 20 findings before, none after. [Watch as video](https://cdn.jsdelivr.net/gh/yanmcs/mensura@04d61c80fb9b2c489775aa24176025bafd6b15f6/docs/media/checker.mp4)</sub>

<details>
<summary>Options, what it reports, and what it misses</summary>

More ways to run it:

```bash
# A local file, at the widths you care about
node check.mjs index.html --widths 375,600,1280

# A project whose tokens have other names, or that uses Tailwind
node check.mjs http://localhost:3000 --space 4,8,16,24 --radius 6 --text 14,16,24

# Dark theme, 44px touch targets, screenshots in a folder you choose
node check.mjs http://localhost:3000 --scheme dark --target 44 --out ./shots
```

It exits with 0 when the page is clean, 1 when it finds something and 2 when it could not run, so you can use it in a CI job. If the page has no spacing, radius or text tokens, it says those values were not checked and still runs everything else.

It saves screenshots at 375, 768 and 1280px and reports:

- sideways scrolling and content past the screen edge
- spacing, radius and font sizes that are not in your tokens
- text that is cut off or has low contrast
- small click targets, and controls in a row with different heights
- edges that are 1 to 3px out of line, and a page title that does not line up with the content below it
- text under 10px, including chart text that shrinks with its SVG
- blank pages, script errors and redirects, so you don't review the wrong thing
- lower-level headings that are larger than higher ones, and several figures that are all larger than the page title

It does not look inside shadow DOM. It takes the page title from the `h1`, so it skips the title checks without one, and it leaves a gap wider than an eighth of the screen to your eye, because that is often a deliberate narrow column. It can miss columns that drift between rows or text cramped against a coloured block. It also cannot tell whether the right thing stands out, which is why the skill makes the agent look at the screenshots too.

</details>

## Where the numbers come from

Each file in [`references/`](skills/mensura/references) was written from the official docs and token packages on 25 December 2026, then checked against them a second time. Each lists its sources, and what the company does **not** publish. Some things you may have heard are not in the docs:

- Apple's guidelines contain no "8pt grid" and no web spacing scale.
- Carbon's spacing scale runs from 2px to 160px, not to 64px.
- Atlassian's grid is not 12 columns everywhere: it has 2 on phones, 6 from 480px and 12 from 1024px.

Design systems change. If a number looks out of date, please open an issue with a link to the source.

## Development

```bash
node --test test/*.test.mjs
```

The Claude plugin is described in `.claude-plugin/`, and the OpenAI one in `plugin.json`. To build the zip for OpenAI:

```bash
git archive --format=zip -o mensura.zip HEAD plugin.json LICENSE skills docs/media/icon.svg
```

## Licence and trademarks

The text and code here are under the [MIT licence](LICENSE). This is an independent project, not affiliated with or endorsed by Apple, Google, Microsoft, IBM, Atlassian or Ant Group. Their names, logos and trademarks belong to them and are shown only to say where the guidelines come from, and their design systems, fonts and icons have their own licences.

## References

| Source | Pages used |
|---|---|
| **Apple** Human Interface Guidelines | [Overview](https://developer.apple.com/design/human-interface-guidelines/) · [Layout](https://developer.apple.com/design/human-interface-guidelines/layout) · [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) · [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons) · [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) |
| **Google** Material 3 | [Breakpoints](https://m3.material.io/foundations/layout/breakpoints) · [Grids and spacing](https://m3.material.io/foundations/layout/grids-spacing) · [Structure](https://m3.material.io/foundations/designing/structure) · [Spacing tokens](https://m3.material.io/styles/spacing/tokens) · [Type scale](https://m3.material.io/styles/typography/type-scale-tokens) |
| **Microsoft** Fluent 2 | [Layout](https://fluent2.microsoft.design/layout) · [Typography](https://fluent2.microsoft.design/typography) · [Shapes](https://fluent2.microsoft.design/shapes) · [Accessibility](https://fluent2.microsoft.design/accessibility) |
| **IBM** Carbon | [Spacing](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) · [2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview) · [Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview) · [Icons](https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines) |
| **Atlassian** Design System | [Spacing](https://atlassian.design/foundations/spacing) · [Grid](https://atlassian.design/foundations/grid) · [Typography](https://atlassian.design/foundations/typography) · [Radius](https://atlassian.design/foundations/radius) |
| **Ant** Design | [Layout](https://ant.design/docs/spec/layout/) · [Proximity](https://ant.design/docs/spec/proximity) · [Alignment](https://ant.design/docs/spec/alignment) · [Contrast](https://ant.design/docs/spec/contrast) · [Font](https://ant.design/docs/spec/font) |
| **W3C** WCAG 2.2 | [Contrast (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Target size (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Target size (enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) |

The full list, with component pages and token packages, is at the end of each file in [`references/`](skills/mensura/references). The skill follows the open [Agent Skills](https://agentskills.io) format. The company marks come from [Simple Icons](https://simpleicons.org).
