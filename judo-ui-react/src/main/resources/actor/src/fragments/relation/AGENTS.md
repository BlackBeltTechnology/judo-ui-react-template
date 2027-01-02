# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/fragments/relation`

Partial that emits MUI DataGrid column definitions for table columns.

| File | Purpose |
| --- | --- |
| `column.fragment.hbs` | Emits one DataGrid column object with `width`, `type`, `renderCell` or `valueFormatter`, and filter flags. Covers boolean, numeric, enumeration, timestamp, time, date, binary and relation. The relation `renderCell` hard-codes the type `ViewGalaxyStored`. |
