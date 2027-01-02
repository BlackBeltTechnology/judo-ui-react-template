# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/BottomMenu/BottomProfile`

Profile block shown in the bottom menu's "Other" popover.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Exports `BottomProfile`: avatar button opening `ProfilePopup` (theme toggle, profile page, logout). Profile page opens through its dialog hook when `openInDialog`, else `navigate` to the route function named by the `calculateNavigationRoute` helper. Padding is a ternary whose two branches are both `0.75`. |
