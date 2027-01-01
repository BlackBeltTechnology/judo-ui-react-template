# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/dialogs`

Templates for one dialog page each: the page component, its open-hook, its types, its customization hook and its view-model context. Files emit `_ = 'placeholder'` instead of exports when the page container is an empty dashboard.

| File | Purpose |
| --- | --- |
| `context.tsx.hbs` | Declares the dialog view-model interface with `setIsLoading`, `setEditMode`, `refresh`, `submit`, `templateDataOverride` and `isDraft`, extending the container dialog props. Imports `createContext` and `useContext`, and includes `view-model-context.fragment.hbs`. |
| `customization.ts.hbs` | Exports the `..._ACTIONS_HOOK_INTERFACE_KEY` constant and the actions hook type. The hook receives owner data, data, `editMode`, `storeDiff` (not for table containers), selection, `refresh`, `submit` and `onSubmit`. |
| `hooks.tsx.hbs` | Exports `use<Page>`, which opens the page with `useDialog` and a lazy import. The promise resolves to `{ result: 'close' }` on close and ignores `backdropClick`; on submit it resolves with `result`, `openCreated` and `data` when the page has a result. |
| `index.tsx.hbs` | Default-exported page component. Holds `data`, `validation`, `editMode`, `refreshCounter` and `selectionDiff` state; defines `storeDiff`, `submit`, `refresh`, `validate` and an `actions` object. Provides the view model through `ViewModelContext.Provider`. Shows `<h1>Hello!</h1>` for empty dashboards. |
| `types.ts.hbs` | Exports the page `XMIID` constant, the `...DialogActionsExtended` type with optional `post` handlers for call-operation, refresh, get-template and create actions, and the `...Props` interface. |
