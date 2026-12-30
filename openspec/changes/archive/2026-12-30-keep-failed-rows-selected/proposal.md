## Why

When a bulk action fails for some rows, the table loses the selection, and the user cannot see or retry the failed rows. When the dialog is closed with Escape after a run, the data is not refreshed, and rows that are already removed stay selected and go into the next bulk action. A lazy table also loses its selection when the request of Clear fails.

JNG-6525 made the reset of the selection work and says that no row is selected after a bulk action. This change narrows that scenario to a run in which every row succeeded.

## What Changes

- After a bulk action only the rows that did not succeed stay selected, in lazy and eager tables.
- Closing the bulk dialog with Escape refreshes the data like the Close buttons do.
- If the dialog is closed during the run, the refresh waits for the last row.
- A Clear whose request fails keeps the selection of a lazy table.

## Capabilities

### Modified Capabilities
- `data-tables`: selection after a bulk action and after Clear. The scenario "Selection after a bulk action" of JNG-6525 now covers only a full success.

## Impact

Jira: JNG-6522.

`useCRUDDialog`, the three bulk actions, `ClearAction`, `LazyTable`, `EagerTable`. `DialogResult` gets the optional field `failed`; the `onClose` callback of `useCRUDDialog` gets an optional second parameter and is called when the last row is finished; the generated Clear action returns `boolean | void`. A custom bulk action that returns no `failed` rows empties the selection.
