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

describe('fileHandling reads the file name of the response', () => {
  const nameOf = (contentDisposition: string) => {
    vi.mocked(saveAsDownload).mockClear();
    const res = response(PDF);
    res.headers['content-disposition'] = contentDisposition;
    fileHandling().exportFile(res);
    return vi.mocked(saveAsDownload).mock.calls[0][1];
  };

  it('prefers the exact name', () => {
    expect(nameOf('attachment; filename="árvíztürö.pdf"; filename*=UTF-8\'\'%C3%A1rv%C3%ADzt%C5%B1r%C5%91.pdf')).toBe('árvíztűrő.pdf');
    expect(nameOf('attachment; filename="a_b.pdf"; filename*=UTF-8\'\'a%22b.pdf')).toBe('a"b.pdf');
  });

  it('works without an exact name', () => {
    expect(nameOf('attachment;filename="stars.xlsx"')).toBe('stars.xlsx');
  });

  it('does not take a part of the name for the exact name', () => {
    expect(nameOf('attachment; filename="a; filename*=UTF-8\'\'b.pdf"')).toBe("a; filename*=UTF-8''b.pdf");
  });
});
