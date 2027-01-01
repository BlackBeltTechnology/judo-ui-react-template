# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/Header/HeaderContent/HeaderProfile`

Profile button of the app bar, used only with authentication.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Exports `HeaderProfile`: avatar button with a grow popper holding `ProfilePopup`. Profile page opens through the dialog hook or `routeTo` call, but the import is `calculateNavigationRoute`. `isAuthenticated` is unused. `useJudoNavigation` is imported even without a profile page. |
