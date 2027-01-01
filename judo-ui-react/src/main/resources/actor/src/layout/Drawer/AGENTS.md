# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/Drawer`

Side navigation of the generated React actor: permanent mini drawer on desktop, temporary drawer on small screens, and the horizontal bar variant.

| File | Purpose |
| --- | --- |
| `DrawerHeader.tsx.hbs` | Exports `DrawerHeader`: toolbar-height box with `LogoSection`, icon only when `open` is false. Padding and width switch on `isMenuOrientationHorizontal`. |
| `HorizontalBar.tsx.hbs` | Exports `HorizontalBar`: `Container` around `Navigation` for horizontal menus. Also defines `ElevationScroll`, which is never used. `theme` is unused. |
| `MiniDrawerStyled.tsx.hbs` | Exports `MiniDrawerStyled`: `Drawer` styled by `open` with `openedMixin` or `closedMixin`. `open` is not forwarded to the DOM. Closed width is `theme.spacing(7.5)`. |
| `index.tsx.hbs` | Exports `Drawer` and `DrawerProps`. Renders `MiniDrawerStyled` when not `downSM`, else MUI `Drawer` as temporary. `size` changes set the mini state through `drawerTier`. `drawerHeader` memo uses deps `[!miniDrawer]`. |
