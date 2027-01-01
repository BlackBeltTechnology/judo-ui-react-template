# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/l10n`

Localization of the generated React actor: the locale context with i18n and date-fns setup, and the decimal and thousand separators per locale.

| File | Purpose |
| --- | --- |
| `l10n-context.tsx.hbs` | Exports `L10NProvider`, `useL10N`, `locales`, `L10NTranslationProvider`. Translations come from the `L10NTranslationProvider` service or from `i18n/system_<locale>.json` and `application_<locale>.json`. Sets `Accept-Language` through an axios request interceptor. Fetch errors are only logged. |
| `separators.ts.hbs` | Exports `decimalSeparators` and `thousandSeparator`, per-locale maps for `en-US` and `hu-HU` (`.`/`,` and `,`/space). No other locale is covered. |
