# Meteor

High-level repo guide for orientation. Stay at this level first; read package-local docs only when working in that area.

## Repo layout

- `packages/` — reusable Meteor packages

## Main packages

- `packages/admin-sdk` — Contena Administration SDK
- `packages/component-library` — Vue 3 component library
- `packages/tokens` — design tokens pipeline and outputs
- `packages/icon-kit` — icon assets and tooling
- `packages/stylelint-plugin-meteor` — stylelint rules for Meteor token usage
- `packages/prettier-config` — shared Prettier config

## Notes

- This is a `pnpm` workspace with Turborepo (`pnpm-workspace.yaml`, `turbo.json`).
- Prefer source files over generated output.
- Usually ignore: `dist/`, `build/`, `es/`, `umd/`, `coverage/`, `.nuxt/`, `.output/`, `storybook-static/`, `node_modules/`, `.turbo/`.
