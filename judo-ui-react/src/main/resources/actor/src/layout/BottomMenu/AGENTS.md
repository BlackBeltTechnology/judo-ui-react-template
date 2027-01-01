# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/layout/BottomMenu`

Mobile bottom navigation of the generated React actor: first three menu items plus an "Other" popover.

| File | Purpose |
| --- | --- |
| `index.tsx.hbs` | Exports `BottomMenu`: fixed bottom bar, first three items plus "Other" popover holding the rest (`slice(3)`). `handlePerform` calls `console.log`. `itemOther` is unused and slices from 4. `styled(AppBar)` is created inside render. `appBar.style.backgroundColor` is the string `primary`. |
