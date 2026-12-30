// @vitest-environment happy-dom

import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { act, type ReactElement, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { autoFocusRefDelay } from '~/config';
import ViewMatterForm from './ViewMatterForm';

vi.mock('@pandino/react-hooks', () => ({ useTrackService: () => ({}) }));
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
vi.mock('~/components', () => ({
  DropdownButton: () => null,
  MdiIcon: () => null,
  TooltipContent: () => null,
  useJudoNavigation: () => ({}),
}));
vi.mock('~/components/dialog', () => ({ useConfirmDialog: () => ({}) }));
vi.mock('~/components/widgets', () => ({
  DebouncedNumericInput: () => <input name="mass" />,
  // The form has no Select of its own, so its text field is one here
  DebouncedTextField: () => (
    <TextField select value="a">
      <MenuItem value="a">A</MenuItem>
    </TextField>
  ),
  Tags: () => null,
}));
vi.mock('~/hooks', () => ({ useConfirmationBeforeChange: () => undefined }));
vi.mock('~/l10n/l10n-context', () => ({ useL10N: () => ({ locale: 'en-US' }) }));
vi.mock('~/utilities', () => ({ isErrorOperationFault: () => false, useErrorHandler: () => () => undefined }));

const form = (
  <ViewMatterForm
    refreshCounter={0}
    isLoading={false}
    actions={{}}
    data={{ __identifier: 'm', __signedIdentifier: 's', __entityType: 'Matter', type: 'dark' }}
    isFormUpdateable={() => true}
    isFormDeleteable={() => true}
    storeDiff={() => undefined}
    editMode
    validation={new Map()}
    setValidation={() => undefined}
    submit={async () => undefined}
  />
);

let root: Root;
const open = (element: ReactNode) => act(async () => root.render(element));
const find = (selector: string) => {
  const element = document.querySelector<HTMLElement>(selector);
  if (!element) throw new Error(`${selector} not found`);
  return element;
};
const focus = (selector: string) => act(async () => find(selector).focus());
const waitForTimer = () => act(() => new Promise<void>((resolve) => setTimeout(resolve, autoFocusRefDelay + 100)));

const firstField = 'input[name="type"]';
const select = 'div[role="combobox"]';

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  root = createRoot(document.body.appendChild(document.createElement('div')));
});
afterEach(async () => {
  await act(async () => root.unmount());
  document.body.replaceChildren();
});

it('focuses the first field of an untouched form', async () => {
  await open(form);
  await waitForTimer();
  expect(document.activeElement).toBe(find(firstField));
});

it('leaves the focus in another input', async () => {
  await open(form);
  await focus('input[name="mass"]');
  await waitForTimer();
  expect(document.activeElement).toBe(find('input[name="mass"]'));
});

it('leaves the focus in a select', async () => {
  await open(form);
  await focus(select);
  await waitForTimer();
  expect(document.activeElement).toBe(find(select));
});

it('leaves the focus in the open list of a select', async () => {
  await open(form);
  await act(async () => {
    find(select).dispatchEvent(new MouseEvent('mousedown', { bubbles: true, button: 0 }));
  });
  await waitForTimer();
  expect(find('[role="listbox"]').contains(document.activeElement)).toBe(true);
});

it.each<[string, ReactElement, string]>([
  ['the dialog container', <Dialog key="d" open>{form}</Dialog>, '.MuiDialog-container'],
  ['a field outside the form', <div key="o"><input name="outside" />{form}</div>, 'input[name="outside"]'],
])('focuses the first field when %s has the focus', async (_, element, focused) => {
  await open(element);
  if (document.activeElement !== find(focused)) await focus(focused);
  expect(document.activeElement).toBe(find(focused));
  await waitForTimer();
  expect(document.activeElement).toBe(find(firstField));
});
