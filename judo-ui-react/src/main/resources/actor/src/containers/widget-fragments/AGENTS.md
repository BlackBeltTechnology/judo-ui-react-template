# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/containers/widget-fragments`

Handlebars partials, one per widget type, that render a single visual element from `child`. Most files wrap their output in a `Grid` with optional `ComponentProxy` and `SubThemeWrapper`.

| File | Purpose |
| --- | --- |
| `binarytypeinput.hbs` | Renders `BinaryInput` for a binary attribute. `mimeTypes` is emitted only when `child.icon` is set. `deleteCallback` is omitted for read-only attributes; `uploadCallback` stores the upload token. |
| `button.hbs` | Renders `Button` for call-operation, open-form and open-selector actions, and `AssociationButton` for open-page actions. Disabled when the action is missing from `actions` or in `editMode`. |
| `buttongroup.hbs` | Renders a button group. `isFab` delegates to `fab-button-group.fragment.hbs`. Otherwise featured buttons render inline and the rest go into a `DropdownButton` menu. |
| `checkbox.hbs` | Renders MUI `Checkbox` in `FormControlLabel` for a boolean attribute. `checkboxLabelPlacement` sets `labelPlacement`. Disabled when the form is not updateable, while `isLoading`, or when the attribute is read-only. |
| `dateinput.hbs` | Renders MUI `DatePicker` with views year, month and day. `onError` maps `invalidDate`, `minDate` and `maxDate` to messages; any other error clears the message. The `unless` guard reads `child.isReadOnly`, not `child.attributeType.isReadOnly`. |
| `datetimeinput.hbs` | Renders MUI `DateTimePicker`, 24-hour, views year to seconds. `onError` maps date and time codes to messages; other errors clear them. `get<Attr>ValidationProps` overrides min/max. The `unless` guard reads `child.isReadOnly`, as `timeinput.hbs` does. |
| `divider.hbs` | Renders MUI `Divider` with optional `icon` and `label`. The label text shows only when `label` is set. Row height is `DIVIDER_HEIGHT`. |
| `enumerationcombo.hbs` | Renders MUI `Autocomplete` over the effective options list, labelled from `i18nKey` and `i18nDefaultValue`. `disableClearable` follows the `is<Attr>Required` action hook (false without it), not the model's required flag. `onChange` stores `newValue?.value || null`. |
| `enumerationradio.hbs` | Renders `RadioGroup` of `FormControlLabel` and `Radio` from the effective options list. Row layout unless `verticalGrow`. On required attributes the helper text shows only while the value is empty. |
| `enumerationtogglebuttonbar.hbs` | Renders `ToggleButtonGroup` with one `ToggleButton` per effective option. The group has `value` but no `onChange`; each button's `onClick` calls `storeDiff`. Empty option value shows as `''` in the group and button value; `storeDiff` stores the raw option value. |
| `fab-button-group.fragment.hbs` | Partial for a FAB `fabGroup` (`ButtonGroup` with `isFab`). Non-featured buttons go into `SpeedDial` when `displaySpeedDialForFabButtonGroup` allows it; each featured button renders a `Fab`. Position from `fabAlignmentCss`. |
| `flex.hbs` | Renders a flex container. `collapsible` wraps it in `Accordion`, `card` in `Card`, otherwise plain `Grid` or `Stack`. Children render via `getWidgetTemplate`. Mixes `this.` and `child.` for the element. |
| `formatted.hbs` | Renders `Typography` with the raw `data` value of the attribute and no format step. Optional `icon` before it. Despite the name, nothing is formatted here. |
| `iconimage.hbs` | Renders an empty `Grid` container holding only an `MdiIcon` when `icon` is set. No label and no value. `data-testid` sits on the container. |
| `label.hbs` | Renders `Typography` with `variant` h5 and a fixed `component` h1 for the label text, with optional `icon` before it. Several labels on one page give several h1 elements. |
| `link.hbs` | Renders a relation element through `componentName child` with `dataPath` taken from `dataElement`. `disabled` and `readOnly` use `relationType.isReadOnly`. `refreshCounter` is passed unless `isEager` is set. |
| `numericinput.hbs` | Renders `DebouncedNumericInput` with `TextField` as `customInput`, `decimalScale` from `scale`. Stores `floatValue` through `storeDiff`; empty input stores null. Min and max checks set a message; otherwise the message is cleared. |
| `passwordinput.hbs` | Renders the shared `debounced-text-field.fragment.hbs` with `password=true`, so the field is a password input. Tooltip wrapper only when the element has tooltip text. |
| `spacer.hbs` | Renders an empty `Grid` container with height `DIVIDER_HEIGHT` as vertical space. It has no content and no icon. |
| `tabcontroller.hbs` | Renders `ModeledTabs` from `child.tabs`. Each tab's `element` supplies `label`, `disabled`, `hidden` (from `hiddenBy`), `icon` and `nestedDataKeys`. `orientation` comes from `orientation.name`. |
| `table.hbs` | Renders the table widget through `componentName child` with `dataPath` from `dataElement`. In a `container.table` it passes selection props; otherwise `ownerData`, `editMode`, `isFormUpdateable` and `validationError`. `isTableTag` selects a second variant. |
| `text.hbs` | Renders `Typography` with the static `text` as translation `defaultValue`. Not bound to `data`; the `text` property is the only content. |
| `textarea.hbs` | Renders `DebouncedTextField` in multiline mode with `rows` from `child.row`. A flex `Box` holds it with `CharacterCounter` only when `countCharacters` and `maxLength` are both set. `onDebouncedChange` stores the value through `storeDiff`. |
| `textinput.hbs` | Renders `debounced-text-field.fragment.hbs`, or `TextWithTypeAhead` when `isTypeAheadField` is set. Type-ahead `onChange` stores null for an empty string. Its search calls the options action from `actions` when defined, else returns an empty list. |
| `timeinput.hbs` | Renders MUI `TimePicker` with views hours, minutes and seconds. `onError` maps `invalidDate`, `minTime` and `maxTime` to messages; other errors clear the message. No `actionBar`, unlike `datetimeinput.hbs`. |
| `trinarylogiccombo.hbs` | Renders `TrinaryLogicCombobox` for a tri-state attribute. `value` is passed unchanged and `onChange` stores the raw value. `disabled` and `readOnly` check optional action hooks before the model flags. |
