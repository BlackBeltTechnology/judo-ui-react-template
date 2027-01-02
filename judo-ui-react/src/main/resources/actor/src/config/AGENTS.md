# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/config`

Generated UI configuration constants: toast and timing values, table defaults and layout constants. `index.ts.hbs` re-exports the three value files.

| File | Purpose |
| --- | --- |
| `general.ts.hbs` | Toast config `generalToastConfig` and `toastConfig` (`success` and `warning` 2500 ms, `error` 5000 ms). Timing constants `debounceInputs` (200), `fadeTimeout`, `slideTimeout`, `dialogStackCloseDelay`, `autoFocusRefDelay`. |
| `index.ts.hbs` | Barrel: `export *` from `general`, `table` and `layout`. |
| `layout.ts.hbs` | Layout constants `DIVIDER_HEIGHT`, `DRAWER_WIDTH`, `MINI_DRAWER_WIDTH`, `SUBMENU_MIN_WIDTH`. Enums `ThemeMode`, `MenuOrientation`, `ThemeDirection`. Types `CustomizationProps`, `LayoutConfigProps`, `ScaleProps`. `defaultLayoutConfig.menuOrientation` comes from `menuLayout application`. `I18n` is `'en' \| 'hu'`, and its comment says it is not used yet. |
| `table.ts.hbs` | Table defaults: `baseColumnConfig`, `baseTableConfig` (`disableColumnFilter` from `isUseInlineColumnFilters`, `density` from `../theme/density`), `basePageSizeOptions`, column-width constants. `filterDebounceMs` is 400, while `debounceInputs` in `general.ts` is 200. |
