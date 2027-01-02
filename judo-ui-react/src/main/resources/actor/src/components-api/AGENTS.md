# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/components-api`

Public type API of the generated React UI components, split into `components` and `dialog`. Mostly interfaces and types. Runtime values: the `TRINARY_LOGIC` `Map` in `components/TrinaryLogic.ts.hbs` and the `FilterType` enum in `dialog/FilterDialog.ts.hbs`.

| File | Purpose |
| --- | --- |
| `index.ts.hbs` | Barrel with `export *` from `./components` and `./dialog`. Each of those directories has its own `index.ts` barrel. |
