# actor/src/components/table — table component templates

Handlebars templates for generated MUI DataGrid table components. Rows below cover
edited files only; add a row when touching any other file here.

| File | Purpose |
|---|---|
| `TableTestIdSlots.tsx.hbs` | Shared stable row, cell, filter-panel and loading slots. Context supplies table identity and a first-occurrence row-index Map rebuilt on data changes; cell fallback ids preserve the former `indexOf` result. |
| `TableTestIdSlots.test.tsx.hbs` | Vitest SSR regression checks for original data order, duplicate references and absent-row identity fallbacks. |
| `EagerTable.tsx.hbs` | Client-side (eager) table. Persists `filterModel`/`filters`/`rowsPerPage`/`sortModel` and, Pro-only, `columnState` (`PersistedColumnInfo[]`) via `useDataStore('sessionStorage')` under `${uniqueId}-*` keys. Pro `effectiveTableColumns` restore: sort copy of `columnState` by `index`, drop saved fields absent from `cols`, apply saved widths, append unsaved `cols` in model order. Snapshot: `ActionGroupTestPro/action_group_test_pro__god`. See change: JNG-6433 Toolbar slot through `useStableSlot` (JNG-6490). Keep `disableRowSelectionExcludeModel`: our helpers read only `selectionModel.ids`, without it "select all" selects nothing (JNG-6525). |
| `LazyTable.tsx.hbs` | Server-paged (lazy) table. Same storage keys/hook and same Pro column-state restore as `EagerTable.tsx.hbs`; layout saved in `onColumnsChanged` (`gridColumnDefinitionsSelector`, `__check__` excluded). Snapshot: `ActionGroupTestPro/action_group_test_pro__god`. See change: JNG-6433 Toolbar slot through `useStableSlot` (JNG-6490). Keep `disableRowSelectionExcludeModel`: our helpers read only `selectionModel.ids`, without it "select all" selects nothing (JNG-6525). Reset selection with `createEmptySelectionModel()`, never `[]`: `[]` throws, removed rows stay selected and go into next bulk action (JNG-6525). |
| `ContextMenu.tsx.hbs` | Cell context menu: copy, filter, exclude, empty / non-empty. Column without `FilterOption` offers copy only. See change: JNG-6531 |
| `useStableSlot.ts.hbs` | `useStableSlot(render)`: one component for a DataGrid slot for the life of the table. Never pass an inline function as slot: new type on every render, buttons remount, click lost. See change: JNG-6490. |
