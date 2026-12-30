import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { CRUDDialogProps } from './useCRUDDialog';
import { useCRUDDialog } from './useCRUDDialog';

interface OpenedDialog {
  onClose: (event: object, reason: string) => void;
  children: ReactElement<CRUDDialogProps>;
}

const dialog = vi.hoisted(() => ({ create: vi.fn(), close: vi.fn() }));
vi.mock('~/components/dialog', () => ({ useDialog: () => [dialog.create, dialog.close] }));
vi.mock('~/components/MdiIcon', () => ({ MdiIcon: () => null }));
vi.mock('~/hooks', () => ({ useSnacks: () => ({}) }));
vi.mock('~/utilities', () => ({ isErrorOperationFault: () => false }));

const a = { __identifier: 'a', __signedIdentifier: 'signed-a' };
const b = { __identifier: 'b', __signedIdentifier: 'signed-b' };

const open = (failing: string[], firstRow?: Promise<void>) => {
  const onClose = vi.fn();
  useCRUDDialog()({
    dialogTitle: 'Remove',
    itemTitleFn: (item) => item.__identifier,
    selectedItems: [a, b],
    action: async (item, successHandler, errorHandler) => {
      if (item === a) await firstRow;
      if (failing.includes(item.__identifier)) {
        errorHandler(new Error('failed'));
      } else {
        successHandler();
      }
    },
    onClose,
  });
  const opened: OpenedDialog = dialog.create.mock.lastCall![0];
  const { action, close, queueItems } = opened.children.props;
  const run = async () => {
    for (const item of queueItems) {
      await action(
        item.data,
        () => undefined,
        () => undefined,
      );
    }
  };
  return { onClose, run, close: () => close(true), escape: () => opened.onClose({}, 'escapeKeyDown') };
};

describe('useCRUDDialog', () => {
  beforeEach(() => vi.clearAllMocks());

  it('reports no failed row when every row succeeds', async () => {
    const { onClose, run, close } = open([]);
    await run();
    close();
    expect(onClose).toHaveBeenCalledExactlyOnceWith(true, []);
  });

  it.each(['close', 'escape'] as const)('reports only the failed rows after a partial failure (%s)', async (way) => {
    const opened = open(['b']);
    await opened.run();
    opened[way]();
    expect(opened.onClose).toHaveBeenCalledExactlyOnceWith(true, [b]);
  });

  it('reports every row when all fail', async () => {
    const { onClose, run, close } = open(['a', 'b']);
    await run();
    close();
    expect(onClose).toHaveBeenCalledExactlyOnceWith(true, [a, b]);
  });

  it('drops a row that succeeds on the second try', async () => {
    const failing = ['b'];
    const { onClose, run, close } = open(failing);
    await run();
    failing.pop();
    await run();
    close();
    expect(onClose).toHaveBeenCalledExactlyOnceWith(true, []);
  });

  it.each([
    ['close', [], []],
    ['escape', ['b'], [b]],
  ] as const)('waits for the running rows after %s', async (way, failing, expected) => {
    let finishFirst = () => {};
    const firstRow = new Promise<void>((resolve) => {
      finishFirst = resolve;
    });
    const opened = open([...failing], firstRow);
    const running = opened.run();
    opened[way]();
    opened[way]();
    expect(opened.onClose).not.toHaveBeenCalled();
    expect(dialog.close).toHaveBeenCalledOnce();

    finishFirst();
    await running;
    expect(opened.onClose).toHaveBeenCalledExactlyOnceWith(true, expected);
  });

  it('asks for no refresh when nothing was run', () => {
    const { onClose, escape } = open([]);
    escape();
    expect(onClose).toHaveBeenCalledExactlyOnceWith(false, [a, b]);
  });
});
