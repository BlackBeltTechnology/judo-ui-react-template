# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/utilities/icons`

Generated icon-name helpers: maps legacy icon names and MIME types to the icon set used by the React UI.

| File | Purpose |
| --- | --- |
| `icon-mapping.ts.hbs` | Exports `iconMap`, `mapIcon(path)` and `mapMimeTypeIcon(type, subType?, fallback?)`. Archive subtypes `zip`, `vnd.rar`, `x-tar` and `x-7z-compressed` return `'presentation'`, the PowerPoint icon. Unknown types return `fallback || 'attachment'`. |
| `index.ts.hbs` | Barrel file: `export * from './icon-mapping'` only. |
