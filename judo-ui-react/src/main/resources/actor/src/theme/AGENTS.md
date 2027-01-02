# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/theme`

MUI theme sources for the React UI: the `index.tsx` theme assembly, the palette, typography, density and per-component `index.ts.*.fragment.hbs` overrides. Fragment headers name the override file a user creates to replace them.

| File | Purpose |
| --- | --- |
| `SubThemeWrapper.tsx.hbs` | `SubThemeWrapper` component and `SubThemeHook` type. Finds a hook service by `name=subTheme` with `useTrackService` and wraps children in `ThemeProvider` with `createTheme(deepmerge(...))`. |
| `animations.tsx.hbs` | `SlideUpTransition` (forwardRef Slide up) and `PageContainerTransition` (Slide right plus Fade). `PageContainerTransition` reads `wrapper.current` during render, so the first render has a null `container`. Timings come from `~/config/general`. |
| `density.ts.hbs` | Exports `density: Density` with spacing, font size, button and input sizes, border radius, margins and card padding. `spacingMultiplier` and `fontSize` are used by the theme options and typography. |
| `extras.ts.hbs` | Exports `mainContainerPadding`: flex column layout, `marginTop` and `marginBottom` as functions of `theme.spacing(...)`. |
| `fonts.tsx.hbs` | Exports `getDefaultFontName()`, which always returns `'Roboto'`. The `Plus Jakarta Sans` line and the font import are commented out. |
| `index.css.hbs` | Declares `@font-face` for `Plus Jakarta Sans` from a local name or a TTF under `../custom/assets/fonts/`. Does not select the font; `getDefaultFontName` does. |
| `index.ts.extra-components.fragment.hbs` | Empty override slot for `components` in `index.tsx`. Only two comment lines. |
| `index.ts.mui-app-bar.fragment.hbs` | `MuiAppBar` `colorPrimary` background from `paletteTheme.palette.background.default`. `paletteTheme` comes from the `baseTheme` function in `index.tsx`. |
| `index.ts.mui-autocomplete.fragment.hbs` | `MuiAutocomplete` defaults (`fullWidth`, `variant: 'filled'`, `color: 'secondary'`) and root overrides for `.AggregationInputButtonGroup`, `.TagsButtonGroup` and `.JUDO-readOnly`. Positions use `calc(50% - 14px)`. |
| `index.ts.mui-avatar.fragment.hbs` | `MuiAvatar` root with fixed `width: 32` and `height: 32`. |
| `index.ts.mui-button.fragment.hbs` | `MuiIconButton`, `MuiButton` (`size: density.buttonSize`, `borderRadius: density.borderRadius`) and `MuiToggleButtonGroup`. `density` is imported by `index.tsx`. |
| `index.ts.mui-card.fragment.hbs` | `MuiCard` root at 100% width and height, and `MuiCardContent` padding `1rem`, with `paddingBottom: '2rem'` on `:last-child`. |
| `index.ts.mui-chip.fragment.hbs` | `MuiChip` root height and `label` font size per breakpoint. Both scale by `scaleXs` to `scaleXl`; only the font size also uses `density.fontSize`. `breakpoints` is declared in `index.tsx`. |
| `index.ts.mui-data-grid-pro.fragment.hbs` | `MuiDataGridPro` root `border: 'none'`. Included only when `isMUILicensePlanPro` is set in `index.tsx`. Indented with four spaces, unlike the other fragments. |
| `index.ts.mui-data-grid.fragment.hbs` | `MuiDataGrid` `root` with `border: 'none'`, which removes the grid outline. Always included by `index.tsx`. The pro grid has a separate `index.ts.mui-data-grid-pro.fragment.hbs`. |
| `index.ts.mui-dialog.fragment.hbs` | `MuiDialogTitle` and `MuiDialogContent`: font size and padding per breakpoint, content background `paletteTheme.palette.background.default`. |
| `index.ts.mui-divider.fragment.hbs` | `MuiDivider` root background `rgb(255,255,255,0.15)` and `middle` margins of 8. |
| `index.ts.mui-drawer.fragment.hbs` | `MuiDrawer` `paper`: no border and a fixed `boxShadow`. |
| `index.ts.mui-form-control.fragment.hbs` | `MuiFormControl` margin 0, `MuiFormControlLabel` checkbox label font size per breakpoint, `MuiFormLabel` asterisk `red` and `.Mui-required` weight 900. |
| `index.ts.mui-icon.fragment.hbs` | `MuiIcon` with an empty `root: {}` override. Changes nothing. |
| `index.ts.mui-input-base.fragment.hbs` | `MuiInputBase` (`size` from `density.inputBaseSize`, font size per breakpoint, read-only borders removed) and `MuiInputLabel` colour and weight 500. |
| `index.ts.mui-list.fragment.hbs` | `MuiList` (`dense` from `density.isListDense`, subheader colour) and `MuiListItemIcon` `minWidth: '34px'`. |
| `index.ts.mui-paper.fragment.hbs` | `MuiPaper` `rounded` override: fixed literal `boxShadow`; `borderRadius` from `density.borderRadius`. |
| `index.ts.mui-radio.fragment.hbs` | `MuiRadio` default `color: 'secondary'`. |
| `index.ts.mui-select.fragment.hbs` | `MuiSelect` `filled` variant: transparent background on `&:focus`. |
| `index.ts.mui-stack.fragment.hbs` | `MuiStack` root function forcing the direct children of a `.force-full-width` stack to 100% width with `!important`. The end comment names an `mui-grid` fragment file, not this one. |
| `index.ts.mui-tab.fragment.hbs` | `MuiTab` `styleOverrides`: breakpoint keys with `minHeight`, margins and paddings sit directly in `styleOverrides`, not in a slot such as `root`, so MUI does not apply them. `root` colours `.JUDO-nestedError` with `paletteTheme.palette.error.main`. |
| `index.ts.mui-text-field.fragment.hbs` | `MuiTextField` and `MuiPickersTextField` defaults (`fullWidth`, `variant: 'filled'`, `color: 'secondary'`) and transparent backgrounds for `.JUDO-viewMode`, `Mui-readOnly` and `Mui-disabled`. |
| `index.ts.mui-tooltip.fragment.hbs` | `MuiTooltip` `tooltip` `borderRadius: 4`. |
| `index.ts.theme-options.fragment.hbs` | Theme options: `spacing` from `density.spacingMultiplier`, `typography` from `typography(...)` with a `button` override, and `mixins.MuiDataGrid`. `button.lineHeight` uses `scaleXs` at every breakpoint, while `fontSize` uses the matching scale. |
| `index.tsx.hbs` | Template for `index.tsx`: `baseTheme(paletteTheme, scaleXs … scaleXl)` assembles the palette, theme options and component fragments. `ThemeCustomization` picks light or dark palette from `useConfig().mode`. `amber`, `deepOrange` and `grey` are imported but unused here. |
| `palette.ts.extra-attributes.fragment.hbs` | Override slot for extra top-level `createTheme` attributes in `palette.ts`. Only a comment line. |
| `palette.ts.extra-imports.fragment.hbs` | Override slot for extra imports in `palette.ts`. Only a comment line. |
| `palette.ts.extra-palette-attributes.fragment.hbs` | Override slot for extra `palette` attributes in `palette.ts`. Only a comment line. |
| `palette.ts.hbs` | Exports `paletteThemeLight` (colours from `application.theme.*` with hard-coded fallbacks) and `paletteThemeDark` (hard-coded, marked `WIP`). Both add `subtitleColor`. |
| `table-row-highlighting.ts.hbs` | Exports `TABLE_ROW_HIGHLIGHTING_HOOK_INTERFACE_KEY`, row styler types and `transformRowStylings`. `createRowThemes` always passes `'light'`, so the dark branch of the colour helpers never runs. |
| `types.ts.hbs` | Exports the `Density` interface. Required: `spacingMultiplier`, `fontSize`, `buttonSize`, `inputBaseSize`, `borderRadius`. Margins, `dataGridDensity` and `isListDense` are optional. |
| `typography.ts.hbs` | Exports `typography(...)` returning `TypographyVariantsOptions` for `h1`–`h6`, caption, body, subtitle, overline and button. `lineHeight` values are unitless while `fontSize` values are `rem`. The `button` key is overwritten by the theme options. |
