# Big Tech UI Designer

A skill for coding agents that stops you from having to say "this is too cramped", "that isn't aligned" and "it breaks on my phone".

Apple, Google, Microsoft, IBM, Atlassian and Ant have published their layout rules for years. This skill turns them into something an agent can follow: it picks one system that fits your project, writes the rules into your repo, then **looks at the rendered page** and fixes what is off.

[![Three pages wiping from before to after, each on a desktop and a phone screen](docs/media/before-after.gif)](https://cdn.jsdelivr.net/gh/yanmcs/big-tech-ui-designer@main/docs/media/before-after.mp4)

<sub>Real output from one request per page. [Watch as video](https://cdn.jsdelivr.net/gh/yanmcs/big-tech-ui-designer@main/docs/media/before-after.mp4)</sub>

[Install](#install) · [Before and after](#before-and-after) · [Examples](#examples) · [How it works](#what-it-does) · [Page checker](#the-page-checker) · [Sources](#where-the-numbers-come-from)

## Install

```bash
npx skills add yanmcs/big-tech-ui-designer
```

The [`skills`](https://github.com/vercel-labs/skills) installer asks which agents to install for. To do it by hand, copy the folder `skills/big-tech-ui-designer` to where your agent looks for skills:

| Agent | In one project | For all projects |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| Antigravity | `.agents/skills/` | `~/.agents/skills/` or `~/.gemini/config/skills/` |

Other agents that support the [Agent Skills](https://agentskills.io) format usually read one of these folders too; check their docs. Muse Code [reportedly](https://www.withone.ai/blog/muse-code-skills-not-mcp/md) reads `~/.claude/skills/` and `~/.agents/skills/`, but we found no official page that confirms it. So far the skill has only been tested with Claude.

## Before and after

We wrote three pages with typical layout problems and gave each one to Claude with this skill and a single request. Nobody touched the results. The [`examples/`](examples) folder has the files, so you can open both versions and read the `DESIGN.md` each run wrote.

### Admin page

> The team members page in our admin looks amateur. Everything is cramped, the controls are all different heights, and it falls apart on my phone. Please fix the design. Keep the same content and the purple.

| Before | After |
| --- | --- |
| <img src="docs/media/team-before-desktop.png" alt="Cramped team members table with mismatched controls, desktop"> | <img src="docs/media/team-after-desktop.png" alt="Team members page with even spacing and matching controls, desktop"> |
| <img src="docs/media/team-before-phone.png" width="260" alt="Cramped team members table with mismatched controls, phone"> | <img src="docs/media/team-after-phone.png" width="260" alt="Team members page with even spacing and matching controls, phone"> |

It chose **Ant Design**, because this is a table with filters. Controls now share one height, the pale text is readable, and on phones each person gets a card instead of a table that runs off the screen. [Files](examples/team)

### Landing page

> This landing page looks unfinished: nothing lines up, the spacing is random, and it is broken on phones. Make it look professional. Keep the text and the warm bakery colours.

| Before | After |
| --- | --- |
| <img src="docs/media/landing-before-desktop.png" alt="Landing page with uneven edges and random spacing, desktop"> | <img src="docs/media/landing-after-desktop.png" alt="Landing page with a clear heading and aligned sections, desktop"> |
| <img src="docs/media/landing-before-phone.png" width="260" alt="Landing page with uneven edges and random spacing, phone"> | <img src="docs/media/landing-after-phone.png" width="260" alt="Landing page with a clear heading and aligned sections, phone"> |

It chose **Material 3** for spacing and sizes, and kept the bakery look. The heading now leads, everything shares the same edges, and the steps and plans stack on phones. [Files](examples/landing)

### A project that already has its own style

> the orders page (orders.html) looks bad, everything is cramped and nothing lines up, and its broken on my phone. can you fix it

| Before | After |
| --- | --- |
| <img src="docs/media/orders-before-desktop.png" alt="Cramped orders page with tiny pale text, desktop"> | <img src="docs/media/orders-after-desktop.png" alt="Orders page with clear cards and larger buttons, desktop"> |
| <img src="docs/media/orders-before-phone.png" width="260" alt="Cramped orders page with tiny pale text, phone"> | <img src="docs/media/orders-after-phone.png" width="260" alt="Orders page with clear cards and larger buttons, phone"> |

This project already had its own colours, font and spacing values, so the skill used those and brought in **no outside system**. [Files](examples/orders)

### Built from scratch

| "make me a dashboard page for my saas, its an uptime monitoring tool" | "I need a personal website, one page. I am a ceramicist in Porto" |
| --- | --- |
| <img src="docs/media/new-dashboard.png" alt="Uptime dashboard with a red outage banner, service list and response time chart"> | <img src="docs/media/new-portfolio.png" alt="Ceramicist's site with a large name on cobalt blue and line drawings of pots"> |
| Carbon spacing and type | Material 3 spacing, with its own large heading |

Prompts shortened. Names and data are invented. Results vary from run to run, and a strong model often does well without help: in small blind comparisons, pages made with the skill won by slight margins, and one needed a second round.

## Examples

Ask for UI work as you normally would. The skill should start by itself:

| You want to | Say |
| --- | --- |
| Fix a page | `The settings page looks cramped and breaks on my phone. Fix it.` |
| Build something new | `Build a dashboard for my uptime monitoring service.` |
| Get an opinion only | `Review the design of the checkout page. Don't change anything.` |
| Choose the system yourself | `Use Fluent 2 for this project and set up DESIGN.md.` |
| Set the rules before building | `Set up design rules and tokens for this project.` |
| Clean up a whole project | `Move every page to the tokens in DESIGN.md, then check them all.` |

If it doesn't start, name it. Codex CLI chooses skills by name only by default, so naming it helps there:

| Agent | Type |
| --- | --- |
| Claude Code | `/big-tech-ui-designer fix the settings page` |
| Codex | `$big-tech-ui-designer fix the settings page` |
| Antigravity | `/big-tech-ui-designer fix the settings page` |

After the first run your project has a `DESIGN.md` with the rules and a short note in `AGENTS.md` or `CLAUDE.md`. Commit both, so your teammates and their agents follow the same rules.

## What it does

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
4. **Builds, renders, looks, fixes**, at phone, tablet and desktop widths.

It borrows structure, not branding. Your colours, typeface and personality stay yours.

## The page checker

The skill includes a checker you can also run yourself. It has no dependencies: it needs Node 22 or later and Chrome, Chromium or Edge.

```bash
node skills/big-tech-ui-designer/scripts/check.mjs http://localhost:3000
```

[![The checker lists 20 findings on the old orders page, then none on the fixed one](docs/media/checker.gif)](https://cdn.jsdelivr.net/gh/yanmcs/big-tech-ui-designer@main/docs/media/checker.mp4)

<sub>Its real output on the orders page above, at phone width: 20 findings before, none after. [Watch as video](https://cdn.jsdelivr.net/gh/yanmcs/big-tech-ui-designer@main/docs/media/checker.mp4)</sub>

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

It does not look inside shadow DOM, and it can miss columns that drift between rows or text cramped against a coloured block. It also cannot judge taste, which is why the skill also makes the agent look at the screenshots.

## Where the numbers come from

Each file in [`references/`](skills/big-tech-ui-designer/references) was written from the official docs and token packages on 25 December 2026, then checked against them a second time. Each lists its sources, and what the company does **not** publish. Some things you may have heard are not in the docs:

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
