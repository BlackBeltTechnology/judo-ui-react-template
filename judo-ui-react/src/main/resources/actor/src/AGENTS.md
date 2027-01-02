# AGENTS.md — `judo-ui-react/src/main/resources/actor/src`

Handlebars templates for the root of the generated React app: entry point `main.tsx`, root component `App`, routing table, progress bar, hotkeys and the Vite env typings.

| File | Purpose |
| --- | --- |
| `App.tsx.hbs` | Root `App` component: `ScrollToTop`, `EventBusProvider`, `SnackbarProvider`, `DialogProvider`, `BreadcrumbProvider` around `Layout`. `PrincipalProvider` and background `Box` render only with `application.authentication` / `application.backgroundImage`. Calls `onBeforeInitialLoad` once on mount. |
| `Progress.tsx.hbs` | NProgress bar for axios: exports `progressGlobalStyles` and `loadProgressBar(config, instance)`. Counts in-flight requests; `done()` runs when the count returns to 0. `calculatePercentage` floors `loaded * 1.0`, which does nothing, then divides by `total`. |
| `extra-routes.tsx.hbs` | Exports `extraRoutes`, an empty array of `{path, element, exact?}`. Entries added here are prepended to `routes` in `routes.tsx.hbs`. |
| `hotkeys.tsx.body.fragment.hbs` | Empty partial (one comment line). Project code goes here, inside `registerGlobalHotkeys`. |
| `hotkeys.tsx.hbs` | Exports `registerGlobalHotkeys`, which calls `useDialog()` and `useTranslation()`. The default body leaves `t`, `createDialog` and `closeDialog` unused. Includes the two hotkey fragments. |
| `hotkeys.tsx.imports.fragment.hbs` | Empty partial (one comment line) for extra imports of `hotkeys.tsx.hbs`. Imports go here, not in the body. |
| `main.tsx.hbs` | Entry point: loads fonts and MDI CSS, starts Pandino, sets `judoAxiosProvider`, renders `RouterProvider` with a hash router. With authentication it reads `meta.security[0]` for OIDC config. The async start has no catch handler. |
| `routes.tsx.hbs` | Builds the exported `routes` array from `getPagesForRouting`. Lazy-loads each page, exports a `routeTo` helper and a `_INTERFACE_KEY` constant per page. Page with `page.dashboard` gets path `''`. Signed-id pages replace `:signedIdentifier`. |
| `vite-env.d.ts.hbs` | Declares `ImportMetaEnv`. `VITE_MUI_LICENSE_KEY` appears only when `isMUILicensed`. `VITE_API_DEFAULT_BASE_URL` and `VITE_FILE_DEFAULT_BASE_URL` are required strings; `VITE_API_RELATIVE_PATH` is optional. |
