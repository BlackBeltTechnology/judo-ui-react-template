# Input Widgets

## Purpose

Generates React form input components from UI input model elements. Each input type in the metamodel maps to a specific MUI-based React widget. Input widgets are data-type-aware: the generator selects the correct widget based on the bound attribute's data type.

## Requirements

### Requirement: Text Input

The generator SHALL produce a MUI `<TextField>` or `<DebouncedTextField>` component from `TextInput` elements bound to a `StringType` attribute.

`maxLength` SHALL set the HTML `maxlength` attribute. `mask` SHALL generate input masking logic. `regexp` SHALL add client-side validation pattern. The debounced variant SHALL prevent excessive state updates during typing.

#### Scenario: Text input with mask

- **WHEN** a `TextInput` element has `mask` set
- **THEN** the generated text field applies input masking logic

#### Scenario: Text input with max length

- **WHEN** a `TextInput` element has `maxLength` set
- **THEN** the generated text field enforces the character limit

**Key Helpers**: `UiWidgetHelper.getWidgetTemplate()`, `UiPageContainerHelper.containerHasDebouncedTextField()`

**Template**: `actor/src/containers/widget-fragments/textinput.hbs`

---

### Requirement: Text Area

The generator SHALL produce a multi-line MUI `<TextField>` with `multiline` prop from `TextArea` elements bound to a `StringType` attribute.

`lines` SHALL set `minRows`. When `countCharacters` is `true`, a `<CharacterCounter>` component SHALL be rendered below the field.

#### Scenario: Text area with character counter

- **WHEN** a `TextArea` element has `countCharacters = true`
- **THEN** a character counter component is displayed below the text area

**Key Helpers**: `UiPageContainerHelper.containerHasTextAreaWithCountCharacters()`

**Template**: `actor/src/containers/widget-fragments/textarea.hbs`

---

### Requirement: Password Input

The generator SHALL produce a `<DebouncedTextField>` with `type="password"` from `PasswordInput` elements bound to a `PasswordType` attribute.

The input SHALL be masked by default.

The input SHALL set `autoComplete="new-password"`, so that the browser does not fill in a saved password.

#### Scenario: Password field

- **WHEN** a `PasswordInput` element exists
- **THEN** the generated text field masks user input

**Template**: `actor/src/containers/widget-fragments/passwordinput.hbs`

---

### Requirement: Numeric Input

The generator SHALL produce a `<DebouncedNumericInput>` component from `NumericInput` elements bound to a `NumericType` attribute.

`precision` and `scale` SHALL control number formatting. When `formatValue` is `true`, thousand separators SHALL be applied. `minValueBy` and `maxValueBy` SHALL bind min/max constraints to other attribute values at runtime.

#### Scenario: Numeric input with formatting

- **WHEN** a `NumericInput` element has `formatValue = true`
- **THEN** the generated numeric field displays values with thousand separators

#### Scenario: Numeric input with value constraints

- **WHEN** a `NumericInput` element has `minValueBy` or `maxValueBy` set
- **THEN** the min/max constraints are dynamically bound to the referenced attribute values

**Key Helpers**: `UiPageContainerHelper.containerHasNumericInput()`, `UiWidgetHelper.hasMinOrMaxConstraintValue()`

**Template**: `actor/src/containers/widget-fragments/numericinput.hbs`

---

### Requirement: Checkbox

The generator SHALL produce a MUI `<Checkbox>` wrapped in `<FormControlLabel>` from `Checkbox` elements bound to a non-nullable `BooleanType` attribute.

`valueLabelPlacement` SHALL map to MUI's `labelPlacement` prop (TOP, BOTTOM, END, START, DEFAULT).

#### Scenario: Checkbox with label placement

- **WHEN** a `Checkbox` element has `valueLabelPlacement = END`
- **THEN** the label is rendered to the end of the checkbox

**Key Helpers**: `UiWidgetHelper.checkboxLabelPlacement()`

**Template**: `actor/src/containers/widget-fragments/checkbox.hbs`

---

### Requirement: Switch

The generator SHALL produce a MUI `<Switch>` wrapped in `<FormControlLabel>` from `Switch` elements bound to a `BooleanType` attribute.

`valueLabelPlacement` SHALL map to MUI's `labelPlacement` prop.

#### Scenario: Switch toggle

- **WHEN** a `Switch` element exists
- **THEN** the generated switch toggles a boolean value

**Template**: `actor/src/containers/widget-fragments/switch.hbs`

---

### Requirement: Trinary Logic Combo

The generator SHALL produce a custom `<TrinaryLogicCombobox>` component from `TrinaryLogicCombo` elements bound to a nullable `BooleanType` attribute.

The component SHALL render as a dropdown with three states: true, false, and null (unknown).

#### Scenario: Trinary logic input

- **WHEN** a `TrinaryLogicCombo` element exists bound to a nullable boolean
- **THEN** the generated combobox displays Yes/No/Unknown options

