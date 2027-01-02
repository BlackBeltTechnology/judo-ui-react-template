# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/custom`

Handlebars templates that generate the customization stubs of a project. Most files register one hook or component with the pandino bundle context; `custom-element-types` declares types and an interface key, `interfaces` only types, `index` re-exports and creates `applicationCustomizer`. Most bodies are placeholder stubs the project must fill in or delete.

| File | Purpose |
| --- | --- |
| `application-customizer.tsx.hbs` | Declares `DefaultApplicationCustomizer` implementing `ApplicationCustomizer`. `customize(context: BundleContext)` has an empty body with only a comment, so it registers nothing. |
| `custom-element-types.ts.hbs` | Exports `CUSTOM_VISUAL_ELEMENT_INTERFACE_KEY` = `'CustomVisualElement'`, `CustomFormVisualElementProps<T>` (data, validation, editMode, storeDiff) and `CustomFormVisualElementPropsWithActions<T, A>`. |
| `default-cards-config-hook-registration.tsx.hbs` | Registers a cards-container config hook that returns only `CardElement`. `ActionBar` and `Toolbar` are defined but their config keys are commented out. `ActionBar` renders an empty `div`. |
| `default-container-hook-registration.ts.hbs` | Registers a container actions hook that returns an empty object. Table containers get no `data`, `editMode` or `storeDiff` parameters. Emits `// EMPTY DASHBOARD` for empty dashboards. |
| `default-container-with-custom-implementations-hook-registration.tsx.hbs` | For each visual element with a custom implementation, registers an `FC` under `CUSTOM_VISUAL_ELEMENT_INTERFACE_KEY` with a `component` property. Component bodies render an empty fragment. |
| `default-error-handler-interceptor.ts.hbs` | Registers `hook` as `ERROR_HANDLER_INTERCEPTOR_INTERFACE_KEY`. Intercepts only errors whose `actionId` is the placeholder `'something'`. `shouldInterceptError` calls `console.error` and `console.log` on every error. `openFaultDialog` is never used. |
| `default-guest-page-hook-registration.tsx.hbs` | Registers an empty `GuestPage` as `GUEST_PAGE_INTERFACE_KEY`, typed `FC<any>`. The body returns an empty fragment with a comment. |
| `default-page-hook-registration.ts.hbs` | Registers a page actions hook that returns an empty object. Reads `getRouterPageData` only when `openInDialog` is set. Builds a service from `judoAxiosProvider` only when a service implementation exists. |
| `index.tsx.hbs` | Re-exports `custom-element-types` and `interfaces`. Creates `applicationCustomizer` as `new DefaultApplicationCustomizer()` at module load. |
| `interfaces.ts.hbs` | Declares `ApplicationCustomizer`, `GenericProxyProps`, `AttributeBasedProxyProps`, `TableProxyProps` and `LinkProxyProps`. `LinkProxyProps` types `isLoading` and `isDraft` as functions, while `GenericProxyProps.isLoading` is a boolean. |
| `menu-hook-registration.ts.hbs` | Registers `CustomMenuActionsHook` as `MENU_ACTIONS_HOOK_INTERFACE_KEY`. The code is emitted only when the application has menu operations, otherwise just a comment. Returns an empty object; the `Impl` factories it declares are unused. |
| `sub-theme-hook-registration.tsx.hbs` | Registers a sub-theme function as `SubThemeHook` with its name. Returns an MUI `components` override for `MuiPaper` using `alpha`. The function takes `data` but never reads it. |
