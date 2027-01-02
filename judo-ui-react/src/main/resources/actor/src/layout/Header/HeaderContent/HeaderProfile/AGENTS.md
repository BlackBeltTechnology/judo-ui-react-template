# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/Header/HeaderContent/HeaderProfile`

Profile button of the app bar, used only with authentication.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Exports `HeaderProfile`: avatar button with a grow popper holding `ProfilePopup`. Profile page opens through its dialog hook when `openInDialog`, else `navigate` to the route function named by the `calculateNavigationRoute` helper. `isAuthenticated` is unused. `useJudoNavigation` is imported even without a profile page. |
