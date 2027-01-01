# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/Header`

Top app bar of the generated React actor.

| File | Purpose |
| --- | --- |
| `AppBarExtraStyles.tsx.hbs` | Exports `appBarExtraStyles(theme, open)`: primary-colored uppercase bar styles. `open` is never used. Declares `AppBarStyledProps` with `open : false`. `AppBarStyled.tsx.hbs` declares its own `AppBarStyledProps` with `open?: boolean` and does not import this one. |
| `AppBarStyled.tsx.hbs` | Exports `AppBarStyled`: MUI `AppBar` styled with `appBarExtraStyles`, width and margin transitions by `open`. `open` is not forwarded. Declares its own `AppBarStyledProps` with `open?: boolean`. |
| `index.tsx.hbs` | Exports `Header`: fixed app bar with drawer toggle (hidden in horizontal mode) and `HeaderContent`. Uses `AppBarStyled` above `lg`, plain `AppBar` below. `headerContent` memo has empty deps. |
