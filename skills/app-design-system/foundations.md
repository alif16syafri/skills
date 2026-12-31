# Foundations

## Type

| Role | Size / line | Weight | Class | For |
|---|---|---|---|---|
| Small | 14 / 20px | 400 | `text-sm` | Dates, notes, hints. Never the only place of something important |
| Text | 16 / 24px | 400, or 600 for what matters | none | Names, fields, buttons, chips, errors, numbers in rows |
| Title | 20 / 28px | 600 | `text-title` | A page, or a group of things |
| Number | 32 / 40px, from 640px wide 40 / 48px | 700 | `text-number` | One key number on a page, or the main number that people type |

- The page title and the group titles have the same size. Their place shows the level.
- Name of the app: 24px, weight 700, primary color, slightly tight. Avatar letters: 14px, weight 600. These two are drawings and do not grow with the text.
- A label above a field is 16px, weight 600. A label above a value is 14px in `ink-soft`.
- Left-aligned text. Center only a short empty or finished message.
- No all capitals and no letter spacing. The number and the app name use `tracking-tight`.
- The column of 512px gives about 60 characters in a line. On a wider page keep text at `max-w-lg`.
- Digits have equal width everywhere (`tabular-nums`), so columns line up and a changing number does not shake.
- A number never breaks from its unit: `whitespace-nowrap`. When it does not fit next to a name, it moves below the name.
- A long key number shrinks to fit. Inside a `@container`, set `font-size: min(var(--number), calc(100cqw / (CHARACTERS * 0.6)))`.
- Sizes are in rem. Add `<meta name="text-scale" content="scale">`, so the page follows the text size of the phone.

### Load the font

Google Sans is under the SIL Open Font License 1.1. An app may use it, bundle it and serve it itself. Keep the license text with the font files, and do not sell the font alone. Check the license again when you choose another font.

- **App with a bundler:** `npm install @fontsource-variable/google-sans`. The import is in `starter.css`. Preload the file `google-sans-latin-wght-normal.woff2` (about 35 KB).
- **One HTML file without a build:** take out both `@import` lines of `starter.css`, and load `https://cdn.jsdelivr.net/npm/@fontsource-variable/google-sans/index.css` and `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4`. Put the rest in `<style type="text/tailwindcss">`. Only for a try-out.
- `font-display: swap`, with `system-ui` behind it. Never show empty space while it loads.
- Another alphabet: check that the font has it. If not, use a second font for that alphabet only, with the same sizes.

## Icons

Lucide (ISC license): `lucide-react`, or the same lines as SVG. No second icon set, no emoji as an icon.

| Place | Size |
|---|---|
| Buttons, lines, bars on top | 20px |
| Bottom bar, side navigation, the + button and its sheet | 24px |
| Checks in a chip or a tick, errors | 16px |

- Stroke 2, round ends, `currentColor`. Do not scale the stroke.
- Filled only for the open place in the navigation: `fill-current/25`.
- With a word next to it, always. Alone only for back, close, more, add and previous or next, and then with `aria-label`.
- An icon next to a word has `aria-hidden="true"`.
- One meaning for each icon in the whole app. A chevron right opens a page, a chevron down opens a sheet or a part below.
- For text that can wrap, give the icon the height of a line (`h-lh`) and align to the top.
- An icon that stands for a kind of thing sits in a tile of 36px with 8px corners. A person is a circle of 36px, or 28px in a dense row.

## Space

| Between | Gap |
|---|---|
| Groups on a page | 32px |
| Fields in a form | 20px |
| Buttons below each other, icon tile and words | 12px |
| Title and its list, chips, buttons next to each other | 8px |
| Label and field, icon and text | 6px |
| Edge of the screen, inside of a card | 16px (24px in the key card from 640px) |

- Space shows what belongs together. The gap around a group is at least twice the gap inside.
- `--spacing` is in px, so gaps and icons keep their size when the text grows.

## Shape and depth

- 8px corners on buttons, fields, cards, chips, tiles, ticks and dialogs. A sheet has them only on top.
- Round: people, switches, dots, the handle of a sheet, the floating bar and the + button. A mark under 20px looks round with 8px corners, and that is fine.
- What touches the edge of the screen has no corners there.
- Page, then surface. A card is `bg-surface` without border and shadow. In dark, the surface is lighter than the page.
- A 1px `line` border only for a quiet box, a panel edge or a menu. A field or outline button has `field-line`, which is darker.
- Dashed `line`: between rows that belong together. Solid `line`: below bars, above a total, between panels.
- `shadow-floating` only on a menu, the floating bar and the + button. A dialog has a dark layer behind it instead.

## Motion

- Only to show what changed. 0.15s for ticks and colors, 0.2s for things that appear or turn, 0.25s for the highlight in the bar, 0.3s for a sheet.
- `ease-out`. Only `transform`, `translate`, `scale`, `rotate`, `opacity` and colors. Never height or width.
- New rows come from 8px above. What moves can be tapped at once.
- One thing repeats: the skeleton.
- No page transitions, except between tabs. No motion on load, no bounce, no parallax.
- With `prefers-reduced-motion: reduce` nothing slides, turns or breathes. Use `motion-reduce:transition-none` and `motion-safe:animate-breathe`.

## Light and dark

- Both from the first day. System is the default, with System, Light and Dark in the settings.
- `light-dark()` in the roles, so components have no `dark:` classes. Old browsers need the build to rewrite it (Lightning CSS does).
- Set `theme-color` for both, with the page color.
- Never plain black. Dark status colors are lighter and less strong.

## Touch, keyboard and reading

- Every target at least 44 by 44px. Buttons and fields 48px. Two targets next to each other do not overlap.
- Focus: 3px ring in ink, 2px outside. In a full-width row 3px inside (`focus-visible:-outline-offset-3`). A ring inside an ink or primary fill has the color of its text. A ring outside a filled button stays ink.
- Hover changes the background to `muted`, or thickens an underline. Nothing is only there on hover.
- Contrast: see [color.md](color.md).
- Real elements: a link goes somewhere, a button does something. A tick is `role="checkbox"` or an input. One `h1` on each page.
- A dialog or sheet keeps the focus inside, closes with Escape, and gives the focus back to what opened it.
- What appears by itself is `role="status"`. An error is `role="alert"`.
- Never block zoom. Text in a field is at least 16px, or an iPhone zooms in.
- `min-h-*`, not `h-*`, on everything with text.
