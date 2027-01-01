import { beforeEach, describe, expect, it, vi } from 'vitest';
import { isErrorNestedValidationError, useErrorHandler } from '~/utilities/error-handling';

const showErrorSnack = vi.hoisted(() => vi.fn());
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
vi.mock('@pandino/react-hooks', () => ({ useTrackService: () => ({ service: undefined }) }));
vi.mock('~/components/dialog', () => ({ useFaultDialog: () => vi.fn() }));
vi.mock('~/hooks', () => ({ useSnacks: () => ({ showErrorSnack }) }));

const badRequest = (data: any) => ({ isAxiosError: true, response: { status: 400, data } });

const handle = (data: any, dataPath?: string) => {
  const setValidation = vi.fn();
  useErrorHandler()<any>(badRequest(data), { setValidation }, undefined, dataPath);
  return { toast: showErrorSnack.mock.calls.map((call) => call[0]), validation: setValidation.mock.calls[0]?.[0] };
};

describe('useErrorHandler with status 400', () => {
  beforeEach(() => {
    showErrorSnack.mockClear();
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it.each([
    ['object', { level: 'ERROR', code: 'INVALID_JSON', details: {} }],
    ['empty list', []],
    ['text', 'Bad Request'],
    ['empty body', ''],
    ['no body', undefined],
    ['null', null],
  ])('shows a message without a validation list: %s', (_name, data) => {
    expect(handle(data)).toEqual({ toast: ['judo.error.technical'], validation: undefined });
  });

  it('shows a message for an error without a location', () => {
    expect(handle([{ code: 'A' }])).toEqual({ toast: ['judo.error.validation-failed'], validation: undefined });
  });

  it('marks the fields, also when one error has no location', () => {
    const { toast, validation } = handle([{ code: 'A' }, { code: 'B', location: 'name' }]);

    expect(toast).toEqual(['judo.error.validation-failed']);
    expect([...validation]).toEqual([['name', 'judo.error.validation-failed.B']]);
  });

  it('marks the fields of a relation', () => {
    const { validation } = handle([{ code: 'A' }, { code: 'B', location: 'owner.name' }], 'owner');

    expect([...validation]).toEqual([['name', 'judo.error.validation-failed.B']]);
  });
});

describe('isErrorNestedValidationError', () => {
  it('accepts errors without a location', () => {
    expect(isErrorNestedValidationError(badRequest([{ code: 'A' }]), 'owner')).toBe(false);
    expect(
      isErrorNestedValidationError(badRequest([{ code: 'A' }, { code: 'B', location: 'owner.name' }]), 'owner'),
    ).toBe(true);
  });
});
