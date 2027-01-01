# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/containers/components/tag`

Template for a generated tag component: a collection relation shown as removable tags through the experimental `Tags` widget, with optional range and add actions.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Function `{{ componentName table }}` around `<Tags>`, always with `isBinary={true}`. Wires `onValueChange` and `onAsyncLoad`. Exports `filtersSerializer`, built from `serializeFilters` and `deserializeFilters`. |
| `types.ts.hbs` | Types `...ActionDefinitions` (`get...Mask`, `get...RowRepresentation`, and optional autocomplete range and add actions, present only when the model defines them) and `...Props`. |
