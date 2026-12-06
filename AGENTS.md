# Instructions for AI coding tools

This repo is a small design system plus screens built from it. Read
`docs/components.md` before building or changing any UI. It lists every
component, its props, its states, when to use it and when not to.

## Rules

1. Screens are built only from components exported by `components/index.ts`.
   Do not write new one off UI inside a screen (no hand made buttons, cards,
   checkboxes, badges or steps). If something is missing, stop and say which
   component is needed.
2. Styles use tokens from `tokens/tokens.css` only. Use semantic tokens
   (`--color-*`, `--space-*`, `--text-*`, `--radius-*`, `--size-*`). Never
   use raw hex, rgb or px values, and never the primitives (`--gray-*`,
   `--blue-*`, `--purple-*`).
3. A screen's own CSS is for layout and text styles only (flex, grid, gaps,
   widths, padding, heading and paragraph type). The text style table in
   `docs/components.md` lists which tokens to use.
4. Do not add animation in screens. Components already animate.
5. Every component has a story in `stories/` showing each state. When you add
   or change a component, update its story and its entry in
   `docs/components.md`.
6. Icons come from Hugeicons (`@hugeicons/react` and
   `@hugeicons/core-free-icons`), 16px or 20px, `strokeWidth={2}`.
7. UI copy is sentence case with no colons, semicolons, hyphens or dashes.
   Use short sentences with full stops or commas. Clock times keep their
   colon.
8. Never disable the main action to show that an answer is missing. Let it be
   pressed and show the problem with `OptionGroup`'s `error`.

## Check your work

```
npm run check:tokens   # no raw values in components or screens
npm run build          # type check and build
npm run storybook      # see components and states
```
