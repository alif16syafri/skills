# Components

The markup uses the classes of `starter.css`. All parts take 16px text and 8px corners unless it says otherwise.

Contents: buttons, fields, choices, lists and lines, key card, status, sheet, dialog and delete, toast, calendar, empty, loading, errors, menu, tour.

## Buttons

Base: `inline-flex items-center justify-center gap-2 rounded-md text-center font-semibold transition-colors`, icon `size-5 shrink-0`.

| Kind | Classes on top | When |
|---|---|---|
| Filled | `min-h-12 px-4 py-2 bg-primary text-on-primary hover:bg-primary/90` | The one main action of the view |
| Outline | `min-h-12 px-4 py-2 border border-field-line bg-surface hover:bg-muted` | All other actions with weight |
| Ghost | `min-h-12 px-4 py-2 hover:bg-muted` | Quiet: sign out, skip |
| Link | `min-h-11 px-2 underline underline-offset-4 hover:decoration-2` | A way to more, in or below text. In ink, not in primary |
| Icon | `grid size-11 place-items-center rounded-md hover:bg-muted` | Back, close, more |

- Full width in a card, a dialog and the sticky bar. As wide as its words in a header.
- Below each other: filled first, 12px between them.
- While it works: the words change ("Saving…"), `aria-disabled="true"`, 70% opacity. It keeps its width and focus, and ignores more taps. No spinner.
- Never `disabled` because something is missing.
- A delete button is a normal button. Red is for errors, so an error stays easy to see.

## Fields

```html
<div class="flex flex-col gap-1.5">
  <label for="title" class="font-semibold">Title</label>
  <input id="title" placeholder="For example, Dune" aria-invalid="true" aria-describedby="title-error"
    class="min-h-12 w-full min-w-0 rounded-md border border-field-line bg-surface px-3 text-base placeholder:text-ink-soft aria-invalid:border-2 aria-invalid:border-danger">
  <p id="title-error" class="flex items-start gap-1.5 text-danger">
    <svg class="h-lh w-4 shrink-0" aria-hidden="true">…circle-alert…</svg>Enter a title first.
  </p>
</div>
```

- The label is always there. A placeholder is only an example. Mark what is optional, not what is needed.
- Hint: `text-sm text-ink-soft` below the field.
- Set `inputmode`, `autocomplete` and `enterkeyhint`. `autofocus` only on a page with one field.
- **The main number** of a form: one box with `p-1.5` and `border-field-line`, at the left the unit as a button on `muted`, at the right the input with `text-number text-right`. The ring is on the box (`focus-within:outline-3`).
- **Choice from a list:** a button that looks like a field, with a chevron down. It opens a sheet, not a native select.

## Choices

**Segments:** 2 to 4 short choices, one is always on. A visible label stands above it, as for a field.

```html
<div role="group" aria-label="Appearance" class="flex flex-wrap overflow-hidden rounded-md border border-field-line bg-surface">
  <button type="button" aria-pressed="true" class="min-h-11 min-w-min flex-1 px-2 font-semibold hover:bg-muted aria-pressed:bg-ink aria-pressed:text-page focus-visible:-outline-offset-4">System</button>
  <button type="button" aria-pressed="false" class="…the same…">Light</button>
</div>
```

**Chip:** on or off, for a filter or a shortcut. `inline-flex min-h-11 items-center gap-1.5 rounded-md border px-3 font-semibold`. Off: `border-field-line bg-surface text-ink-soft hover:bg-muted`. On: `border-primary bg-muted inset-ring inset-ring-primary` and a check of 16px in primary. Not a round pill.

**Tick:** the whole row is the target.

```html
<button type="button" role="checkbox" aria-checked="true" class="group flex min-h-11 w-full items-center gap-3 rounded-md text-left hover:bg-muted">
  <span aria-hidden="true" class="grid size-6 shrink-0 place-items-center rounded-md border-2 border-field-line transition-colors duration-150 group-aria-checked:border-primary group-aria-checked:bg-primary group-aria-checked:text-on-primary">
    <svg class="size-4 scale-50 opacity-0 transition duration-150 group-aria-checked:scale-100 group-aria-checked:opacity-100 motion-reduce:transition-none">…check…</svg>
  </span>
  <span class="min-w-0 wrap-anywhere">Finished</span>
</button>
```

**A tick in a list of things to do.** When a row can also be opened, it has two targets next to each other: the tick on the left, 44px wide and as high as the row, and a link over the rest. When there is nothing to open, the whole row is the tick, as above. A done row keeps its words and its place: only the tick changes. A row without a tick in the same list keeps the room of the tick empty. The link part has a chevron, because the row does two things.

```html
<li class="flex items-stretch">
  <button type="button" role="checkbox" aria-checked="false" aria-label="Dune, finished" class="group -ml-2.5 grid w-11 shrink-0 place-items-center rounded-md hover:bg-muted">…the square of 24px…</button>
  <a href="…" class="flex min-h-14 min-w-0 flex-1 items-center gap-3 rounded-md py-2.5 pl-1 hover:bg-muted">…name, note, value…</a>
</li>
```