**Key Helpers**: `UiPageContainerHelper.containerHasTrinaryLogicCombo()`

**Template**: `actor/src/containers/widget-fragments/trinarylogiccombo.hbs`

---

### Requirement: Date/Time/DateTime Input

The generator SHALL produce MUI date/time picker components from date/time input elements: `DateInput` SHALL map to `<DatePicker>`, `TimeInput` SHALL map to `<TimePicker>`, `DateTimeInput` SHALL map to `<DateTimePicker>`.

`baseUnit` SHALL affect time precision display. `minValueBy` and `maxValueBy` SHALL bind to runtime attribute values for min/max date constraints.

Generated pickers, including table filter pickers, SHALL use the picker library's default sectioned field, with `field::<id>` on the field root and `field::<id>::input` on the input holding the formatted value. Entry SHALL work by clicking the root, selecting all and typing the digits. The format SHALL follow the model's default language, on a 24-hour clock.

#### Scenario: Date input with constraints

- **WHEN** a `DateInput` element has `minValueBy` and `maxValueBy` set
- **THEN** the date picker enforces the bound min/max date range

#### Scenario: Time input with base unit

- **WHEN** a `TimeInput` element has `baseUnit = SECOND`
- **THEN** the time picker displays seconds precision

#### Scenario: Sectioned structure with root and value ids

- **WHEN** a generated date field renders
- **THEN** `field::<id>` is the field root containing separate date sections, and `field::<id>::input` is the input whose value is the formatted date

#### Scenario: Keyboard entry

- **WHEN** a spec clicks `field::<id>` of an empty datetime field in an `en-US` model, selects all, types `11052024121212` and moves focus away
- **THEN** the field holds 5 November 2024 12:12:12 and `field::<id>::input` shows `11/05/2024 12:12:12`

#### Scenario: Filter picker follows the field grammar

- **WHEN** a table date filter renders
- **THEN** its filter-value test id is on the picker's field root and `::input` is on its value input

#### Scenario: Fixed filter follows the runtime grammar

- **WHEN** a table renders its always-shown filters
- **THEN** the bar carries `table::<id>::fixed-filters`, each filter's field root carries `table::<id>::fixed-filter::<attributeName>`, and a date-like fixed filter carries `::input` on its value input

#### Scenario: Same structure as the runtime

- **WHEN** the same model element renders on the React template and on the runtime
- **THEN** both expose the same root and value ids, and the same keystrokes produce the same value

**Key Helpers**: `UiPageContainerHelper.containerHasDateInput()`, `UiPageContainerHelper.containerHasTimeInput()`, `UiPageContainerHelper.containerHasDateTimeInput()`, `UiGeneralHelper.getWritableDateAttributesForClass()`

**Templates**: `actor/src/containers/widget-fragments/dateinput.hbs`, `timeinput.hbs`, `datetimeinput.hbs`

### Requirement: Enumeration Input

The generator SHALL produce enumeration selection components from enumeration input elements bound to an `EnumerationType` attribute.

`EnumerationCombo` SHALL map to a MUI `<Select>` with `<MenuItem>` options. `EnumerationRadio` SHALL map to a MUI `<RadioGroup>` with `<Radio>` options. `EnumerationToggleButtonbar` SHALL map to a MUI `<ToggleButtonGroup>` with `<ToggleButton>` options.

Each `Option.enumerationMember` SHALL map to an enum value. Labels SHALL be internationalized via i18n keys.

#### Scenario: Enumeration combo

- **WHEN** an `EnumerationCombo` element exists with options
- **THEN** a dropdown select is generated with one menu item per enumeration member

#### Scenario: Enumeration radio group

- **WHEN** an `EnumerationRadio` element exists with options
- **THEN** a radio button group is generated with one radio per enumeration member

#### Scenario: Enumeration toggle button bar

- **WHEN** an `EnumerationToggleButtonbar` element exists with options
- **THEN** a toggle button group is generated with one button per enumeration member

**Key Helpers**: `UiPageContainerHelper.containerHasEnums()`, `UiPageContainerHelper.getEnumsForContainer()`, `UiPageContainerHelper.getEnumDataTypesForContainer()`

**Templates**: `actor/src/containers/widget-fragments/enumerationcombo.hbs`, `enumerationradio.hbs`, `enumerationtogglebuttonbar.hbs`

---

### Requirement: Binary/File Input

The generator SHALL produce a `<BinaryInput>` component from `BinaryTypeInput` elements bound to a `BinaryType` attribute.

MIME type restrictions from `BinaryType.mimeTypes` SHALL filter accepted files. `maxFileSize` SHALL be enforced on the client side. Uploaded files SHALL be base64-encoded for API transmission.

#### Scenario: Binary upload with MIME restriction

- **WHEN** a `BinaryTypeInput` element is bound to a `BinaryType` with `mimeTypes` set
- **THEN** the file input restricts accepted file types to the specified MIME types

**Key Helpers**: `UiPageContainerHelper.containerHasBinaryInput()`

