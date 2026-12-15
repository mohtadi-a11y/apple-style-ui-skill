---
name: apple-style-ui
description: Redesign or build a web app so it looks and feels like an Apple app (iOS Settings grouped lists, large titles, floating glass tab bar, segmented controls, switches, Mac-style sidebar), following Apple's Human Interface Guidelines, with one customer brand colour as the tint. Use when asked to make an app or page "feel like Apple/iOS/iPhone", restyle a settings or admin area as iPhone Settings, add a bottom tab bar or sidebar, fix a mobile web app that feels clunky or whose buttons "don't respond", or review a UI for HIG alignment. Includes a drop-in stylesheet, a tap-feedback script, a demo page and the pitfalls hit while doing this for real.
---

# Apple-style UI for web apps

Distilled from redesigning a real Flask accounting app (phone WebView + desktop) into
an Apple-feeling product, including everything that went wrong. The assets are
tested: open `assets/demo.html` to see every component in light and dark.

## 0. The rule that matters most: keep it SHORT

The first pass here was beautiful and over-explained: intro paragraphs, hint lines
under every field, long footers. The owner's reaction: *"stop making me scroll so
much... don't overengineer... constant explanations... very simple to use."*
Apple's own apps are terse. So:

- A page is a title and the controls. **No intro paragraphs, subtitles or "how this works" text.**
- Label + value. One short footer line only where a setting's effect is not obvious.
- Rarely used or advanced parts go in a closed `<details class="group fold">`.
- If a screen needs a scroll to reach its primary action, cut something first.
- Counts and states go on the right of a row (value, badge), not in sentences.

Do the short version first; add words only when a real person gets stuck.

## 1. What Apple actually asks for (HIG)

Apple's pages are JavaScript-rendered, so plain fetches return only a title. The same
content is available as JSON: `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<page>.json`
(pages used: `lists-and-tables`, `settings`, `tab-bars`; also worth reading: `typography`, `color`, `toolbars`, `sidebars`).
Findings that shaped the design (details and sources in `references/hig-notes.md`):

- **Lists:** prefer text rows; inset-grouped style for settings; short row text; a **disclosure indicator (chevron) only for a row that drills into another page**; use info buttons only to show more info, not to navigate.
- **Settings:** choose good defaults and minimise the number of settings; put a setting where it takes effect (task-specific options in the task); do not duplicate system-level options.
- **Tab bars:** navigation between sections only, **not actions** (an action belongs in a toolbar/own button); fewest tabs; a label on every tab; badges only for critical new info; avoid overflow into "More".
- **Liquid Glass (iOS 26):** controls form a floating layer above content; use it for top-level navigation (tab bar, sidebar), sparingly, and keep text >= 4.5:1 contrast over it.

## 2. Build it

1. Copy `assets/apple.css` and `assets/tap-feedback.js` into the project; load the CSS **after** the base stylesheet (it overrides by coming later) and the JS at the end of `<body>` (no inline handlers, so strict CSP is fine).
2. Set the three brand variables: `--accent` (fills), `--on-accent` (text on a fill), `--accent-ink` (accent as text/links). Derive them from one brand colour by shifting lightness until each reaches 4.5:1 on its background. **Neutrals stay Apple's** (dark mode is `#000` ground / `#1c1c1e` sections); the brand is only the tint. Tinting dark backgrounds with the brand was tried and removed.
3. Use the markup in `references/markup-patterns.md` (grouped list, field row, switch, segmented control, tab bar, sidebar, profile card, back link).
4. **Settings pattern:** the root is a short list (icon tile + label + current value + chevron, grouped by purpose, a red count badge for "N things to do"); each row opens its own page (`?show=<section>`, a back link at the top); saving redirects back to that section's page; slow lookups (calling an external API) run only on the page that needs them so the list opens instantly.
5. **Navigation:** phone = floating glass tab bar (3-5 places) + a **separate round action button** for the primary "add"; desktop (>= 900px) = Mac-style sidebar with small grey section labels and a filled selected row. Everything the tab bar cannot hold goes in a "More"/account list that must be kept in step with the sidebar.
6. **Forms:** rows with label left and value right-aligned; stacked (label above) only for long values like URLs/keys; switches for on/off; selects for choices; one primary capsule button per form.

