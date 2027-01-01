# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/containers/components/table`

Template for a generated table component: a data grid with row editing, server validation per row, selection mode and per-column customizer hooks.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Function `{{ componentName table }}`. Keeps per-row validation in a `useRef` Map, keyed by `__identifier`. An HTTP 400 fills that map from the response; any other error clears the row's entry. `isSelector` is set when `selectionDiff` is an array, and then `dataProp` is `[]`. Each column has an optional `...ColumnCustomizerHook` from Pandino. Exports `filtersSerializer` and a sidekick key constant. |
| `types.ts.hbs` | Types `...ActionDefinitions` (`get...Mask`, `get...RowRepresentation`, `apply...RowEdit`, and one callback per table action; filter actions take `filterOptions`) and `...Props`, which takes `uniqueId`, `actions` and `refreshCounter`. |
