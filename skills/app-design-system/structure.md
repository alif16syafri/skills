# Structure

The markup uses the classes of `starter.css`. `<svg …>` stands for a Lucide icon.

## Page levels

| Level | What | Top | Bottom |
|---|---|---|---|
| 1 | The two or three main places: a list, the settings | App name, or the page title. No back. Scrolls away on the home page | Floating bar and + |
| 2 | One thing, such as a shelf | Back and actions, then the whole name, then 2 or 3 tabs. Stays | Bar with the main action |
| 3 | A detail or a form | Back and a short title on one line. Stays | For a form: bar with Save |

- Each page and each tab has its own address, so Back and sharing work. Back on the screen goes one level up.
- Two or three places in the floating bar. A level 2 page has no floating bar: its bottom belongs to its main action.
- One `h1` on each page: the page title. On a home page with the app name on top, the first title on the page is the `h1`, also when it stands in the key card.
- Order on a page: what needs an answer, the key card, the list, then lines to less common things.
- Never two things that stay at the bottom.

```html
<body>
  <div class="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-(--page-end)">
    <header>…</header>
    <main class="flex flex-1 flex-col gap-8 pt-2">…groups…</main>
  </div>
</body>
```

A list of things on level 1 may be 672px wide on a wide screen (`wide:max-w-2xl`). Forms and text stay at 512px.

## Top bar

56px high, sticky, page color, title of 20px. A line comes below it only after content is under it. On a screen lower than 30em it scrolls away.

```html
<header class="-mx-4 flex min-h-(--bar) shrink-0 items-center gap-2 bg-page px-4 pt-[env(safe-area-inset-top)] z-20 roomy:sticky roomy:top-0">
  <a href="/shelves" aria-label="Back" class="-ml-2 grid size-11 shrink-0 place-items-center rounded-md hover:bg-muted">
    <svg class="size-5" aria-hidden="true">…arrow-left…</svg>
  </a>
  <h1 class="min-w-0 flex-1 truncate text-title">Add book</h1>
  <!-- At most two icon buttons. More go in a menu with three dots. -->
</header>
<!-- The line. The second strip covers it until the page scrolls. -->
<div aria-hidden="true" class="-mx-4 -mb-px hidden h-px shrink-0 bg-line top-(--bar) z-10 roomy:sticky roomy:block"></div>
<div aria-hidden="true" class="relative z-15 -mx-4 -mb-2 hidden h-2 shrink-0 bg-page roomy:block"></div>
```

**A long name that collapses.** For a page that people named themselves. The bar starts with only back and actions. The whole name is the `h1` below it, on as many lines as it needs. When it is out of sight, the bar shows it on one line, cut with an ellipsis, `aria-hidden`. It fades in and moves 8px in 0.2s. The bar keeps its height, so nothing jumps.

```js
new IntersectionObserver(([entry]) => {
  small.toggleAttribute('data-away', !entry.isIntersecting)
}, { rootMargin: `-${bar.offsetHeight}px 0px 0px` }).observe(title)
```

```html
<p aria-hidden="true" class="min-w-0 flex-1 translate-y-2 truncate text-title opacity-0 transition duration-200 ease-out data-away:translate-y-0 data-away:opacity-100 motion-reduce:transition-none">Books for the long summer trip</p>
```

## Tabs

For 2 or 3 parts of one thing. Not for choices in a form: those are segments. Below the name, sticky below the top bar.

```html
<nav aria-label="Parts of this shelf" class="z-20 -mx-4 flex flex-wrap border-b bg-page roomy:sticky roomy:top-(--bar)">
  <a href="…" aria-current="page" class="grid min-h-12 min-w-min flex-[1_1_40%] place-items-center border-b-3 border-transparent font-semibold text-ink-soft hover:text-ink aria-[current=page]:border-primary aria-[current=page]:text-ink">Books</a>
  <a href="…" class="…the same…">Lent out</a>
</nav>
```

