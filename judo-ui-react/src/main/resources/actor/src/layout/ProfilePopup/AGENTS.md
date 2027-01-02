# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/ProfilePopup`

Profile card content shared by the drawer, bottom and header profile widgets.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Exports `ProfilePopup` and `ProfilePopupProps`: card with application switch, profile, theme toggle and logout. `useAuth` from `react-oidc-context` is called even without authentication. `useJudoNavigation` import is unused. |
