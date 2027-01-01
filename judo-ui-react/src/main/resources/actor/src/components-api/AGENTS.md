# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/components-api`

Type-only public API of the generated React UI components, split into `components` and `dialog`. Mostly type-only: interfaces and enums. One runtime constant, `TRINARY_LOGIC` in `components/TrinaryLogic.ts.hbs`.

| File | Purpose |
| --- | --- |
| `index.ts.hbs` | Barrel with `export *` from `./components` and `./dialog`. Each of those directories has its own `index.ts` barrel. |
