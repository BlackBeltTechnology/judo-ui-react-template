# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/utilities/application`

Generated application-level utilities for the React UI: application switching, alternative-application labels, the operation-flow hook and the shared interfaces.

| File | Purpose |
| --- | --- |
| `change-application.ts.hbs` | `changeApplication(applicationKey)`: calls `clearSecurityStorage` from `~/auth`, then sets `window.location.href` to origin plus `/` plus the key. Full page load; no router. |
| `generate-alternative-applications.ts.hbs` | `generateAlternativeApplications(t)`: per alternative application, a map entry keyed by `toUnderscore(getFullAppName app)` with a translated `simpleName` label. |
| `index.ts.hbs` | Barrel file: re-exports `change-application`, `interfaces`, `operation-utils` and `generate-alternative-applications`. Does not re-export sibling folders. |
| `interfaces.ts.hbs` | Types `AlternativeApplicationGenerator`, `HandleApplicationChange` and props interface `SingleRelationInputButtonProps<T>` with `visible` and `dropDownButtonIsVisible` predicates. |
| `operation-utils.tsx.hbs` | `useOperationUtils()` returns `processRedirect` and `shouldUseCustomFlow`. `processRedirect` routes a result to a view dialog or route, a create form or a custom table operation. Its `useCallback` depends only on `[handleResult]` but reads `navigate` and the `open*` hooks, so those can be stale. |
