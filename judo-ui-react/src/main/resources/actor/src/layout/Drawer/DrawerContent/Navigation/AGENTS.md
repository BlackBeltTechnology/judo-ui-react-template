# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/Drawer/DrawerContent/Navigation`

Menu tree of the generated React actor: types, the `useMenus` builder, and the group, collapse and item components.

| File | Purpose |
| --- | --- |
| `NavCollapse.tsx.hbs` | Exports `NavCollapse` and `NavCollapseProps`: expandable group, popper submenu in mini drawer or horizontal mode. Horizontal branch uses icon name `chavron-right`, a misspelling of `chevron-right`. |
| `NavGroup.tsx.hbs` | Exports `NavGroup` and `NavGroupProps`: titled list of children, or in horizontal mode a button opening a `PopperStyled` submenu on click or on hover when `menuBehaviour.mouseOverOpenClose`. Unknown child type renders 'Menu Items Error'. |
| `NavItem.tsx.hbs` | Exports `NavItem`, `NavItemType` and `NavItemProps`. `LinkComponent` is created in render, so it remounts every render. `bgcolor: 'grey:300'` is not a palette key. The `try` does not catch async `onClick` rejections. |
| `ScrollableMenu.tsx.hbs` | Exports `ScrollableMenu`: horizontal scroller with left and right `IconButton`s moving 300 px. Button visibility is set from `scrollLeft` on mount and 300 ms after each click. |
| `index.tsx.hbs` | Exports `Navigation`, `MENU_ITEMS_CUSTOMIZER_HOOK_INTERFACE_KEY`, `MenuItemsCustomizerHook`, `NavigationDirection`. With authentication, filters by `hiddenBy` against the principal. `lastItemIndex` and its `slice` are redundant. |
| `menu-items-recurse.fragment.hbs` | Partial emitting one `NavItemType` object literal per item, recursing into `items`. Labels go in single quotes through `{{ }}`, which HTML-escapes apostrophes. |
| `menu-items.tsx.hbs` | Exports `useMenus`, returning `NavItemType[]`. Builds the tree from `navigationController`, with `useMemo`-wrapped service impls and dialog hooks per action. |
| `menuCustomization.ts.hbs` | Exports `MENU_ACTIONS_HOOK_INTERFACE_KEY` and `MenuActionsHook`, the service hook type for custom menu actions. Emits a placeholder without menu operations. |
| `menuTypes.ts.hbs` | Exports `MenuPageActions`, the action map of the navigation controller; `post<Action>` exists only for actions without input. Emits a placeholder without menu operations. |
