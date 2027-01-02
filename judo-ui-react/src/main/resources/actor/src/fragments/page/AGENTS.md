# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/fragments/page`

Partials for page-level state: local validation, on-blur hooks, the `storeDiff` body and the view-model context.

| File | Purpose |
| --- | --- |
| `local-validate.fragment.hbs` | Builds `requiredByRecord` from `requiredBy` fields and `attributesToValidateRange` from date, time and numeric inputs. Calls `passesLocalValidation` and returns early when it fails. |
| `on-blur-declaration.fragment.hbs` | Exports, per on-blur widget, an `OnBlurAction` type over data, `storeDiff`, `editMode`, `setEditMode`, `setValidation` and `submit`. Also exports the interface key and an `OnBlurHook` type. |
| `on-blur-hook-call.fragment.hbs` | For each on-blur widget, tracks its hook service with `useTrackService` and looks it up with `OBJECTCLASS`. Builds the `...OnBlurAction` constant from the hook when the service exists. |
| `store-diff-body.hbs` | Body of the `storeDiff` callback. Merges `attributeName` and `value` into `data` with `setData`, then calls `setEditMode(true)` when the page is not in edit mode. Any stored change switches the page to edit mode. |
| `view-model-context.fragment.hbs` | Creates the view-model context with `createContext` and `{} as any` as default. The matching `use...ViewModel` hook throws on `!context`, which never happens because the default is an object. |
