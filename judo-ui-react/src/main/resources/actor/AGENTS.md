# actor templates — root files of the generated React app

Handlebars templates for the root files of one generated actor frontend. The generated app has no global installer: `setup-node-env.sh.hbs` (NVM through `curl | bash`) was removed
with its `ui-react.yaml` entry, and unmodified tracked copies are deleted on regeneration (itest `CRUDActionsTest`; change `project-local-toolchain`).

| File | Purpose |
|---|---|
| `.editorconfig` | Copied verbatim. Editor defaults of generated app: UTF-8, two-space indent, `lf` line ends, final newline, no trailing whitespace. |
| `.npmrc` | Copied verbatim. pnpm settings: `auto-install-peers=true`; `@babel/*` and `esbuild` hoisted publicly. |
| `.nvmrc.hbs` | Pins Node version of generated app: `v{{ nodeVersion }}`. Rendered by `ActorToolchainTemplatesTest`. |
| `README.md.hbs` | Generated app README. Setup via project-local `pnpmw` (`./pnpmw -C <path to this module> …` from fullstack project root); names `{{ pnpmVersion }}`/`{{ nodeVersion }}` for other setups. Every command written as `pnpmw …`. No `curl`/`nvm install`/`npm i -g`. Pinned by `ActorToolchainTemplatesTest`. See change: project-local-toolchain |
| `biome.json.hbs` | Biome config: formatter on (two spaces, 120 columns, single quotes, trailing commas), `organizeImports` on. Linter block comes from partial `actor/biome.json.linter.fragment.hbs`. `$schema` points into `node_modules`. |
| `biome.json.linter.fragment.hbs` | Body of `linter` object in `biome.json.hbs`: `"enabled": false`. Override to turn linting on; content must be JSON members without outer braces. |
| `gitattributes` | Copied verbatim as `.gitattributes`. Forces `lf` line ends on all text files. |
| `gitignore` | Copied verbatim as `.gitignore`. Ignores logs, `node_modules`, `dist`, `*.local`, IDE files, and generated defaults `*.tsx.default`, `*.ts.default`. |
| `index.html.hbs` | Vite entry page: `<div id="root">` plus module script `/src/main.tsx`. Title from `getAppTitle`, description from model and actor name. `<base href="/">`; links favicon and `manifest.json`. |
| `package.json.dependencies.extra.fragment.hbs` | Empty extension point for project runtime dependencies. Included before `package.json.dependencies.fragment.hbs`, so every added entry, also the last, needs a trailing comma. |
| `package.json.dependencies.fragment.hbs` | Runtime dependencies of generated app, exact versions (React 19, MUI 7, MUI X 8, pandino, axios, i18next, `oidc-client-ts`). Names of data grid and date pickers get the licence plan suffix, `@mui/x-tree-view` does not; `@mui/x-license` only with `isMUILicensed`. Last entry has no trailing comma. |
| `package.json.dev-dependencies.extra.fragment.hbs` | Empty extension point for project dev dependencies. Included before `package.json.dev-dependencies.fragment.hbs`, so every added entry, also the last, needs a trailing comma. |
| `package.json.dev-dependencies.fragment.hbs` | Build and test tools of generated app: Biome, TypeScript, `@typescript/native-preview` (`tsgo`, version `latest`), `vite` aliased to `rolldown-vite`, `vitest`, `lightningcss`, type packages. Last entry has no trailing comma. |
| `package.json.hbs` | Assembles `package.json` from `scripts`, `dependencies`, `dev-dependencies` partials, each with an `.extra` partial in front. Name from `npmPackageName`, version from `appVersion`. ES module. `pnpm.supportedArchitectures` limited to current platform. |
| `package.json.scripts.extra.fragment.hbs` | Empty extension point for project npm scripts. Included before `package.json.scripts.fragment.hbs`, so every added entry, also the last, needs a trailing comma. |
| `package.json.scripts.fragment.hbs` | Scripts of generated app: `dev`, `build` (`tsgo && vite build`), `build:reckless` (no type check), `preview`, `test`, `test:dev`, `coverage`, `format` (Biome). Last entry has no trailing comma. |
| `sync-translations.py.hbs` | `sync_translation_files(source, target)` in `public/i18n`: adds keys new in the default file, drops keys gone from it, keeps existing translations. Covers `system_hu-HU`, `system_en-US` and the application file of `getDefaultLanguage`. Run from app root; paths are relative. |
| `tsconfig.json` | Copied verbatim. Strict type check of `src` only, no emit, bundler resolution, `react-jsx`. Path alias `~/*` → `./src/*`; keep equal to alias in `vite.config.ts.hbs`. References `tsconfig.node.json`. |
| `tsconfig.node.json` | Copied verbatim. Composite TypeScript project for `vite.config.ts` alone, referenced by `tsconfig.json`. |
| `vite.config.ts.hbs` | Vite build: relative `base`, alias `~` → `src`, `lightningcss` with custom media drafts, React plugin. `advancedChunks` splits antlr4ng, pandino, i18next, react, router and MUI packages into own bundles. Alias must match `tsconfig.json`. |
