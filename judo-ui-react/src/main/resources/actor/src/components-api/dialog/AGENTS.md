# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/components-api/dialog`

Type API of the dialog system (`FilterType` is a runtime enum): confirmation dialog props, the provider context interfaces, and the filter model (`FilterType`, `FilterOption`, `Filter`, `Operation`).

| File | Purpose |
| --- | --- |
| `ConfirmationDialog.ts.hbs` | Exports `ConfirmationDialogProps`: `id`, `confirmationMessage`, `title`, `resolve(boolean)`, `open`, `handleClose`. |
| `DialogContext.ts.hbs` | Exports `DialogProviderProps`, `PageDialogProviderContext`, `ConfirmDialogProviderContext`, `FilterDialogProviderContext`. Imports `JudoStored`, `QueryCustomizer` and grid types that the file never uses. Imports `Filter`, `FilterOption` from `./FilterDialog`. |
| `FilterDialog.ts.hbs` | Exports `FilterType` (numeric enum, no explicit values, `time` commented out), `FilterOption`, `FilterEnumValue`, `Filter`, `FilterBy`, `Operation` and the filter dialog and row props. `Operation` unions the `_BooleanOperation`, `_EnumerationOperation`, `_NumericOperation`, `_StringOperation` types. |
| `index.ts.hbs` | Barrel with `export *` from `ConfirmationDialog`, `DialogContext` and `FilterDialog`. |
