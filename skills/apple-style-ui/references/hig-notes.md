# Notes from Apple's Human Interface Guidelines

Read 2026-10-14. Text is paraphrased. Apple's site is JavaScript-rendered; fetch the
JSON behind a page instead: `https://developer.apple.com/tutorials/data/design/human-interface-guidelines/<slug>.json`.

## Lists and tables  (slug: `lists-and-tables`)
Source: https://developer.apple.com/design/human-interface-guidelines/lists-and-tables
- Rows suit text that people scan; use a collection instead for many images or very uneven items.
- Keep item text short to avoid truncation; when truncating, a middle ellipsis can keep both ends of a long string recognisable.
- Selection feedback: a navigation list keeps the selected row highlighted; a list of options shows a checkmark.
- Grouped style uses headers, footers and extra space to separate groups (the Settings look).
- iOS/iPadOS: a **disclosure indicator** means "drill in"; an **info button** only reveals more information and does not navigate. Avoid an index on a table that also has trailing controls.
- People must enter an edit mode before selecting rows to act on; allow reordering even if adding/removing is not allowed.

## Settings  (slug: `settings`)
Source: https://developer.apple.com/design/human-interface-guidelines/settings
- Choose defaults that serve most people, and minimise the number of settings.
- Do not make a setting for something you can detect.
- A setting that only affects one task lives in that task's screen; general, infrequent options live in a settings area.
- Do not duplicate system-wide options (accessibility, authentication) in your own settings.

## Tab bars  (slug: `tab-bars`)
Source: https://developer.apple.com/design/human-interface-guidelines/tab-bars
- Navigation between sections, **not actions** (actions go in a toolbar).
- Use the fewest tabs that work; avoid overflow into a "More" tab; do not hide or disable tabs.
- A label for every tab, single words where possible; filled symbols for consistency.
- A badge only for critical new or updated information.
- iOS: the bar floats above content on a Liquid Glass background; avoid label colours similar to the content layer's.

## Liquid Glass (iOS 26)
Third-party summaries (Apple's own page was not retrievable at the time):
https://letsdev.de/en/blog/ios-26-in-detail-liquid-glass-ui-between-usability-and-accessibility ,
https://developer.apple.com/design/whats-new
- Translucent material for the top-level navigation layer (tab bars, sidebars); use sparingly.
- Keep text legible over it (>= 4.5:1) and fall back to a solid background when Reduce Transparency is on.

## Type scale used (iOS defaults, Large size)
(From general knowledge of the iOS defaults - the Typography page could not be read when this was written, so verify the numbers against https://developer.apple.com/design/human-interface-guidelines/typography before relying on them.)

Large Title 34/41 regular(+bold in practice), Title 1 28, Title 2 22, Title 3 20, Headline 17 semibold, Body 17/22,
Callout 16, Subheadline 15, Footnote 13, Caption 12/11. Web has no SF licence: use the system stack
(`-apple-system, BlinkMacSystemFont, "SF Pro Text", ... , system-ui`).

## Caveats
- Apple's own greys and tile colours are chosen for large UI at default contrast; text-sized use needs the darker values in `apple.css`.
- iOS has no pixel-perfect web equivalent (blur, haptics, spring physics); aim for the structure and restraint, not a pixel clone.
