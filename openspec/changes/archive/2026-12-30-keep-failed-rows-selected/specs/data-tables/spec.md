## MODIFIED Requirements

### Requirement: Row Selection

The generator SHALL produce row selection functionality on tables.

`checkboxSelection = ENABLED` SHALL show a checkbox column. `checkboxSelection = DISABLED` SHALL hide checkboxes. `checkboxSelection = AUTO` SHALL show checkboxes only when bulk actions exist. `allowSelectMultiple = true` SHALL enable multi-row selection. Selected rows SHALL be available to bulk actions.

#### Scenario: Multi-row selection with checkboxes

- **WHEN** a table has `checkboxSelection = ENABLED` and `allowSelectMultiple = true`
- **THEN** a checkbox column is shown and multiple rows can be selected

#### Scenario: Select all rows

- **WHEN** the user clicks the checkbox in the table header
- **THEN** every row on the page of a lazy table, or every row matching the filters of an eager table, is selected and available to bulk actions
- **AND** a second click clears them

#### Scenario: Selection after a bulk action

- **WHEN** a bulk action succeeded for every selected row
- **THEN** no row is selected, and the next bulk action gets only the rows selected after it

## ADDED Requirements

### Requirement: Selection after a Bulk Action and Clear

After a bulk action the table SHALL keep only the rows selected that did not succeed. After a cancelled bulk action, or a Clear whose request failed, the selection SHALL NOT change. After a successful Clear no row SHALL be selected. The data SHALL be refreshed after every bulk action that was started, however its dialog is closed. When the dialog is closed while rows are still running, this SHALL wait until the last row is finished.

#### Scenario: Some rows fail

- **WHEN** a bulk action fails for one of two rows and the dialog is closed with a button or Escape
- **THEN** the data is refreshed and only the failed row stays selected

#### Scenario: Some rows fail after "select all"

- **WHEN** the user selects all rows with the checkbox in the table header, and a bulk action fails for some of them
- **THEN** only the failed rows stay selected

#### Scenario: The dialog is closed during the run

- **WHEN** the dialog is closed while the first of two rows is running, and both rows succeed later
- **THEN** the data is refreshed once, after the second row, and no row stays selected

#### Scenario: Clear fails

- **WHEN** the request of Clear on a lazy table fails
- **THEN** the selection stays
