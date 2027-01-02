# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/containers/components/cards`

Template for a generated cards component: a table shown as a card grid through the `CardsContainer` widget. Customization comes from a config hook.

| File | Purpose |
| --- | --- |
| `customization.ts.hbs` | Interface `...CardsContainerConfig` with `layout`, `showPagination`, `ToolbarElement`, `ActionbarElement` and `CardElement`. Exports the hook key constant `..._CARDS_CONTAINER_CONFIG_HOOK_INTERFACE_KEY` and the type `...CardsContainerConfigHook`. |
| `index.tsx.hbs` | Component function for the table. Reads `containerConfig` from `cardsContainerConfigHook?.()`, falling back to `{}`. Passes the config fields to `CardsContainer`. Exports `filtersSerializer`, built from `serializeFilters` and `deserializeFilters`, and a sidekick key constant. |
| `types.ts.hbs` | Types `...RowActionDefinitions`, `...ActionDefinitions` (with `get...Mask`, `get...RowRepresentation` and `apply...RowEdit`) and `...Props`, which takes `uniqueId`, `actions`, `refreshCounter`. |
