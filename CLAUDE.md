# CLAUDE.md

Scope: This file governs the entire repository.

## Project outline

**GitMonkey** - Chrome extension (Manifest V3) that automates tedious GitHub tasks.
Features are self-contained modules that match URL patterns and expose actions via the popup.

**Stack**: TypeScript, React (popup UI), Vite for bundling, Tailwind CSS
**Entry point**: `npm run dev` (watch mode), `npm run build` (production build to `dist/`)
**Load unpacked**: point Chrome at `dist/`

## Architecture

- `src/features/` - one file per feature, each exports a `Feature` object (name, description, urlPattern, execute)
- `src/popup/` - React popup app, auto-discovers features from registry
- `src/background/` - service worker, message passing between popup and content scripts
- `src/content/` - content script injected into GitHub pages, executes feature logic
- `src/utils/` - shared DOM helpers, polling, delay, messaging utilities
- `src/registry.ts` - central feature registry, URL pattern matching

## Adding a new feature

1. Create `src/features/my-feature.ts` exporting a `Feature`
2. Register it in `src/registry.ts`
3. That's it - popup auto-renders a button for matching URLs

## General rules

- Manage context effectively; compact often
- Run `npm run typecheck` before committing
- Run `npm run build` to verify the extension compiles cleanly

## Coding style

Write code that is concise, minimalistic, and maintainable:
- **Concise**: effective names, tight architecture, no bloat
- **Minimalistic**: KISS - no speculative features or premature abstractions
- **DRY**: don't repeat yourself; extract shared logic into utilities
- Always match the style of surrounding code

## When stuck

- Ask a clarifying question or propose a short plan
- Do not make large speculative changes without confirmation

## Documentation maintenance

Agents must keep `CLAUDE.md` and `.agents/*.md` up-to-date when making architectural changes (new packages, removed code, restructured directories).
- `CLAUDE.md`: super concise and universally applicable to the project
- `.agents/*.md`: concise layouts, build/test/verify commands, conventions per area; keep these **minimal**

