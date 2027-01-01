# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/components-api/components`

TypeScript interfaces and types for the UI element model: actions, buttons, visual and labeled elements, menu trees, card and toolbar props, and the trinary-logic label map. All files hold types only, except `TrinaryLogic.ts` which exports a `Map` constant.

| File | Purpose |
| --- | --- |
| `Action.ts.hbs` | Exports `Action` (extends `NamedElement`, `LabeledElement`) and `ConfirmationType` = `'NONE' \| 'CONDITIONAL' \| 'MANDATORY'`. `confirmationType` is optional. |
| `ActionGroup.ts.hbs` | Exports `ActionGroup` (extends `VisualElement`): `featuredActions: number` and `actions: Array<Button>`. Nothing ties `featuredActions` to the number of actions. |
| `Button.ts.hbs` | Exports `Button` (extends `VisualElement`, `ReferenceTypedVisualElement`) with required `action: Action`. |
| `CardsContainer.ts.hbs` | Exports `CardProps`, `ActionbarElementProps` and `ToolbarElementProps`. Grid types come from `@mui/x-data-grid` with the `getMUIDataGridPlanSuffix` suffix. `actions` is typed `any` in the action bar and toolbar. |
| `LabeledElement.ts.hbs` | Exports `LabeledElement`: optional `label` and `icon` strings. |
| `MenuTree.ts.hbs` | Exports `MenuItem` (required `id`, `label`; optional `to`, `icon`, `level`, `items`, `hiddenBy`) and `MenuProps`. `hiddenBy` is typed `string`. |
| `NamedElement.ts.hbs` | Exports `NamedElement` with required `name: string`. |
| `ReferenceTypedVisualElement.ts.hbs` | Exports `ReferenceTypedVisualElement`, an interface with no members. `Button` extends it and gains nothing. |
| `TrinaryLogic.ts.hbs` | Exports `TRINARY_LOGIC`, a `Map` from `undefined`, `null`, `true`, `false` to English labels `Unknown`, `Yes`, `No`. Labels are literals, not i18n keys. Exports `TrinaryLogicProps`. |
| `VisualElement.ts.hbs` | Exports `VisualElement` (extends `NamedElement`, `LabeledElement`): optional `disabled`, `readonly`, `hiddenBy`, `enabledBy`. The last two are `string`. |
| `index.ts.hbs` | Barrel with `export *` from the ten modules above. |
