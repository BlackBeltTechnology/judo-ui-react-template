# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/fragments/table`

Partials for table-only UI: an inline validation error box and a filter option literal.

| File | Purpose |
| --- | --- |
| `error-feedback.fragment.hbs` | Renders a theme-error box with the `alert-circle-outline` icon and the `validationError` text. Emits `null` when there is no error. |
| `filter-option.fragment.hbs` | Emits one object literal for a table filter: `attributeName`, `label`, `filterType`, `enumValues`, `alwaysShown`, `col`, `defaultOperationType` and `icon`. `enumValues` appears only for enumeration attributes. |
