---
name: app-design-system
description: Use when building, restyling or reviewing the screens of a mobile web app, a PWA or a small product app, or when choosing its font, icons, buttons, spacing, navigation, dark mode or a palette for a new brand. Not for marketing sites, slides or native apps.
---

# App design system

A calm phone-first look, taken from a split bill app: one column, one font, four text sizes, one corner size, no shadows on content. Each new app brings its own colors.

## Start

1. **Required: three more design skills.** Look for `deslop-ui`, `impeccable` and `antislop` with its four parts. If one is missing, say so and ask the user before you install it. [design-skills.md](design-skills.md) says how, and what to use when.
2. Before designing: `deslop-ui`, then `shape` of `impeccable` for a new page.
3. Copy [starter.css](starter.css). It has the font, the sizes, the variants and gray color roles.
4. Fill the color roles with [color.md](color.md), then run `node check-palette.mjs app.css` until it ends with `PASS`.
5. Choose the page levels and the navigation with [structure.md](structure.md).
6. Build from [components.md](components.md): sizes, states and markup for each part.
7. Write every label with [words.md](words.md) and `antislop-copywriting`.
8. Go through "Before you finish" below.

Read [foundations.md](foundations.md) for type, icons, spacing, motion or accessibility. Open only the files that the task needs.

## What makes it this family

Every screen has all of these:

- **Column:** at most 512px wide, 16px from the edges, on the page color.
- **Font:** Google Sans. Text is 14, 16 or 20px. One key number may be 32px (40px from 640px wide). Nothing else.
- **Weights:** 400 for text, 600 for what matters. 700 only for the key number and the name of the app.
- **Corners:** 8px on everything with a background or border. Round only for people, switches, and what floats above the page.
- **Depth:** a surface on the page color, no border and no shadow. A shadow only below a menu and what floats.
- **Rows:** open lines with 1px dashed dividers, not a box for each row.
- **Buttons:** 48px high, 16px text, weight 600. One filled button in each view.
- **Icons:** Lucide lines, 20px, with a word next to them.
- **Phone:** a floating pill with 2 or 3 places at the bottom left, and a separate round + of 62px at the bottom right.
- **Wide screen, from 1024px:** a full-height navigation of 224px on the left. A list and what it opens stand side by side.
- **Chosen:** ink fill for one of a few choices, soft primary for the open place, primary border plus a check for a chip.
- **Space:** 32px between groups, 20px between fields, 8px inside a group.

## Fixed or free

| Fixed | A new project may change |
|---|---|
| The four text sizes, two weights, equal-width digits | The font, for one other sans with 400, 600 and 700. Keep the sizes |
| One corner size for all | Its value, from 6 to 12px, once, in `--radius` |
| Button 48px, every other target 44px, input text 16px | Which action is the filled one |
| Column 512px, side navigation 224px, breakpoint 1024 by 480px | The places in the navigation, two or three. More go in the settings or in tabs |
| Role names and contrast of the colors | Every color value |
| One filled button in each view, words with each status | The status roles that the app needs |
| Motion of 0.15 to 0.3 seconds, none with reduced motion | Which changes move |
| Errors, undo and delete questions as described | The words, in the language of the app |
| Lucide icons | One brand motif on the key card, such as an edge or a strip |

When rules disagree, the first of these wins: the user, the design rules of the project (such as its DESIGN.md), this skill, then the three design skills. A project with rules of its own uses this skill to fill the gaps.

## Do and do not

| Do | Do not | Why |
|---|---|---|
| Put the one key number in the key card | Give each block a card | A card says "look here". Five cards say nothing |
| Separate rows with a dashed line | Put rows in boxes with a gap | Boxes add 24px or more to each row and break the list |
| Name who, what and how much: "Lend to Mia" | Write "Submit" or "OK" | The button is read without the text above it |
| Keep Save tappable, then say what is missing | Disable Save | A gray button does not say what to do |
| Show the error next to its field | Put an error only in a toast | A toast is gone after 2 seconds |
| Let a name take two lines | Cut a name or a number | The end of a name can be the only difference |
| Use words and an icon with a status color | Let color say it alone | Some people do not see the color |
| Use 14px only for side notes | Go below 14px, or add 18px | Small text is hard to read. A fifth size blurs the levels |
| Use the primary color for actions and what is chosen | Color headings or numbers with it | People learn that this color can be tapped |

## Before you finish

- [ ] `critique` of `impeccable`, then `antislop` in mode `after`: both done, and each finding fixed or answered with the rule that wins.
- [ ] Screenshots at 320, 390, 768, 1024 and 1440px, light and dark. Nothing scrolls sideways.
- [ ] Text at 200% on 320px: rows and buttons wrap, nothing is cut.
- [ ] The longest real name and the largest real number fit.
- [ ] Only 14, 16, 20 and 32/40px text, and one corner size. Search the code for others.
- [ ] One filled button in each view. In a list next to its detail, that counts as one view.
- [ ] Tab reaches everything, in the order of the screen, and the focus ring shows.
- [ ] The palette check ends with `PASS`.
- [ ] Empty, loading, error and offline exist for each page that reads data. A static mock-up only needs the state that was asked for, and its links may lead nowhere when the result says so.
