import type { ButtonProps } from '@mui/material/Button';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { previewKind, saveAsDownload } from '~/utilities/file-preview-model';
import { TypedPreview } from '~/utilities/file-preview';

// TypedPreview's click handlers take no event, so the mock calls them without one
type MockButtonProps = Pick<ButtonProps, 'children'> & { onClick?: () => void; 'data-testid'?: string };

const DOWNLOAD_TEST_ID = 'file-download';

// no DOM: a plain <button> stands in for the MUI Button and hands its click handler to the test, keyed by test id
const clicks = vi.hoisted(() => new Map<string, () => void>());
vi.mock('@mui/material/Button', () => ({
  default: ({ onClick, children, 'data-testid': testId }: MockButtonProps) => {
    if (onClick && testId) clicks.set(testId, onClick);
    return <button type="button" data-testid={testId}>{children}</button>;
  },
}));

const clickDownload = () => {
  expect(clicks.has(DOWNLOAD_TEST_ID)).toBe(true);
  clicks.get(DOWNLOAD_TEST_ID)?.();
};
vi.mock('~/utilities/file-preview-model', async (importOriginal) => ({
  ...(await importOriginal<typeof import('~/utilities/file-preview-model')>()),
  saveAsDownload: vi.fn(),
}));

// server-side render: no DOM needed, and the first render of every kind that has to be inert is synchronous
const html = (fileName: string, fileType: string, blob: Blob = new Blob(['<script>1</script>'])) =>
  renderToStaticMarkup(
    <TypedPreview blob={blob} fileName={fileName} fileType={fileType} plan={previewKind(fileName, fileType)} height={100} />,
  );

const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

describe('TypedPreview', () => {
  beforeEach(() => {
    clicks.clear();
    vi.mocked(saveAsDownload).mockClear();
  });

  it.each([
    ['x.html', 'text/html'],
    ['x.svg.html', 'text/html'],
    ['x.xml', 'text/xml'],
    ['x.xhtml', 'application/xhtml+xml'],
    ['x.mp4', 'video/mp4,text/html'],
    ['unknown.bin', 'application/octet-stream'],
  ])('%s as %s shows "no preview" and never an iframe or the file', (name, type) => {
    const out = html(name, type);
    expect(out).toContain('data-testid="file-no-preview"');
    expect(out).toContain(`data-testid="${DOWNLOAD_TEST_ID}"`);
    expect(out).not.toContain('<iframe');
    expect(out).not.toContain('<script');
  });

  it('Download of a file it cannot show saves it with the server type, so `doc` becomes `doc.docx`', () => {
    const blob = new Blob(['PK']);
    expect(html('doc', DOCX, blob)).toContain('data-testid="file-no-preview"');
    clickDownload();
    expect(saveAsDownload).toHaveBeenCalledWith(blob, 'doc', DOCX);
  });

  it('Download of HTML passes the server type on; the save utility makes it a generic copy', () => {
    const blob = new Blob(['<p>x</p>']);
    html('page', 'text/html', blob);
    clickDownload();
    expect(saveAsDownload).toHaveBeenCalledWith(blob, 'page', 'text/html');
  });
});