**Template**: `actor/src/containers/widget-fragments/binarytypeinput.hbs`

---

### Requirement: Autocomplete/Type-Ahead

The generator SHALL produce a `<TextWithTypeAhead>` component from `TextInput` elements with `isTypeAheadField = true`.

The component SHALL provide autocomplete suggestions as the user types. The suggestion source SHALL come from a range action on the bound relation.

`TextWithTypeAhead` SHALL emit three structurally distinct `data-testid` attributes at the outer wrapper, the MUI `<Autocomplete>` element, and the underlying `<input>` element per the `transfer-identity` capability. It SHALL NOT repeat the raw XMI id on all three DOM levels.

#### Scenario: Text input with type-ahead

- **WHEN** a `TextInput` element has `isTypeAheadField = true`
- **THEN** the generated field shows autocomplete suggestions as the user types
- **AND** the widget renders `data-testid` attributes `field::<xmiId>`, `field::<xmiId>::autocomplete`, and `field::<xmiId>::input` on three distinct DOM nodes

**Key Helpers**: `UiPageContainerHelper.getTextInputsWithTypeAhead()`, `UiPageContainerHelper.containerHasTypeAhead()`
**Runtime Helper**: `buildFieldTestId` (see `transfer-identity`)

---

### Requirement: Auto-Focus

The first editable, non-hidden input in a form container SHALL receive auto-focus.

#### Scenario: Form auto-focus

- **WHEN** a form container has multiple input elements
- **THEN** the first editable, non-hidden input receives focus on mount

**Key Helpers**: `UiWidgetHelper.shouldElementHaveAutoFocus()`

---

### Requirement: Common Input Properties

All input widgets SHALL support common properties like disabled, readonly, required, and label.

The `disabled` property SHALL disable the input. The `readonly` property SHALL make the input non-editable but display the value. The `required` property SHALL mark the field as required with validation. The `label` property SHALL display a label. The `helperText` property SHALL show help text below the input.

Every input widget SHALL emit a `data-testid` on its outer wrapper constructed via `buildFieldTestId(xmiId)`. Widgets with multiple interactive DOM elements (autocomplete, buttons, dropdowns) SHALL emit additional role-suffixed `data-testid` attributes per the vocabulary defined in the `transfer-identity` capability. No two DOM elements within a single widget SHALL share a `data-testid` value.

#### Scenario: Common properties applied

- **WHEN** an input element has `disabled = true`
- **THEN** the generated field is disabled
- **AND** `readonly`, `required`, `label`, and `helperText` are handled similarly

#### Scenario: Required field with tooltip

- **WHEN** an input has `required = true` and `tooltipText` set
- **THEN** the field displays a required asterisk and a help tooltip

#### Scenario: Widget outer wrapper carries a field-scoped testid

- **WHEN** any input widget is rendered
- **THEN** its outer wrapper DOM node carries `data-testid="field::<xmiId>"`
- **AND** interactive descendants (input, button, dropdown, autocomplete) carry role-suffixed testids from the vocabulary in `transfer-identity`

**Runtime Helper**: `buildFieldTestId` (see `transfer-identity`)

### Requirement: Canonical input test ID addresses the editable element

A generated widget SHALL put `field::<id>::input` on the input element that carries the field's value, not on a wrapper. A checkbox SHALL put the id on its inner `input[type=checkbox]`. The id SHALL be the same one the runtime emits for the same model element. How date-like widgets are structured is not changed by this requirement.

#### Scenario: Date id on the value input
- **GIVEN** a generated date field
- **WHEN** the page renders
- **THEN** `field::<id>::input` is an `input` element carrying the field's value

#### Scenario: Checking a checkbox
- **GIVEN** a generated checkbox
- **WHEN** a spec checks `field::<id>::input`
- **THEN** the value becomes true

#### Scenario: Same id on both engines
- **WHEN** the same model element is rendered by the generated app and by the runtime
- **THEN** both editable elements carry the same `field::<id>::input`

### Requirement: Enumeration combo carries the canonical input role

An `EnumerationCombo` SHALL mark its root `field::<id>` and its native `<input>` `field::<id>::input`, both built with `buildFieldTestId`. The input role SHALL be merged into the `TextField`'s `inputProps` after Autocomplete's own `params.inputProps`. This mirrors the runtime's `EnumerationComboComponent`.

#### Scenario: Enumeration combo on a view

- **WHEN** a view renders an `EnumerationCombo` `type` with source id `_S0SVYHtTEeusor6jyLynzw`
- **THEN** its `<input>` carries `data-testid="field::_S0SVYHtTEeusor6jyLynzw::input"` and holds the selected option's label

## Integration Test Coverage

- **ActionGroupTest**: TextFields, Checkboxes, DateTimePickers, Dropdowns in Galaxy/Matter forms
- **CRUDActionsTest**: Full input variety across create/update forms
- **RelationTest**: Inline edit inputs within relation containers
