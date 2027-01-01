# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/fragments/container`

Partials and import blocks used by the container templates. Each file emits code for one container concern: a confirm guard, an import list, an input partial or a tooltip.

| File | Purpose |
| --- | --- |
| `action-call-confirm-check.fragment.hbs` | Emits a confirmation guard before a button action when `button.confirmation` is set. Calls `openConfirmDialog` and returns when the user declines. The `confirmationCondition` check is emitted only when the button has a `confirmationCondition`. Tables read `ownerData` via `getValue`. |
| `common-imports.fragment.hbs` | Import block for container templates: React hooks, MUI `Box`, `Grid`, `Stack`, `Container`, `clsx`, plus `MdiIcon`, `DropdownButton`, `TooltipContent` and `useConfirmDialog`. Tabs, cards, accordion, FAB and divider imports are gated by container features. |
| `debounced-text-field.fragment.hbs` | Renders `DebouncedTextField` for a string attribute. `password` sets `type="password"` and `autoComplete="new-password"`. `onDebouncedChange` stores the value through `storeDiff`. `maxLength` comes from `dataType.maxLength`. |
| `input-tooltip.fragment.hbs` | Renders an info `IconButton` with the `help-circle-outline` icon inside a `Tooltip`. Tooltip text comes from `input.tooltipText` and is passed through `escapeString` at generation time. |
| `view-imports.fragment.hbs` | Import block for view containers: `DatePicker`, `DateTimePicker` and `TimePicker` with their validation error types, and widgets such as `BinaryInput`, `TrinaryLogicCombobox` and `TextWithTypeAhead`. Those are gated by container feature checks; the `useConfirmationBeforeChange` import is unconditional. |
