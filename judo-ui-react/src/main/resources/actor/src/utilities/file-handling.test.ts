import type { AxiosHeaderValue, AxiosResponse } from 'axios';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fileHandling } from '~/utilities/file-handling';
import { downloadType, GENERIC_MEDIA_TYPE, saveAsDownload } from '~/utilities/file-preview-model';

type DownloadResponse = Pick<AxiosResponse<Blob>, 'status' | 'data' | 'headers'>;

const accessService = vi.hoisted(() => ({ downloadFile: vi.fn() }));

// no renderer: the hook only reads translation and dialog helpers, so plain stubs stand in for them
vi.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));
vi.mock('~/components', () => ({ MdiIcon: () => null }));
vi.mock('~/components/dialog', () => ({ useDialog: () => [vi.fn(), vi.fn()] }));
vi.mock('~/utilities/file-preview', () => ({ FilePreview: () => null }));
vi.mock('~/services/data-axios/JudoAxiosProvider', () => ({ judoAxiosProvider: {} }));
vi.mock('~/services/data-axios/AccessServiceImpl', () => ({
  AccessServiceImpl: class {
    downloadFile = accessService.downloadFile;
  },
}));
vi.mock('~/utilities/file-preview-model', async (importOriginal) => ({
  ...(await importOriginal<typeof import('~/utilities/file-preview-model')>()),
  saveAsDownload: vi.fn(),
}));

const PDF = 'application/pdf';
const FILE_NAME = 'report.pdf';

const response = (contentType: AxiosHeaderValue, status = 200): DownloadResponse => ({
  status,
  data: new Blob(['%PDF']),
  headers: { 'content-disposition': `attachment; filename="${FILE_NAME}"`, 'content-type': contentType },
});

describe('fileHandling saves with the server content type', () => {
  beforeEach(() => {
    vi.mocked(saveAsDownload).mockClear();
    accessService.downloadFile.mockReset();
  });

  it('exportFile passes the response content type', () => {
    const res = response(PDF);
    fileHandling().exportFile(res);
    expect(saveAsDownload).toHaveBeenCalledWith(res.data, FILE_NAME, PDF);
  });

  it('exportFile hands a list-valued header on, and the save rule makes it a generic copy', () => {
    const res = response([PDF]);
    expect(() => fileHandling().exportFile(res)).not.toThrow();
    expect(saveAsDownload).toHaveBeenCalledWith(res.data, FILE_NAME, [PDF]);
    expect(downloadType([PDF])).toBe(GENERIC_MEDIA_TYPE);
  });

  it('exportFile still rejects a non-200 response', () => {
    expect(() => fileHandling().exportFile(response(PDF, 500))).toThrow();
    expect(saveAsDownload).not.toHaveBeenCalled();
  });

  it('downloadFile as attachment passes the response content type', async () => {
    const res = response(PDF);
    accessService.downloadFile.mockResolvedValue(res);
    await fileHandling().downloadFile({ attachment: 'token' }, 'attachment', 'attachment');
    expect(accessService.downloadFile).toHaveBeenCalledWith('token', 'attachment');
    expect(saveAsDownload).toHaveBeenCalledWith(res.data, FILE_NAME, PDF);
  });
});
