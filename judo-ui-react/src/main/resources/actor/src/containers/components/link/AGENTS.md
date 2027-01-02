# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/containers/components/link`

Template for a generated to-one link component: a single relation field wrapping the `SingleRelationInput` widget, with action buttons built from the model.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Function `{{ componentName link }}`. Uses `SingleRelationInput` with `isEager` from the model, and a `refreshAction` for lazy links. Builds `buttonProps` from `link.actionButtonGroup.buttons`. The `refreshAction` catches errors with `console.error` and returns `null`. |
| `types.ts.hbs` | Types `...ActionDefinitions` (optional action callbacks, `on...BlurAction`, `is...Required`, `is...Disabled`, `is...Readonly`, `get...Mask`) and `...Props` (`ownerData`, `actions`, `storeDiff`, `submit`, `validationError`, `isDraft`). |