- Content starts 24px below. The 3px line slides to the other tab in 0.2s.
- **Swipe**, with one finger on the content: the content and the line follow it, with the next tab 32px beside it. Let go after 35% of the width, or a flick faster than 0.4px per ms, and it opens. Otherwise it goes back in 0.2s.
- It is a swipe after 10px, and only when it goes 1.5 times more sideways than up or down. Leave the outer 24px to the back gesture of the phone. Fields, sliders and rows that scroll sideways keep the finger. With no tab on that side, the content gives a quarter.
- Set `touch-action: pan-y pinch-zoom` on the content. A mouse never swipes.

## Floating bar and + (phone, level 1)

```html
<nav aria-label="Main menu" data-slot="bottom-bar"
  class="mx-auto flex w-full max-w-lg items-center justify-between gap-2 px-4 pb-[max(16px,env(safe-area-inset-bottom))] floating:pointer-events-none floating:fixed floating:inset-x-0 floating:bottom-0 floating:z-20 floating:*:pointer-events-auto wide:hidden">
  <div class="flex rounded-[32px] bg-surface/92 p-[5px] shadow-floating backdrop-blur-[14px]">
    <a href="/shelves" aria-current="page"
      class="flex min-h-[calc(32px+1.25rem)] min-w-[92px] flex-col items-center justify-center rounded-[27px] px-3 text-sm text-ink-soft aria-[current=page]:bg-primary-soft aria-[current=page]:font-semibold aria-[current=page]:text-primary">
      <svg class="size-6 fill-current/25" aria-hidden="true">…library…</svg>Shelves
    </a>
    <a href="/settings" class="…the same…"><svg class="size-6" aria-hidden="true">…settings-2…</svg>Settings</a>
  </div>
  <button type="button" aria-label="Add" aria-haspopup="dialog"
    class="grid size-[62px] shrink-0 place-items-center rounded-full bg-primary text-on-primary shadow-floating">
    <svg class="size-6" aria-hidden="true">…plus…</svg>
  </button>
</nav>
```

- Three places: `min-w-[68px] px-1` instead of `min-w-[92px] px-3`, so the bar and the + fit at 320px. Each word then has at most 9 letters. More than three places do not fit: group them.
- Text at 200% on 320px: the bar wraps at the end of the page. Test it with your own words, and use `px-2` when they are long.
- The open place has a soft pill, a bold word and a tinted icon. The pill slides in 0.25s.
- One thing to add: + is a link to its page, without `aria-haspopup`. More: + is a button that opens a sheet with one line for each, and turns into × (45 degrees, 0.2s).
- The + is the filled button of its page. So the key card there has only outline buttons and links. An empty page is the exception.
- It moves away while people scroll down more than 8px. It comes back when they scroll up, at the end of the page, and when the keyboard reaches it. With reduced motion it stays.
- It is hidden while the keyboard of the phone is open. On a low or narrow screen it stands at the end of the page.
- It comes last in the page, after `main`.

## Sticky bar (level 2 and 3)

The last child of `main`. It has its own place, so the last row scrolls out from under it.

```html
<div class="z-10 -mx-4 mt-auto -mb-(--page-end) border-t bg-surface px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] roomy:sticky roomy:bottom-0 wide:rounded-t-md wide:border-x">
  <!-- Only for a form that adds up to something. -->
  <div class="-mx-4 -mt-3 mb-3 flex flex-wrap items-start justify-between gap-x-3 bg-ink px-4 py-2 font-semibold text-page">
    <p><span class="font-normal">Total</span> 412 pages</p>
    <p role="status">38 left to plan</p>
  </div>
  <div class="flex gap-2">
    <button type="submit" class="…outline button… flex-1">Save, add another</button>
    <button type="submit" class="…filled button… flex-1">Save</button>
  </div>
</div>
```

- The strip holds only the total and what is left. It turns `bg-danger text-on-danger` only after someone tried to save.
- It stays above the keyboard of the phone. Measure that with `visualViewport`.
- A toast comes 12px above this bar.

## Wide screen

From 64em by 30em (1024 by 480px). The same pages, words and components, with more of them at once. A tablet that stands up keeps the phone layout.