## 3. Pitfalls hit in practice (each cost real time)

- **Dead-looking taps.** The Apple look sets `-webkit-tap-highlight-color: transparent`, so a tap shows nothing until the next page arrives; on a slow server that reads as "the button doesn't work" and people re-tap, restarting the load. Fix is `tap-feedback.js` + the `:active` rules in the CSS: light the tab instantly, progress bar, dim the page, ignore a second tap on the same link. Always pair "no tap highlight" with pressed states.
- **Android 15+ is edge-to-edge.** The WebView draws under the system bars, and older WebViews report `env(safe-area-inset-*)` as 0, so the system navigation bar can cover a bottom tab bar and swallow its taps. In a Capacitor shell set `android.adjustMarginsForEdgeToEdge: "auto"` and colour the bars to the page. Also always `viewport-fit=cover` plus `--safe-*` variables.
- **A fixed bottom bar needs bottom padding on the page** (`.has-tabbar`), including the home-gesture inset, or the last row sits behind it.
- **`data-confirm` on a submit *button* is not read by code that only reads the form's.** Twelve destructive buttons acted without asking. Read `event.submitter` first (done in `tap-feedback.js`).
- **iOS zooms the page when a focused input is under 16px.** Keep inputs >= 16px on phones.
- **The `›` character as a chevron renders unevenly** across fonts: draw it with borders (done).
- **Contrast:** Apple's light secondary grey (#8e8e93) fails 4.5:1; use the darker greys in the CSS. White glyphs on Apple's pastel tile colours fail too; use the deeper tile colours.
- **No bounce easing** (a design-lint rule); use ease-out for the switch knob and pushed pages. Honour `prefers-reduced-motion`.
- **Sections that are `hidden` between two cards** can leave neighbours touching; space sections with `margin-bottom` on the section, not `+` adjacency.
- **`<summary>` markers and native `<select>`/`<input type=date>`** need resetting (`list-style: none`, `appearance: none`) and look different per browser; test in the real target (phone WebView), not only desktop.
- **Auto-submitting a `<select>`** needs a delegated `change` listener, not an inline `onchange` (CSP). Included as `select[data-autosubmit]`.
- **Two ways of writing the same text break tests.** Simplifying copy broke ~15 tests that asserted old wording. Update the test to assert the *behaviour* (a field exists, a row shows) rather than deleting it, and keep the suite green before moving on.
- **Don't fix a pretty-but-slow app only with CSS.** Measure first: an import that took 0.3s on every request (settings library) and an extra uncached image request per page mattered more than any style.

## 4. Verify before calling it done

1. **Look at it** at 375x812 in light **and** dark, and at desktop width. (`resize_window` preset mobile + colorScheme; or the demo page.) Screenshots can fail when the app window is minimised: fall back to `get_page_text` and scripted checks.
2. **No sideways scroll:** on each page, `document.documentElement.scrollWidth === innerWidth`, and no element outside a scroll container has `getBoundingClientRect().right > innerWidth + 1`.
3. **Tap targets** are >= 44px; text meets 4.5:1 (check the brand-derived ink on both `--plane` and `--surface`).
4. **Exercise it:** tap a tab and confirm it lights before navigation (record state in a `pagehide` handler, read it after reload); confirm a destructive button asks and Cancel stops it.
5. Run the design linter if available (`impeccable detect --json <files>`: it flagged bounce easing here) and the project's test suite.
6. Re-read the page and delete a sentence.

## 5. Files

- `assets/apple.css` - tokens, grouped lists, rows, forms, switch, segmented, glass tab bar + add button, sidebar, progress bar, motion.
- `assets/tap-feedback.js` - instant tap response, double-tap guard, button-level confirm, auto-submit selects.
- `assets/demo.html` - every component on one page (serve it: `py -m http.server`).
- `references/markup-patterns.md` - copy-paste HTML for each pattern.
- `references/hig-notes.md` - what Apple's guidelines say, with sources.
