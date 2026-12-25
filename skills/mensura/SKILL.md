---
name: mensura
description: Fix hierarchy and layout mistakes in web UI, especially AI-generated pages where everything has the same weight, titles are out of order, gaps are random or the phone layout breaks. Applies and checks published guidelines from Apple HIG, Google Material 3, Microsoft Fluent 2, IBM Carbon, Atlassian and Ant Design, covering visual hierarchy, spacing, grid, alignment, type scale, control sizes, touch targets, breakpoints and consistency. Use whenever you build, change, audit or review web UI, set up design tokens or DESIGN.md, or answer what a design system recommends, and whenever the user says a UI is cramped, flat, misaligned, inconsistent, hard to scan, looks AI-made or is broken on mobile. Measures the rendered page at phone, tablet and desktop widths. Not for visual style (picking colours, fonts, illustration or branding), backend work or native mobile code.
license: MIT
compatibility: The page checker needs Node 22+ and a Chromium browser. Without them, use any browser tool you have.
---

# Mensura

Interfaces look off mostly because spacing, sizes and alignment were chosen one element at a time. This skill replaces those guesses with one published system, written down once in the project and checked against the rendered page.

**Scope: structure, not style.** It covers hierarchy, spacing, grouping, grid, alignment, type scale, control sizes, breakpoints, readability and consistency. It does not make pages prettier. Leave colours, typefaces, imagery, decoration and wording as they are unless the user asks. The one exception is text that fails contrast: move it to the nearest shade that passes. Unstyled browser defaults, such as a plain blue link, are a style choice too: mention them, don't restyle them.

Paths below are relative to this skill's folder.

## 1. Read the project first

Some requests change no files:

- **A question about guidelines** ("what does Material say about touch targets?"): answer from the matching reference, quote the value and link its source. Say so when the reference lists it as not published or as our suggestion. For a comparison, open the references of the systems the user named, not the one step 2 would pick.
- **A review or audit:** measure against the project's own system. If it has none, pick one from the table in step 2 to compare with and pass its scale to the checker. Do step 4 without the fixes, report as in step 5 and offer the setup in step 2.

For everything else, look for what the project already has:

- **`DESIGN.md` exists:** read it, follow it, and go to step 3. Never overwrite it. If it lacks something you need, add that part. If it is about something else, such as software architecture, leave it alone, use `DESIGN-UI.md` instead, and use that name wherever this skill says `DESIGN.md`.
- **The project already uses a design system or its own tokens** (antd, Fluent UI, Carbon, MUI, Atlaskit, shadcn, a Tailwind theme, CSS variables): that is the system. Skip choosing, keep its values and names, and do only the "Write it down" part of step 2. Read a reference below only if it matches.
- **Neither:** choose one in step 2.

The user's own instructions, brand and mockups outrank everything here.

## 2. Set up the design rules (once per project)

### Choose one system

| Project | Tokens come from | Fill gaps from |
| --- | --- | --- |
| Personal site, landing page, consumer or mobile web app | [Material 3](references/material.md) | [Apple HIG](references/apple.md) |
| SaaS product, data dashboard, dense or technical UI | [Carbon](references/carbon.md) | [Ant Design](references/ant.md) |
| Admin back office: forms, tables, CRUD | [Ant Design](references/ant.md) | [Carbon](references/carbon.md) |
| Productivity or document tool | [Fluent 2](references/fluent.md) | [Atlassian](references/atlassian.md) |
| Team collaboration, tickets, planning | [Atlassian](references/atlassian.md) | [Fluent 2](references/fluent.md) |

Read the reference for the chosen system. Open the second one only when the first has no answer, and convert what you take to the first system's nearest token. Two spacing or radius scales in one project produce exactly the mismatch this skill exists to prevent.

Apple's guidance is strong on hierarchy, grouping and touch, but it publishes almost no web spacing numbers. That is why it advises here and does not own the tokens.

No system covers everything a web page needs, such as section spacing or page width. Each reference lists those holes under "Not published", with suggested defaults that are clearly ours.

If two rows fit equally well, take the higher one, say which you chose and why in one sentence, and carry on.

**Take the structure, not the brand.** Use the system's spacing, grid, type steps and control sizes, not its colours or font. If a new project has no style yet, use a system font, neutral greys and one accent colour, and tell the user that styling is theirs to decide.

### Write it down

1. Create `DESIGN.md` in the project root from [assets/DESIGN.template.md](assets/DESIGN.template.md). Fill in real values and delete what does not apply. It must make sense to someone who does not have this skill.
2. If the project already has tokens, add nothing here: `DESIGN.md` documents the ones it has. Otherwise put the tokens where the project already keeps styles: the Tailwind theme, the component library's theme object, or a `:root` block. Start from the "Web tokens" block in the reference, keep only the tokens this project will use, and define each value once.
3. Make the rules permanent. A skill loads only when an agent decides it is relevant, but agents read their project instruction file every time. Add this once to the one your agent loads, usually `AGENTS.md` or `CLAUDE.md`, and tell the user you did. Skip it if it is already there or if one of those files includes the other. If you may not edit that file, give the user the text instead.

   ```markdown
   ## UI work
   Before creating or changing any UI, read DESIGN.md and use its tokens. Afterwards, check the rendered page as described there.
   ```