```html
<nav aria-label="Main menu" data-slot="side-nav"
  class="fixed inset-y-0 left-0 z-20 hidden w-56 flex-col gap-1 border-r bg-surface p-3 wide:flex">
  <a href="/" class="mb-3 flex min-h-11 items-center gap-2 px-3 text-[24px] font-bold tracking-tight text-primary">Shelfy</a>
  <a href="/shelves" aria-current="page" class="flex min-h-[46px] items-center gap-3 rounded-md px-3 text-ink-soft hover:bg-muted aria-[current=page]:bg-primary-soft aria-[current=page]:font-semibold aria-[current=page]:text-primary">
    <svg class="size-6" aria-hidden="true">…</svg>Shelves
  </a>
  <a href="/settings#account" class="mt-auto flex min-h-[52px] items-center gap-1.5 rounded-md pl-1.5 hover:bg-muted">
    <span aria-hidden="true" class="grid size-9 place-items-center rounded-full bg-muted text-[14px] font-semibold">NO</span>
    <span class="truncate">Noor</span>
  </a>
</nav>
```

- It goes from the top to the bottom of the window, on every page. There is no bar across the top. The app name is only here.
- On a level 1 page of one column, the + becomes a floating button with words at the bottom right: 16px from the edges, 56px high, round, `px-5`, `shadow-floating`. With a list and its detail side by side, there is no floating button: "Add" stands above the list.
- Everything that can be clicked changes under the mouse.

### A list and what it opens

Any page with a list of things that open becomes two parts, on level 1 and on level 2. The list stays, and the detail takes the place of the second tab.

```html
<div class="wide:mx-auto wide:grid wide:max-w-6xl wide:grid-cols-[minmax(0,1.15fr)_minmax(min(50%,25rem),1fr)]">
  <section aria-label="Books" class="min-w-0 px-4 wide:px-6">
    <!-- top bar: back, actions. Then the name. Then: -->
    <div class="flex flex-wrap items-center gap-x-3 gap-y-1 border-b pb-3">
      <h2 class="row-text text-title">Books</h2>
      <a href="…" class="…filled button…">Add book</a>
    </div>
    <!-- rows -->
  </section>
  <section aria-label="Dune" tabindex="-1" class="hidden px-6 outline-none wide:sticky wide:top-0 wide:block wide:h-dvh wide:overflow-y-auto wide:border-l">
    <!-- top bar with the title, key card, lines -->
  </section>
</div>
```

- Each part has its own top bar of 56px with a title. In the right part its line goes from edge to edge: `-mx-6 px-6` instead of `-mx-4 px-4`.
- The key card and the key number are in the right part. A total of the whole list is one line of 16px text above it.
- The list has one title. On level 1 that is the title in its top bar, and below it stands a row with the total on the left and "Add" on the right. On level 2 the top bar has back and actions, then the name, then the row of the markup above.
- "Edit" stands in the detail, next to what it changes or at its end. A button of 48px does not go in a bar of 56px: only icon buttons do.
- Both parts stand on the page color, with a 1px solid line between them. They are not cards.
- The right part is at least 400px wide and scrolls by itself. The list keeps its place and its filter.
- The open row has `bg-primary-soft` and `aria-current="page"`.
- "Add" in the list is the only filled button. "Edit" in the detail is an outline.
- Nothing open: the right part shows the summary, not "select an item".
- Focus goes to the right part when something opens, and back to the row when it closes.
- Each detail keeps the address that it has on a phone.

## Page, sheet, dialog or toast

| Use | For | Never |
|---|---|---|
| **Full page** | A form, typing numbers, choosing several things, details | |
| **Sheet** | One choice from a list, a date, 2 to 6 actions, sharing, a short explanation | A form of more than one field, a sheet from a sheet |
| **Dialog** | A question before something is lost | News, tips |
| **In place** | A line that renames or adds one thing, errors, offline, warnings | |
| **Toast** | What someone just did, with Undo | An error, or the only copy of something important |
