# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/components/dialog`

React dialog system: a provider for page, confirmation and filter dialogs that return promises; a stackable MUI dialog host; the fault dialog; and the context hooks.

| File | Purpose |
| --- | --- |
| `ConfirmationDialog.tsx.hbs` | Exports `ConfirmationDialog`. Yes and No buttons call `handleClose` then `resolve`. Backdrop and Escape call only `handleClose`, so the promise from `openConfirmDialog` stays pending. |
| `DialogProvider.tsx.hbs` | Exports `DialogProvider`. Provides page, confirm and filter contexts. The close handlers only hide the dialog; the `false` that confirm and filter handlers return resolves nothing. `FilterDialog` resolves its own promise on cancel; a confirm dialog closed by backdrop or Escape is never resolved. |
| `FilterDialog.tsx.hbs` | Exports `FilterDialog`. Edits a copy of the filters; Apply resolves with the copy, Cancel and backdrop resolve `undefined`. Boolean checkbox stores `!!event.target.value`, which is the `value` attribute, so unchecking still stores `true`. Operator items use `valueId` as `data-testid`. |
| `OperationFaultDialog.tsx.hbs` | Exports `useFaultDialog` and `OperationFaultDialog`. Lists each payload entry with a `faults.${faultObjectKey}.${key}` translation key. Calls `value.toString()`, which throws on `null` or `undefined`. |
| `PageDialog.tsx.hbs` | Exports `PageDialog`, which shows any `page` node with an `Ok` button. Backdrop click and Ok both call `resolve` and `handleClose`. The `Ok` text is hard-coded English, not a translation key. |
| `StackableDialogProvider.tsx.hbs` | Exports `StackableDialogProvider`, `useDialog` and `DialogOption`. Holds a stack of MUI `Dialog`s. `useDialog` returns `[createDialog, closeDialog, closeAllDialogs]`; `closeDialog` pops the last one. |
| `hooks.tsx.hbs` | Exports the three context objects and `useFilterDialog`, `usePageDialog`, `useConfirmDialog`. The hooks check for `undefined`, which is the default value, so they throw outside their provider. |
| `index.tsx.hbs` | Barrel with `export *` from the seven modules of this directory. |
