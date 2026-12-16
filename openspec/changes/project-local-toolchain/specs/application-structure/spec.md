## MODIFIED Requirements

### Requirement: Application Scaffolding

The generator SHALL produce a complete React SPA project structure for each `Application` model element.

The generated project SHALL include `package.json`, `vite.config.ts`, `tsconfig.json`, `biome.json`, `index.html`, `.nvmrc`, `.editorconfig`, `.gitignore`, and `.npmrc` configuration files.

The generated project SHALL include `src/main.tsx` as the React entry point with Pandino bootstrap, `src/App.tsx` as the root component with providers, and `src/routes.tsx` with route definitions for all pages.

The `package.json` name SHALL be derived from `appScope` and `appModelName` template parameters. The version SHALL come from `appVersion`.

The generated project SHALL NOT include a global tooling installer (`setup-node-env.sh`), and `package.json` SHALL NOT carry a `packageManager` field. `.nvmrc` SHALL contain `v` followed by the `nodeVersion` template parameter.

#### Scenario: Minimal application

- **WHEN** an `Application` model element exists with required fields (`actor`, `theme`, `modelName`)
- **THEN** the generator produces a buildable React project with all configuration files
- **AND** `src/routes.tsx` contains route definitions for all routable pages

#### Scenario: Custom branding

- **WHEN** `Application.title`, `Application.logo`, `Application.icon`, and `Application.backgroundImage` are set
- **THEN** the generated app displays the configured title, logo, icon, and background image

#### Scenario: No global installer or package manager switch

- **WHEN** an actor frontend is generated with `nodeVersion=24.13.1`
- **THEN** the output contains no `setup-node-env.sh`
- **AND** `.nvmrc` is `v24.13.1`
- **AND** `package.json` has no `packageManager` field

**Key Helpers**: `UiGeneralHelper.getAppTitle()`, `UiGeneralHelper.getFullAppName()`, `UiPageHelper.getPagesForRouting()`

**Templates**: `biome.json.hbs`, `package.json.hbs`, `tsconfig.json.hbs`, `vite.config.ts.hbs`, `src/App.tsx.hbs`, `src/main.tsx.hbs`, `src/routes.tsx.hbs`

## ADDED Requirements

### Requirement: Generated README SHALL use the project-local pnpm wrapper

The generated `README.md` SHALL describe setup and write every command through the JUDO fullstack project's `pnpmw` wrapper, run from the project root as `./pnpmw -C <path to this module> …`. For other setups it SHALL name the `pnpmVersion` and `nodeVersion` template parameter values. It SHALL NOT instruct the reader to install tooling globally (`curl`, `nvm install`, `npm i -g`) or to run `setup-node-env.sh`.

#### Scenario: Commands use pnpmw

- **WHEN** the README is rendered with `nodeVersion=24.13.1` and `pnpmVersion=10.15.0`
- **THEN** the script list, the local development section and the CI section use `pnpmw run …`
- **AND** the setup section shows `./pnpmw -C` and names `10.15.0` and `24.13.1`

#### Scenario: No global installation steps

- **WHEN** the README is rendered
- **THEN** it contains none of `setup-node-env`, `curl`, `nvm install`, `npm i -g`
