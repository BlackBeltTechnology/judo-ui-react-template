# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/hooks`

React hooks and context providers of the generated app runtime: config, view data, event bus, CRUD dialog, logo and hero props, storage and snack helpers. Most files export one hook or provider; `ConfigContext`, `EventBusContext`, `ViewContext` and `ViewDataContext` export a provider plus a hook or context.

| File | Purpose |
| --- | --- |
| `ConfigContext.tsx.hbs` | Exports `ConfigProvider` and `ConfigContext`. Stores layout config with `useLocalStorage` under a key built from `application.modelName`. Setters such as `onChangeMode` rewrite the whole config. `onChangeDirection` is provided but missing from the default context value. |
| `EventBusContext.tsx.hbs` | Exports `EventBusProvider` and `useEventBus`. `publish` calls the topic's handlers synchronously. `subscribe` returns an unsubscribe function. Unsubscribing inside a handler splices the array that `publish` is iterating. |
| `ViewContext.tsx.hbs` | Exports `ViewProvider` and `useViewContext`, a keyed store with `getForPage`, `setForPage` and `deleteForPage`. `getForPage` returns `undefined` for unknown keys despite its generic `T` return type. |
| `ViewDataContext.tsx.hbs` | Exports `ViewDataProvider` and `useViewData`, which keep latest view data and router page data in refs. `useData` runs on every render, so the context value is a new object each time. |
| `index.ts.hbs` | Barrel re-exporting 12 modules. `useIdemExpression.ts` is not in the barrel. |
| `useCRUDDialog.tsx.hbs` | Exports `useCRUDDialog`, `CRUDDialog` and the queue types. Runs one action per queue item with a progress bar. The `runActions` guard reads `inProgress`, but its deps are `[queue, progress]`. `updateQueueItem` mutates the previous queue item in place. |
| `useConfig.ts.hbs` | Exports `useConfig`, a one-line `useContext(ConfigContext)`. Outside `ConfigProvider` it returns the default context value. |
| `useDataStore.ts.hbs` | Exports `useDataStore`, typed accessors over `sessionStorage` or `localStorage` chosen by `DataStoreDriver`. `getItemParsed` and `getItemParsedWithDefault` call `JSON.parse` without try, so invalid JSON throws. |
| `useHeroProps.ts.hbs` | Exports `useHeroProps` and `UseHeroProps`. Defaults are `imgSrc` `ninja.png` and `actorName` from `application.actor.simpleName`. With authentication, `preferredUsername` and `email` come from `getUser()`. `CustomHeroPropsHook` can replace them. |
| `useIdemExpression.ts.hbs` | Exports `useIdemExpression`, which memoizes one `createEvalExpr` instance with date-fns `addDays`, `subDays`, `parseISO`, `differenceInDays` and `differenceInSeconds`. The empty dependency list creates it once per mount. |
| `useLocalStorage.ts.hbs` | Exports `useLocalStorage<ValueType>`, state mirrored to localStorage and synced through `storage` events. Writes localStorage inside the state updater, so a side effect runs there. `JSON.parse` is not guarded. |
| `useLogoProps.ts.hbs` | Exports `useLogoProps` and `UseLogoProps` with `imgSrc`, `iconSrc` and `subTitle` defaults from the application logo, icon and title. `CustomLogoPropsHook` may transform them. |
| `useNavigationConfirmation.ts.hbs` | Exports `useConfirmationBeforeChange(confirmEnabled, confirmMsg)`. Blocks in-app navigation with `usePrompt` and sets `returnValue` on `beforeunload`, both only while `confirmEnabled` is true. The file name does not match the export. |
| `useSnacks.ts.hbs` | Exports `useSnacks` with `showSnack`, `showSuccessSnack`, `showWarningSnack` and `showErrorSnack`. `showSnack` merges `generalToastConfig`, the other three merge their `toastConfig` entry; call options win. Type `Snacks`. |