**Switch:** a setting that works at once. The whole line has `role="switch"`. Track 48 by 28px, round, 2px border. Knob 20px. Off: `border-field-line` and a `field-line` knob. On: `border-primary bg-primary`, knob `on-primary`.

## Lists and lines

Two kinds of rows, both open on the page or in a card, with `divide-y divide-dashed`.

**Row of a list.** Tile or avatar of 36px, name, note below it, value on the right. At least 56px high.

```html
<ul class="divide-y divide-dashed">
  <li>
    <a href="…" class="flex min-h-14 items-center gap-3 rounded-md py-2.5 hover:bg-muted wide:-mx-3 wide:px-3 wide:aria-[current=page]:bg-primary-soft focus-visible:-outline-offset-3">
      <span aria-hidden="true" class="grid size-9 shrink-0 place-items-center rounded-md bg-muted"><svg class="size-5">…book…</svg></span>
      <span class="flex min-w-0 flex-1 flex-wrap items-center gap-x-3">
        <span class="row-text">
          <span class="block font-semibold">Dune</span>
          <span class="block text-sm text-ink-soft">Lent to Mia, 12 Nov</span>
        </span>
        <span class="ml-auto font-semibold whitespace-nowrap">412 pages</span>
      </span>
    </a>
  </li>
</ul>
```

- Group a long list by day or kind. The heading is 16px, weight 600, `ink-soft`, right above its rows.
- What the values on the right mean stands once, above the first row, in small text. Not in each row.
- The whole row is the target. A chevron right (20px, `ink-soft`) only when the row has no other sign that it opens.
- A row has at most one action of its own. More are in the detail.
- 20 rows, then an outline button "Show more". No endless scroll.

**Line for a setting or an answer.** `flex min-h-14 w-full items-center gap-3 py-2.5 text-left hover:bg-muted`. The words on the left, what is set now on the right in weight 600, then a chevron. In a form these stand together on one surface with `rounded-md px-4`: the question in `ink-soft`, the answer in ink. It starts with the most likely answer, so people only change what is different.

## Key card

One on a page, for its most important number or its next step.

```html
<section class="rounded-md bg-surface px-4 pt-5 pb-6 sm:px-6">
  <h2 class="font-semibold">You read this week</h2>
  <p class="text-number whitespace-nowrap tracking-tight">184 pages</p>
  <p class="text-sm text-ink-soft">26 more than last week</p>
  <div class="mt-4 flex flex-wrap gap-2">…one outline button and one link…</div>
</section>
```

- What the number means stands above it, not below.
- Parts inside are separated by a 2px dashed line with 20px around it.
- A brand may give this card, and only this card, one motif: a cut edge, a strip of 6px on top, a stamp when all is done.
- A short list may be the key card of a home page, with a title of 20px on top.

## Status

An icon of 16 or 20px and words, both in the status color, weight 600 when it leads. "→ Lent out", "✓ Back". No colored pills or badges with only a dot. When all is fine, say it once in `ink-soft`.

Progress: a bar of 8px, `bg-muted` with `bg-primary`, 8px corners, and the numbers in words next to it.

## Sheet

Slides up on a phone. From 640px it is a dialog in the middle, at most 448px wide and 80% of the height.

```html
<dialog aria-labelledby="sheet-title" class="mx-auto mt-auto mb-0 max-h-[calc(100dvh-32px)] w-full max-w-lg flex-col rounded-t-md bg-surface text-ink outline-none backdrop:bg-[rgb(0_0_0/0.5)] open:flex sm:my-auto sm:max-h-[80dvh] sm:max-w-md sm:rounded-md">
  <span aria-hidden="true" class="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-field-line sm:hidden"></span>
  <div class="flex items-center gap-2 py-2 pr-2 pl-4">
    <h2 id="sheet-title" class="min-w-0 flex-1 text-title">Add</h2>
    <button type="button" aria-label="Close" class="grid size-11 place-items-center rounded-md hover:bg-muted"><svg class="size-5">…x…</svg></button>
  </div>
  <ul class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
    <li><a href="…" class="flex min-h-14 items-center gap-4 rounded-md px-3 py-2 font-semibold hover:bg-muted"><svg class="size-6">…book-plus…</svg>Add book</a></li>
  </ul>
</dialog>
```

- Closes by pulling down, a tap outside, Escape, the × and the back button of the phone. For pulling: a library such as Vaul.
- An option list: 48px rows, the chosen one has a check on the right in primary. A tap chooses and closes. No Save button.
- Two steps stay in the same sheet, with a back arrow on the left of the title.
- A list that people search keeps its height while it gets shorter.

## Dialog and delete

`<dialog>` in the middle, `w-[calc(100%-2rem)] max-w-md rounded-md bg-surface p-4`, the same dark layer. Title of 20px with the question, one short text, then the buttons below each other at full width.

