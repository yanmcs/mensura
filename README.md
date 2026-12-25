# Big Tech UI Designer

A skill for coding agents that stops you from having to say "this is too cramped", "that isn't aligned" and "it breaks on my phone".

Apple, Google, Microsoft, IBM, Atlassian and Ant have published their layout rules for years. This skill turns them into something an agent can follow: it picks one system that fits your project, writes the rules into your repo, then **looks at the rendered page** and fixes what is off.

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

## Use

Ask for UI work as you normally would:

> Build a dashboard for my uptime monitoring service.

> The orders page looks cramped and it's broken on my phone. Fix it.

To be sure the skill is used, name it: "use big-tech-ui-designer". Codex CLI in particular chooses skills by name only by default.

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
