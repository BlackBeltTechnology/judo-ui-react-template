import { describe, expect, it } from 'vitest';
import {
  ROW_ACTION_ROLE_OVERFLOW,
  resolveTransferId,
  isNewRow,
  buildFieldButtonTestId,
  buildFieldOptionTestId,
  buildFieldTestId,
  buildFieldMenuItemTestId,
  buildSelectorTestId,
  buildProfileTestId,
  buildTableGridTestId,
  buildTableLoadingTestId,
  buildCellButtonTestId,
  buildFilterPanelColumnOptionTestId,
  buildFilterPanelRoleTestId,
  buildFilterPanelRowRemoveTestId,
  buildButtonGroupTestId,
  buildButtonGroupDropdownTestId,
  buildTablePaginationTestId,
  buildTablePaginationPageSizeOptionTestId,
  buildCellTestId,
  buildFilterPanelColumnInputTestId,
  buildFilterPanelOperatorInputTestId,
  buildFilterPanelTestId,
  buildFilterPanelValueInputTestId,
  buildNativeInputTestId,
  buildFixedFilterTestId,
  buildFixedFiltersTestId,
  buildRowActionTestId,
  buildRowTestId,
  buildSelectionCellTestId,
  buildTableTestId,
} from './transfer-id';

const table = 'Galaxies';
const row: import('./transfer-id').TransferIdSource = { __identifier: 'sid-1' };

describe('buildRowActionTestId', () => {
  it('emits the canonical row-scoped action grammar', () => {
    expect(buildRowActionTestId(table, row, 'delete')).toBe('table::Galaxies::row::sid-1::action::delete');
  });

  it('is prefixed by the row test id', () => {
    expect(buildRowActionTestId(table, row, 'view')).toBe(`${buildRowTestId(table, row)}::action::view`);
  });

  it('supports the reserved overflow role for the dropdown trigger', () => {
    expect(ROW_ACTION_ROLE_OVERFLOW).toBe('overflow');
    expect(buildRowActionTestId(table, row, ROW_ACTION_ROLE_OVERFLOW)).toBe(
      'table::Galaxies::row::sid-1::action::overflow',
    );
  });

  it('never emits the legacy ::button:: form', () => {
    expect(buildRowActionTestId(table, row, 'delete')).not.toContain('::button::');
  });

  it('falls back to the positional index when the row has no identity', () => {
    expect(buildRowActionTestId(table, {}, 'delete', 3)).toBe('table::Galaxies::row::idx-3::action::delete');
  });

  it('rejects an empty or unknown role segment', () => {
    expect(() => buildRowActionTestId(table, row, '')).toThrow();
    expect(() => buildRowActionTestId(table, row, 'unknown')).toThrow();
  });
});

describe('buildFixedFilterTestId', () => {
  it('emits the runtime fixed-filter grammar', () => {
    expect(buildFixedFiltersTestId(table)).toBe('table::Galaxies::fixed-filters');
    expect(buildFixedFilterTestId(table, 'discovered')).toBe('table::Galaxies::fixed-filter::discovered');
  });
});

describe('buildFilterPanelTestId', () => {
  it('is scoped under the table test id', () => {
    expect(buildFilterPanelTestId(table)).toBe('table::Galaxies::filter-panel');
    expect(buildFilterPanelTestId(table)).toBe(`${buildTableTestId(table)}::filter-panel`);
  });

  it('emits the column, operator and value input variants', () => {
    expect(buildFilterPanelColumnInputTestId(table)).toBe('table::Galaxies::filter-panel::column');
    expect(buildFilterPanelOperatorInputTestId(table)).toBe('table::Galaxies::filter-panel::operator');
    expect(buildFilterPanelValueInputTestId(table)).toBe('table::Galaxies::filter-panel::value');
  });

  it('appends the native input role to a composite editor id', () => {
    expect(buildNativeInputTestId(buildFilterPanelValueInputTestId(table, 0))).toBe(
      'table::Galaxies::filter-panel::row::0::value::input',
    );
  });

  it('falls back to unknown for a missing table id', () => {
    expect(buildFilterPanelTestId(undefined)).toBe('table::unknown::filter-panel');
  });
});

describe('buildSelectionCellTestId', () => {
  it('delegates to buildCellTestId with the MUI selection field name', () => {
    expect(buildSelectionCellTestId(table, row)).toBe(buildCellTestId(table, row, '__check__'));
    expect(buildSelectionCellTestId(table, row)).toBe('table::Galaxies::row::sid-1::cell::__check__');
  });

  it('threads the positional index through', () => {
    expect(buildSelectionCellTestId(table, {}, 7)).toBe(buildCellTestId(table, {}, '__check__', 7));
  });
});

describe('named control builders', () => {
  it('preserves every existing control id', () => {
    expect(buildFieldButtonTestId('field', 'clear-all')).toBe('field::field::button::clear-all');
    expect(buildFieldOptionTestId('field', 'true')).toBe('field::field::option::true');
    expect(buildFieldOptionTestId('f', null)).toBe(buildFieldTestId('f', 'option::null'));
    expect(buildFieldMenuItemTestId('field', 'item')).toBe('field::field::menu::item::item');
    expect(buildSelectorTestId('field')).toBe('field::field::selector');
    expect(buildSelectorTestId('field', 'confirm')).toBe('field::field::selector::confirm');
    expect(buildProfileTestId('bottom')).toBe('bottom-profile');
    expect(buildProfileTestId('drawer')).toBe('drawer-profile');
    expect(buildTableGridTestId(table)).toBe('table::Galaxies::grid');
    expect(buildTableLoadingTestId(table)).toBe('table::Galaxies::loading');
    expect(buildCellButtonTestId(table, row, 'name', 'download')).toBe('table::Galaxies::row::sid-1::cell::name::button::download');
    expect(buildFilterPanelColumnOptionTestId(table, 'name')).toBe('table::Galaxies::filter-panel::column::name');
    expect(buildFilterPanelRoleTestId(table, 'confirm')).toBe('table::Galaxies::filter-panel::confirm');
    expect(buildFilterPanelRowRemoveTestId(table, 2)).toBe('table::Galaxies::filter-panel::row::2::remove');
  });
});

describe('transfer input guards', () => {
  it('accepts typed rows and rejects absent or primitive inputs without casts', () => {
    expect(resolveTransferId(row)).toBe('sid-1');
    expect(resolveTransferId(null, 2)).toBe('idx-2');
    expect(resolveTransferId(42, 2)).toBe('idx-2');
    expect(resolveTransferId('row')).toBe('idx-undefined');
    expect(isNewRow(null)).toBe(false);
    expect(isNewRow(row)).toBe(false);
  });
});

describe('buildButtonGroupTestId', () => {
  it('emits the runtime button-group grammar', () => {
    expect(buildButtonGroupTestId('ops')).toBe('button-group::ops');
    expect(buildButtonGroupDropdownTestId('ops')).toBe('button-group::ops::dropdown');
  });
});

describe('buildTablePaginationTestId', () => {
  it('emits the pager and its parts', () => {
    expect(buildTablePaginationTestId(table)).toBe('table::Galaxies::pagination');
    expect(buildTablePaginationTestId(table, 'next')).toBe('table::Galaxies::pagination::next');
    expect(buildTablePaginationPageSizeOptionTestId(table, 25)).toBe('table::Galaxies::pagination::page-size::option::25');
  });
});
