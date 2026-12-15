# apple-style-ui

A [Claude Code](https://claude.com/claude-code) skill for building web apps that look and feel like Apple apps:
iOS-Settings grouped lists, large titles, a floating glass tab bar, segmented controls, switches and a Mac-style
sidebar, following Apple's Human Interface Guidelines, with one customer brand colour as the tint.

It was written from a real redesign (a Flask accounting app used mostly on Android phones), including the problems hit
along the way: buttons that looked dead after the tap highlight was removed, system bars covering a tab bar on
Android 15, confirm prompts that never appeared, and pages that over-explained themselves.

## Install

Copy the skill folder into a project (or your user skills folder):

```bash
cp -r skills/apple-style-ui /path/to/your/project/.claude/skills/
# or, for every project:
cp -r skills/apple-style-ui ~/.claude/skills/
```

Claude Code then loads it when you ask for an Apple/iOS-style interface, an iPhone-Settings-style settings page,
a bottom tab bar, or a review of a mobile UI.

## What is inside

| File | Purpose |
|---|---|
| `skills/apple-style-ui/SKILL.md` | The skill: rules, build steps, pitfalls, verification checklist |
| `skills/apple-style-ui/assets/apple.css` | Drop-in stylesheet, driven by `--accent`, `--on-accent`, `--accent-ink` |
| `skills/apple-style-ui/assets/tap-feedback.js` | Instant tap response, double-tap guard, button-level confirm prompts |
| `skills/apple-style-ui/assets/demo.html` | Every component on one page (light, dark, phone, desktop) |
| `skills/apple-style-ui/references/markup-patterns.md` | Copy-paste HTML for each pattern |
| `skills/apple-style-ui/references/hig-notes.md` | What Apple's guidelines say, with sources |

Try the demo: `cd skills/apple-style-ui/assets && python -m http.server 5099`, then open `http://127.0.0.1:5099/demo.html`.

## Principle

Keep it short. Apple's apps are terse; no intro paragraphs, no explanatory text under every field. See the skill's section 0.