- Every delete asks, also when it can be undone. The title has the name: "Delete Dune?" The text says what goes with it and whether it can come back.
- Filled on top: "Delete book". Outline below: "Cancel". The focus starts on Cancel, so Enter does nothing by accident.
- When people would lose what they typed, turn it around: "Keep editing" is filled, "Discard" is the outline. Ask only when something changed.
- A tap outside does not close it. Escape and Back mean Cancel.
- It stays open while it works and shows its own error.
- After a delete: go to the list and show a toast with Undo. The same undo is also on a page, such as a list of deleted things.
- From a sheet: close the sheet first.

## Toast

`flex min-h-13 items-center gap-2 rounded-md bg-ink py-1 pr-1 pl-3 text-page`, at most 480px wide, in the middle, 12px above the bar at the bottom. A check of 20px, the words in weight 600, a second line in small text, and at most one underlined action of 44px.

- One at a time. A new one takes the place of the old one.
- 2 seconds, also with an action. It waits while a finger, the mouse or the keyboard is on it.
- So nothing depends on it: the action is also on a page. If it is not, do not put it in a toast.
- `role="status"`. Sonner works. Keep it in one file.

## Calendar

Our own, in a sheet, the same on every phone. Chips on top for Today and Yesterday, or what fits the app.

- Month and year in the middle, weight 600, with an icon button on both sides.
- Seven columns, each day at least 44px high. Always six rows, so the arrows do not move. The week starts on the day that is usual in the country.
- Chosen: primary fill, bold, with a small check below the number. Today: a `field-line` border and a dot of 6px in primary. Never only color.
- One tap chooses and closes.
- Keys: arrows for days and weeks, Home and End, Page Up and Down for months. `role="grid"`, one day with `tabindex="0"`, the full date as `aria-label`.
- No month before or after: the arrow is `invisible`, and its place stays. If it had the focus, the other arrow gets it.

**A history of many days** only shows, so it has no targets. The same month grid, as wide as its part, with days 36px high and gaps of 4px. Above it stand the title, the month between its two arrows on the right, and one sentence with the result: "Read on 28 of 30 days". A day that is not over yet does not count. For a screen reader the grid is one image with that sentence.

- Done: `bg-primary-soft text-primary font-semibold`. Not a `primary` fill: a wall of it hides the one filled button.
- Missed: no fill, the number in `ink-soft`, with a dashed `field-line` border. Not red.
- Today: a `field-line` border. Later days: only the number in `ink-soft`.
- A legend of small text when there are more than two looks.

## Empty

The key card with a title ("No books here yet"), one sentence in `ink-soft`, and the filled button. No large picture. An empty filter has "Show all" as an outline button. For someone who may not add anything, there is no button.

## Loading

- Nothing for 0.2s, then a skeleton for at least 0.4s. What was read before shows at once.
- The skeleton has the real title, back button and tabs. Shapes in `line` color, 8px corners, as high as the text that they stand for. A card stays a surface, a field an empty field.
- Three rows, not a full screen. Different widths, such as 112, 160 and 128px.
- It breathes from 100% to 55% in 1.2s: `motion-safe:animate-breathe`.
- `aria-hidden="true"` on the shapes, and one `role="status"` with "Loading…".

```html
<div aria-hidden="true" class="flex items-center gap-3 py-2.5">
  <span class="size-9 rounded-md bg-line motion-safe:animate-breathe"></span>
  <span class="flex-1">
    <span class="flex h-lh w-40 items-center"><span class="h-[0.7em] w-full rounded-md bg-line motion-safe:animate-breathe"></span></span>
    <span class="flex h-lh w-28 items-center text-sm"><span class="h-[0.7em] w-full rounded-md bg-line motion-safe:animate-breathe"></span></span>
  </span>
</div>
```

## Errors

| Where | What |
|---|---|
| A field | Below it, after Save or when it is left. Icon, danger color, what to do. Focus goes to the first one |
| A save | Above the buttons, `role="alert"`. What was typed stays |
| A part of a page | In its place: a card with a title, one sentence and "Try again" |
| A whole page | The same card, with a way home |
| Offline | An ink bar on top that stays: what still works, and "Try again". Never reload by itself |
| Undo did not work | On the page, not in a second toast |

## Menu

Three dots at the right of the top bar, for 2 to 5 less common actions. `rounded-md border bg-surface p-1 shadow-floating`, rows of 44px. Delete is last. Closes with Escape and when the focus leaves.

## Tour of the first visit

For what people cannot see themselves. 1 to 3 marks on a page, each once.

- One element stays in the light, 6px larger than itself, with a 2px light ring. The rest is dark, black at about 65%.
- A surface card 14px below or above it, with an arrow: at most 358px wide, 16px padding, a title of 20px, at most 2 lines of text. Below: "1 of 3" in small text, a ghost "Skip" and a filled "Next". The last one says "OK".
- A tap in the light does what the element always does, and ends the tour of that page. If that would save or send something, the tap only ends the tour.
- Escape and Back end it. A tap in the dark does nothing. Skip turns it off on every page.
- It waits for another visit when there is an error, a sheet, or something that needs an answer.
- Remember each mark by itself on the device. The settings have "Show the tour again".
- `role="dialog"`, the focus moves to the card.
