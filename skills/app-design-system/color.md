# Color

This system has roles, not colors. Every new brand fills them.

## Roles

| Role | For | Not for |
|---|---|---|
| `page` | The background of everything | |
| `surface` | Cards, fields, bars, sheets, outline buttons | |
| `muted` | Hover, avatars, a quiet box, a button in a field | Text |
| `ink` | Text, the chosen segment, the toast, the strip with the total | |
| `ink-soft` | Notes, dates, labels, what is not chosen | Something people must not miss |
| `line` | Dividers, skeleton shapes | The edge of something that can be tapped |
| `field-line` | Edge of a field, tick, chip or outline button | |
| `primary` | The filled button, "add" lines in a list, the open tab, a tick, what is done in a history, the app name | A heading, a number, a warning, a large area |
| `on-primary` | Text and icons on `primary` | |
| `primary-soft` | Behind the open place and the open row | A large area |
| `danger`, `on-danger` | Errors, after someone tried something. Every app needs them | A delete button |
| `good`, `warning`, `waiting` | A status, always with an icon and words | Decoration |

A dark layer behind a dialog or sheet: black at 50%.

Using shadcn/ui names: page = background, surface = card and popover, muted = muted, secondary and accent, ink = foreground, ink-soft = muted-foreground, line = border, field-line = input, danger = destructive.

## Contrast, in light and in dark

| Pair | At least |
|---|---|
| `ink` on `page`, `surface`, `muted`, `primary-soft` | 7 |
| `ink-soft` on `page`, `surface`, `muted`, `primary-soft` | 4.5 |
| `primary` on `page`, `surface`, `primary-soft` | 4.5 |
| `on-primary` on `primary`, `on-danger` on `danger` | 4.5 |
| `danger` and each status on `page` and `surface` | 4.5 |
| `field-line` on `page`, `surface`, `primary-soft` | 3 |
| `line` on `page` and `surface` | 1.3, and at most 2 |
| `surface` on `page`, `muted` on `surface` | 1.08 |
| An icon on a colored tile | 3 |

## Make a palette

Work in `oklch(lightness chroma hue)`. The starter has a lightness that works for every role.

1. **Hue.** Take the hue of the brand color. For a gray brand, take 0 chroma everywhere.
2. **Neutrals.** Keep the lightness of the starter. Give each neutral that hue, with the chroma of the table below. In light, `surface` stays white. The tint makes the app feel like the brand without a colored area.

   | Chroma | `page` | `surface` | `muted` | `line` | `primary-soft` | `ink` | `ink-soft`, `field-line` |
   |---|---|---|---|---|---|---|---|
   | Light | 0.01 | 0 | 0.02 | 0.03 | 0.035 | 0.04 | 0.045 |
   | Dark | 0.022 | 0.03 | 0.037 | 0.044 | 0.07 | 0.02 | 0.045 |
3. **Primary.** Light: lightness 0.42 to 0.52, white text. Dark: 0.75 to 0.80 with a chroma a bit lower, and dark text of the same hue at lightness 0.24. Use the most chroma that still looks right.
4. **A light brand color** such as yellow, lime or cyan cannot be text on white. Use a dark tone of the same hue as `primary`, and keep the bright one for the logo and `primary-soft`.
5. **Danger.** Hue 25 to 30. Light: about 0.38 0.14. Dark: about 0.87 0.06. If the brand is red or pink, keep danger clearly darker in light and paler in dark, and always with its icon.
6. **Statuses.** Light: lightness 0.46 to 0.52, chroma about 0.13. Dark: 0.76 to 0.78, chroma 0.10 to 0.14. At least 40 degrees of hue from `primary`. If the brand is green, `good` is not needed: use a check in `primary` or ink.
7. **Check.** `node check-palette.mjs app.css`. Change the lightness of what fails, not the rule.
8. **Look.** One form and one list, light and dark, next to each other. Then in gray: can you still see what is chosen, what is wrong and what can be tapped?

Colors for kinds of things, such as categories: 7 at most, only in the 36px tile and its bar, never as text. Vary the lightness too, not only the hue.
