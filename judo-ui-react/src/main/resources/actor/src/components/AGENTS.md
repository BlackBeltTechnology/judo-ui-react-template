# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/components`

Shared React UI components of the generated app: application switcher, breadcrumb and navigation context, pagination, dropdown, icons, tabs, page header, error boundary, scrollbar and tooltip text. `index.tsx` re-exports most of them.

| File | Purpose |
| --- | --- |
| `ApplicationSelector.tsx.hbs` | Exports `useApplicationSelector`, which returns an opener. The dialog lists other applications and calls `changeApplication`. With no other applications it returns a no-op. Uses `useState` and `useDialog` only when other applications exist. |
| `CustomBreadcrumb.tsx.hbs` | Exports `BreadcrumbProvider`, `CustomBreadcrumb`, `useJudoNavigation`, `stringifyPath`, `NAVIGATION_INTERCEPTOR_INTERFACE_KEY` and the navigation interceptor types. Navigation and back are delayed by `setTimeout`. `navigate` warns only when the label is `null`, not when it is `undefined`. |
| `CustomTablePagination.tsx.hbs` | Exports `CustomTablePagination` and its props. A `totalCount` of `-1` or undefined shows no total. `onRowsPerPageChange` is memoized with `[]`, so it keeps the first `props.setPageSize`. |
| `DropdownButton.tsx.hbs` | Exports `DropdownButton`: a button with a `Popper` menu of `menuItems`. Items with `visible: false` are filtered out. Items without `onClick` do nothing and keep the menu open. `hiddenBy` makes the component render nothing. |
| `MdiIcon.tsx.hbs` | Exports `MdiIcon` and `MdiIconProps`. Maps `path` with `mapIcon`, or with `mapMimeTypeIcon` when `mimeType` is set. Picks size from `useLayoutHelper`. Its `useMemo` depends only on `layoutHelper`, so later `color` or `iconSize` changes are ignored. |
| `ModeledTabs.tsx.hbs` | Exports `ModeledTabs`, `TabPanel` and `ChildTabProps`. Stores the active tab in sessionStorage under `<id>-<__identifier>-activeTab` when `ownerData.__identifier` is set. A child tab's `hidden` flag only sets `display: none`. |
| `PageHeader.tsx.hbs` | Exports `PageHeader`. Fixed header with `CustomBreadcrumb`, title and action `children`. It calls `setTitle(title)` on change. The Grid `alignItems="vertical"` is not a valid CSS align-items value. |
| `RootErrorBoundary.tsx.hbs` | Exports `RootErrorBoundary`, the route error element set in main.tsx. Route-error statuses 404, 403 and 503 get their own text; other responses and non-route errors get a generic one. `Reset Settings` clears all of `window.sessionStorage`, which also holds the OIDC user. |
| `SimpleBar.tsx.hbs` | Exports `SimpleBar` and `SimpleBarStyle`. Renders children twice: once in a `BrowserView` with `simplebar-react`, once in a `MobileView` Box with `overflowX: auto`. `clickOnTrack` is fixed to `false`. |
| `TooltipContent.tsx.hbs` | Exports `TooltipContent({ text })`. Splits `text` on newlines, where `\n` also counts as a newline, and drops blank lines. Renders one `Typography` per line. |
| `index.tsx.hbs` | Barrel with `export *` from nine modules. `RootErrorBoundary.tsx.hbs` is not exported here; `main.tsx` imports it from its own path. `PageHeader.tsx` imports `CustomBreadcrumb` from its own path. |