In an existing project, move the files you are working on to the tokens. Convert the rest only if the user asked for the whole project; otherwise tell them what is left.

## 3. Build

Settle these before writing markup, because they are expensive to fix later:

- **One job per screen.** Decide what the eye should reach first, second and third. Give the first the most size, weight or space, and only one of them.
- **Spacing shows grouping.** Space inside a group is smaller than space between groups. If everything is 16px apart, nothing is grouped.
- **One set of edges.** Header, content and footer share the same container width and side margins. Every block starts on a column line or on the edge of the block above it.
- **Few sizes, clearly different.** Three or four text sizes on a screen are usually enough, but make the steps obvious. When a title, a date and a price all look alike, nothing leads. Sizes follow the heading order: an h1 is never smaller than an h2.
- **Equal things look equal.** Controls in a row share a height. Cards in a row share padding, radius and a baseline for their actions.
- **Phone layout is a decision, not a shrink.** Decide what stacks, what scrolls inside its own container, and what moves into a menu.

Mistakes that are common in generated UI, including your own first draft. Look for them before and after you build:

- Everything has the same weight: equal cards for things that are not equally important, or bold used everywhere.
- Several filled buttons compete. Keep one main action per view or group, and make the rest secondary.
- To make something lead, everything else was left loud. Quiet the competitors before enlarging the leader.
- Labels are as loud as their values. In a stat, the number leads and the label supports it.
- A section title outranks the page title, or neighbouring text sizes differ by only a pixel or two.
- The same gap is used inside and between groups, or a heading sits as close to the block above as to its own content.
- Each new page brings new one-off sizes, gaps and radii.

Then write it:

- Every margin, padding, gap, radius, font size and control height comes from a token. If nothing fits, the layout is usually wrong. If a new value really is needed, add it to the tokens and `DESIGN.md` first.
- Put a fluid `clamp()` value in a token on `:root`, never inline. The checker resolves it at each width.
- Use `gap` on a flex or grid parent rather than margins on children.
- Style every state the user can reach: hover, focus-visible, disabled, loading, empty, error, and very long text.
- Mark invented content (names, prices, dates, contact details) with a code comment and list it in your report.
- Text contrast is at least 4.5:1, or 3:1 for large text, control borders and icons.

## 4. Look at the rendered page and fix it

Code that reads well can still render badly, so never skip this step because the change looks small.

```bash
node <this skill's folder>/scripts/check.mjs <url or .html file>
```

Run it from the project. It saves screenshots of the whole page at 375, 768 and 1280px, and lists overflow, off-scale values, cut-off text, low text contrast, small targets, uneven control heights, near-miss alignment, a page title out of line with its content, text under 10px (also inside charts), inverted heading sizes and figures that outsize the page title. It reads the allowed values from `--space-*`, `--radius-*` and `--text-*` on the page. If it ends with "Not checked", those values were skipped: the project names its tokens differently, or uses Tailwind (which puts only the theme values in use on the page), or has none. Pass the values: `--space 4,8,16 --radius 4,8 --text 14,16,24`.

Defaults to adjust: `--target` is 24, the WCAG AA minimum, so pass the chosen system's own minimum when checking touch layouts. And add the project's breakpoints to `--widths`, because layouts are tightest just after a column is added. If there is a dark theme, run again with `--scheme dark`. Once the flags are right, record them in `DESIGN.md`, without your local path.

For a page or state that needs a login or a click (menus, dialogs, empty results), use your own browser tool: go there, take screenshots at the same widths, and evaluate `(<contents of scripts/audit.js>)({ width: 375 })` in the page. It returns the findings and accepts the same lists: `space`, `radius`, `text`, `target`.

Then **open every screenshot** (long pages are cut into numbered slices, and a fixed bottom bar shows up partway down the first one) and answer these. The script cannot.

1. Squint. Is the most important thing the most noticeable, and is there only one? Can you say what comes second and third?
2. Can you tell the groups apart from spacing alone?
3. Do the left edges line up from header to footer? Do controls in a row share a height and a centre line?
4. Is anything cramped against a border or the edge of a coloured block, or stranded in a large empty area?
5. At 375px, is it a layout someone designed? Look for squeezed columns, one-word lines and wrapped buttons.
6. Can you name the rule behind every difference in size, weight and space? A difference with no reason is noise.
7. Are the colours, fonts, images and wording the same as before, apart from contrast fixes?

Fix the cause in the shared token or component, not one instance, then run it again. Stop when the audit is clean or each remaining finding has a reason, and the screenshots pass every question. If the same problem survives three rounds, the layout is wrong: change the structure instead of nudging pixels.

Findings are evidence, not orders. A third-party widget or a deliberate optical adjustment can stay. Never widen the scale just to silence the checker.

## 5. Report

Order findings by how much they hurt: broken or unreachable, hard to read or tap, unclear hierarchy, weak grouping or alignment, then inconsistency. For each, give the place, the measured value, the rule and which system it comes from, and the fix or the change you made:

> `.order .meta`: 11px at 1.9:1 contrast. WCAG AA asks for 4.5:1. Now 14px `--ink-soft`, 5.6:1.

Mark a rule as your own judgement when no system states it. Also say which system is in use, which widths you looked at, and any finding you left and why. If you could not render the page, say plainly that the visual check was not done. Do not imply it passed.
