# AGENTS.md — `judo-ui-react/src/main/resources/actor/public/i18n`

Handlebars templates that render the runtime i18n resources (`translation` JSON objects) of the generated React app. Each `system_<locale>` file holds the built-in `judo.*` UI strings; the `application_default` files add application-specific keys.

| File | Purpose |
| --- | --- |
| `application_default.json.hbs` | Renders the application translation JSON. Emits `applications.<simpleName>` keys via `getAlternativeApplications`, includes `application_default_extra.fragment.hbs`, then loops `getApplicationTranslations`. Keys are written as `"{{ @key }}": "{{ this }}"`. |
| `application_default_extra.fragment.hbs` | Partial included by `application_default.json.hbs`. Holds one placeholder line `"__extra"`. It ends with a comma, so the including template must emit another key after it. |
| `system_default.json.hbs` | English base of the built-in `judo.*` UI strings. Keys under `{{# if application.authentication }}` render only with authentication. Values use escaped placeholders such as `\{{limit}}`. `MIN_LENGTH_VALIDATION_FAILED` reads `error.details.maxLength` where a minimum is meant. |
| `system_en-US.json.hbs` | Byte-identical copy of `system_default.json.hbs` (checked with cmp). Any change to the base must be mirrored here by hand. It repeats the `MIN_LENGTH_VALIDATION_FAILED` `maxLength` placeholder. |
| `system_hu-HU.json.hbs` | Hungarian translation of the `system_default` keys. It has `judo.component.Table.error.claer` where the base has `judo.component.Table.error.clear`, so the `clear` key has no Hungarian value. It repeats the `maxLength` placeholder in `MIN_LENGTH_VALIDATION_FAILED`. |
