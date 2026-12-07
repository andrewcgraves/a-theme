# a-theme

Shared design tokens, CSS and assets for andrewcgraves.com, Sparks Effect and Civic Scanner. See
README.md for what each file is and how the apps use it.

## Rules

- Use **pnpm** and the scripts in `package.json`.
- Tokens live in `src/tokens.ts`; hand-written CSS lives in `css/`. Never edit `dist/` by hand:
  run `pnpm build` and commit the rebuilt `dist/` with the change.
- Coral is for focus, selection, rules, icons and fills under ink text. Never white text on solid
  coral or coral body text on white: both are 3.4:1. The tests enforce this for the recipes.
- Only add assets that are Andrew's own or whose licence allows it, and say which in the PR.
- Never create or push tags. Andrew tags releases himself.

## Before pushing

Run, in order, and fix any failure:

1. `pnpm format:check`
2. `pnpm typecheck`
3. `pnpm test`
4. `pnpm check:dist`

## Branch naming

`<type>/<3-5 word kebab-case description>`, where type is `feature`, `chore` or `fix`.
