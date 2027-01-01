# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/Header/HeaderContent/Customization`

Theme settings panel of the app bar.

| File | Purpose |
| --- | --- |
| `ThemeMenuLayout.tsx.hbs` | Exports `ThemeMenuLayout`: radio group for vertical or horizontal menu orientation. Both branches of `handleContainerChange` are identical. `isHorizontal` and `onChangeMiniDrawer` are unused; `downLG` only feeds `isHorizontal`. |
| `ThemeMode.tsx.hbs` | Exports `ThemeMode`: light and dark radio group bound to `mode` from `useConfig`. `theme` is unused. |
| `ThemeWidth.tsx.hbs` | Exports `ThemeWidth`: fluid or container radio group. The change handler ignores the selected value and calls `onChangeContainer()`. |
| `index.tsx.hbs` | Exports `Customization`: settings drawer. Its opener button renders only when `localStorage` key `judo.experiment` is set. Sub-panels are memoized by `menuOrientation`, `mode` and `container`. |
