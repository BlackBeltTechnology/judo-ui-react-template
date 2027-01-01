# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/containers`

Templates for one generated container: the page, dialog and embedded component, the customization contract and the TypeScript types. For empty dashboards most generated code is skipped.

| File | Purpose |
| --- | --- |
| `container.tsx.hbs` | Default export `{{ containerComponentName container }}`. Uses `useJudoNavigation`, `useConfirmDialog`, `useL10N` and `useConfirmationBeforeChange`, which is skipped for `container.table`. Merges page actions with the Pandino hook from `useTrackService` and builds enum option lists. |
| `customization.ts.hbs` | Customization contract for the container: interface and key constants for custom visual elements, `..._CONTAINER_ACTIONS_HOOK_INTERFACE_KEY`, `ContainerHook` and `ContainerExtraActionsComponentProps`. Built with `getCustomizationComponentInterface` and `camelCaseNameToInterfaceKey`. |
| `dialog.tsx.hbs` | Dialog variant, default export `...Dialog`. Uses `useConfirmDialog` and `useJudoNavigation`. Keeps `isCreateDropdownOpen` state when `containerHasCreateAction` holds. |
| `page.tsx.hbs` | Page variant, default export `...Page`. For view containers it builds `queryCustomizer` with `_mask: actions.getMask?.()`. Passes `actions.getPageTitle` to `PageHeader`. `isDraft` is hardcoded to `false`, with a comment that no page opens as draft. |
| `types.ts.hbs` | Container types: `AvailableContainerAction`, `PageActions`, `PageProps`, `DialogActions`, `FormFor`, `DialogProps`, and the `Props` interface at the end. Empty dashboards emit only `export const _ = 'placeholder';` and an empty `Props` interface. |
