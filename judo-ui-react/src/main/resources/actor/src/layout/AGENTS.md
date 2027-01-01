# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout`

Page shell of the generated React actor: the `Layout` route component with header, drawer, bottom menu and footer, plus scroll and transition helpers.

| File | Purpose |
| --- | --- |
| `Footer.tsx.hbs` | Exports `Footer` and `FOOTER_TEXT_HOOK_INTERFACE_KEY`. Shows text from the `FooterTextHook` service when registered, else the application title and current year. |
| `ScrollToTop.tsx.hbs` | Exports `ScrollToTop`: smooth scroll to top after each `location` change, via a 200 ms `setTimeout` that is never cleared on unmount. |
| `Transitions.tsx.hbs` | Exports `Transitions` (`type` grow, collapse, fade, slide, zoom; `position` sets `transformOrigin`) and `PopupTransition`. An unknown `type` renders only the wrapping `Box`, with no child. |
| `index.tsx.hbs` | Exports `Layout`: renders `Header`, `Drawer`, `BottomMenu`, `Footer` around `Outlet`. With authentication, waits for `principal` and shows `AuthErrorBox` on `errorCode`. Calls `useLayoutHelper` twice. |
