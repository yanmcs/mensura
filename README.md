# Mensura

**Fixes the hierarchy and layout mistakes AI makes in your UI, using published guidelines from Apple, Google, Microsoft, IBM, Atlassian and Ant.**

AI can build a working page in minutes, and you can still tell something is off. Everything has the same weight. A section title is bigger than the page title. Gaps look random, and the phone layout falls apart.

Mensura (Latin for "measurement") is a skill for coding agents. It picks one design system that fits your project, writes the rules into your repo, then **measures the real page** and fixes what breaks them.

It works on structure, not style: your colours, fonts, images and wording stay as they are, except text too pale to read.

[![Hierarchy, spacing, alignment and contrast measured on two pages, before and after](docs/media/guidelines.gif)](https://cdn.jsdelivr.net/gh/yanmcs/mensura@c1a9f688dcff382d690326999617ed99ab3db6c6/docs/media/guidelines.mp4)

<sub>Measured on two sample pages, before and after one request each. [Watch as video](https://cdn.jsdelivr.net/gh/yanmcs/mensura@c1a9f688dcff382d690326999617ed99ab3db6c6/docs/media/guidelines.mp4)</sub>

[Install](#install) · [AI mistakes it fixes](#ai-mistakes-it-fixes) · [What it can do](#what-it-can-do) · [What you can ask](#what-you-can-ask) · [The guidelines, measured](#the-guidelines-measured) · [Sample answers](#sample-answers) · [How it works](#how-it-works) · [Page checker](#the-page-checker) · [Sources](#where-the-numbers-come-from)

## Install

```bash
npx skills add yanmcs/mensura
```

The [`skills`](https://github.com/vercel-labs/skills) installer asks which agents to install for. To do it by hand, copy the folder `skills/mensura` to where your agent looks for skills:

| Agent | In one project | For all projects |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Antigravity | `.agents/skills/` | `~/.agents/skills/` or `~/.gemini/config/skills/` |

Other agents that support the [Agent Skills](https://agentskills.io) format usually read one of these folders too; check their docs. Muse Code [reportedly](https://www.withone.ai/blog/muse-code-skills-not-mcp/md) reads `~/.claude/skills/` and `~/.agents/skills/`, but we found no official page that confirms it. So far the skill has only been tested with Claude.

## AI mistakes it fixes

These happen in hand-written pages too, but they are easy to get when an agent chooses each size and gap one element at a time.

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

## What it can do

| Capability | What the agent does |
| --- | --- |
| **Fix a page** | Corrects the hierarchy, spacing, alignment, sizes and contrast without restyling it |
| **Build a page** | Settles what leads, what belongs together and how it works on a phone before writing code |
| **Rework for phones and tablets** | Rearranges the layout at each width, with targets large enough to tap |
| **Clean up one-off values** | Replaces them with a short list of shared tokens |
| **Written rules** | Creates a `DESIGN.md` that people and other agents can follow |
| **Audits** | Lists problems with the measured value, the rule, its source and the fix, without touching your files |
| **Guideline questions** | Answers what each system recommends, with links, and says when a system publishes nothing |

It does not choose colours, fonts, logos or illustrations, and it does not write native iOS or Android code.

## What you can ask

Ask in your own words. The skill should start by itself.

**Check a page without changing it**

- `Audit the checkout page against UI guidelines. Don't change anything.`
- `An AI built this page. What did it get wrong in the hierarchy and layout?`
- `Which buttons are too small to tap on a phone?`
- `Is all the text on the pricing page readable enough?`

**Fix one thing**

- `Everything on this page has the same weight. Fix the hierarchy.`
- `This dashboard has too many main buttons and nothing stands out. Fix it.`
- `Fix the spacing on the settings page so I can see what belongs together.`
- `The filters, search box and buttons are all different heights. Make them match.`
- `This table runs off the screen on my phone. Fix the layout and keep the style.`

**Set up rules for a project**

- `Which design system fits this project? Set it up and write DESIGN.md.`
- `Use Fluent 2 spacing and type sizes here, but keep our colours and font.`
- `Move every page to the tokens in DESIGN.md, then check them all.`

**Build with the rules**

- `Add a billing page that follows DESIGN.md.`
- `Build the orders table with Carbon's row heights and spacing.`

**Ask about the guidelines**

- `What do Material, Apple and Carbon say about touch targets?`
- `How does Atlassian's grid change between phone and desktop?`
- `Does Apple publish a spacing scale?`

If it doesn't start, name it. Codex CLI chooses skills by name only by default, so naming it helps there:

| Agent | Type |
| --- | --- |
| Claude Code | `/mensura audit the checkout page` |
| Codex | `$mensura audit the checkout page` |
| Antigravity | `/mensura audit the checkout page` |

## The guidelines, measured

We wrote two sample pages with typical layout problems and gave each one to Claude with this skill and a single request, such as `Fix the hierarchy, spacing and alignment on this landing page, and make it work on phones.` The numbers were read from the pages in a browser. Most of these pictures are greyed out so the measurements stand out.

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

Alignment shows the landing page. The others show the team page.

The [`examples/`](examples) folder has both versions of each page and the `DESIGN.md` each run wrote:

| Page | System used | Why |
| --- | --- | --- |
| [Team members](examples/team) | Ant Design | An admin table with filters |
| [Landing page](examples/landing) | Material 3 | A consumer page people often open on a phone |
| [Orders](examples/orders) | None added | The project already had its own spacing values, so the skill kept them. Made with an earlier version of the skill |

## Sample answers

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

Results vary from run to run, and a strong model already knows many of these rules. What the skill adds is one system per project, written down, and a check of the real page.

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

3. **Writes it down** in `DESIGN.md` and your token file, and adds a short note to `AGENTS.md` or `CLAUDE.md` so later sessions follow the same rules. Commit them, so your teammates and their agents do too.
4. **Builds, renders, measures and fixes**, at phone, tablet and desktop widths.

## The page checker

The skill includes a checker you can also run yourself. It has no dependencies: it needs Node 22 or later and Chrome, Chromium or Edge.

```bash
node skills/mensura/scripts/check.mjs http://localhost:3000
```

[![The checker lists 20 findings on the old orders page, then none on the fixed one](docs/media/checker.gif)](https://cdn.jsdelivr.net/gh/yanmcs/mensura@04d61c80fb9b2c489775aa24176025bafd6b15f6/docs/media/checker.mp4)

<sub>Its real output on the [orders page](examples/orders), at phone width: 20 findings before, none after. [Watch as video](https://cdn.jsdelivr.net/gh/yanmcs/mensura@04d61c80fb9b2c489775aa24176025bafd6b15f6/docs/media/checker.mp4)</sub>

More ways to run it:

```bash
# A local file, at the widths you care about
node check.mjs index.html --widths 375,600,1280

# A project whose tokens have other names, or that uses Tailwind
node check.mjs http://localhost:3000 --space 4,8,16,24 --radius 6 --text 14,16,24

# Dark theme, 44px touch targets, screenshots in a folder you choose
node check.mjs http://localhost:3000 --scheme dark --target 44 --out ./shots
```

It exits with 0 when the page is clean, 1 when it finds something and 2 when it could not run, so you can use it in a CI job.

It saves screenshots at 375, 768 and 1280px and reports:

- sideways scrolling and content past the screen edge
- spacing, radius and font sizes that are not in your tokens
- text that is cut off or has low contrast
- small click targets, and controls in a row with different heights
- edges that are 1 to 3px out of line
- blank pages, script errors and redirects, so you don't review the wrong thing
- lower-level headings that are larger than higher ones

It does not look inside shadow DOM, and it can miss columns that drift between rows or text cramped against a coloured block. It also cannot tell whether the right thing stands out, which is why the skill makes the agent look at the screenshots too.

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

## Licence and trademarks

The text and code here are under the [MIT licence](LICENSE). This is an independent project, not affiliated with or endorsed by Apple, Google, Microsoft, IBM, Atlassian or Ant Group. Their names and trademarks belong to them, and their design systems, fonts and icons have their own licences.
