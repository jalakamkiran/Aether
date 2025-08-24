# Aether UI Kit ✨

Welcome to Aether — the no-fluff, high‑signal design system for Flutter.  
If it doesn’t help ship cleaner UI faster, it doesn’t belong here. Period.

## What is Aether? 🚀

Aether is a Flutter‑first, token‑driven UI kit built to be:
- Lightweight and reusable 🔁
- Accessible by default ♿️
- Consistent across apps 🎯
- Easy to test and theme 🧪🎨

Think: solid building blocks, not a kitchen sink.

## Why you should care 💡

- Tokenized theming (colors, spacing, typography, radii, elevation) — no hard-coded nonsense.
- Composable widgets (buttons, inputs, surfaces, etc.) that actually respect your theme.
- Example app to preview everything quickly.
- Golden tests to catch visual “oops” before they hit prod.

## Project Status 📦

- Scaffolding: in progress
- Tokens + ThemeExtension: planned
- First component (Button): planned
- Example app + goldens: planned
- Publish (0.x): after API stabilizes

Expect changes until 1.0. We’ll keep migration notes clean and clear.

## What Aether isn’t 🙅‍♂️

- A state management framework
- A plugin for platform APIs
- An excuse to pull in heavy dependencies

It’s a UI kit. Keep it pure, keep it sharp.

## Planned Structure 🗂️

- lib/
  - aether_ui_kit.dart (single public entry)
  - src/
    - theme/ (tokens, ThemeExtension, typography)
    - components/ (buttons, inputs, surfaces, etc.)
    - utils/ (accessibility, layout helpers)
- example/ (component gallery + manual QA)
- test/ (unit + golden)
- analysis_options.yaml, pubspec.yaml
- CHANGELOG.md, README.md, LICENSE
- .github/workflows/ci.yml

Public API lives behind aether_ui_kit.dart. Internals stay under src/. No leaks.

## How it’ll be used (once published) 📥

- Add to pubspec:
  - aether_ui_kit: ^0.x.y
- Import:
  - import 'package:aether_ui_kit/aether_ui_kit.dart';
- Add the ThemeExtension to ThemeData.extensions
- Use widgets like AButton, driven entirely by tokens

No color magic. No surprise sizes. Predictable, themeable, boring-in-a-good-way.

## Accessibility by default ♿️

- Minimum 48×48 tap targets
- Keyboard focus states
- Respects text scaling
- High-contrast friendly
- Semantics where it matters

Good looks + good behavior. Both or bust.

## Testing 🧪

- Unit tests for logic and token merging
- Golden tests for visuals (light/dark/hover/focus/disabled/pressed, multiple text scales)
- CI to run analyze/format/tests/goldens on every PR

If it’s not tested, it’s not done.

## Roadmap 🗺️

- v0.1.0: Tokens + ThemeExtension + Button (solid/outline/text) + example
- v0.2.x: Inputs, IconButton, Badge, Surfaces
- v0.3.x: Layout primitives, Elevation system, Focus/Hover polish
- v0.4.x: Docs site polish, theming guides, migration notes
- v1.0.0: API freeze, full docs, automated releases

Priorities may shift; quality won’t.

## Versioning 🔖

- 0.x = we move fast (with notes)
- 1.x = SemVer strictly enforced
  - MAJOR: breaking changes
  - MINOR: new features
  - PATCH: fixes/docs

Visual default changes that can break snapshots count as breaking. We won’t pretend otherwise.

## Contributing 🤝

- Keep PRs focused
- Follow lints, add tests, update docs
- Don’t export internals
- Update CHANGELOG and bump versions when needed

We’ll reject:
- Heavy dependencies without a compelling reason
- Hard-coded styles that bypass tokens
- Silent breaking changes

## License 📜

MIT (recommended) or Apache‑2.0.  
Don’t include assets/fonts you don’t have rights to. Seriously.

## Getting help 🆘

- Open an issue with steps, environment, and screenshots
- Note theme mode and text scaling for visual issues
- Propose migration shape if requesting API changes

***

Aether’s vibe: opinionated, tested, and fast to use.  
No drama, just great UI. Let’s build. ✨
