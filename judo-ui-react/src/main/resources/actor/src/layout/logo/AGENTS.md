# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/logo`

Application logo shown in the drawer header.

| File | Purpose |
| --- | --- |
| `LogoIcon.tsx.hbs` | Exports `LogoIcon`: `img` of `iconSrc` from `useLogoProps`, sized to 100% height. |
| `LogoMain.tsx.hbs` | Exports `LogoMain`: `img` of `imgSrc` from `useLogoProps`. Accepts `reverse` but never reads it, so the prop has no effect. `...others` is unused. |
| `index.tsx.hbs` | Exports `LogoSection` and `LogoSectionProps`: `ButtonBase` link to `routeToDashboard()` or `to`, showing `LogoIcon` when `isIcon`, else `LogoMain`. |
