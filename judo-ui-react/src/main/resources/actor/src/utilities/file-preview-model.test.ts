import { describe, expect, it } from 'vitest';
import vectors from './file-preview-vectors.json';
import { downloadBlob, downloadType, GENERIC_MEDIA_TYPE, previewKind } from './file-preview-model';

describe('file preview classifier (shared contract vectors)', () => {
  for (const v of vectors.vectors) {
    it(`${v.fileName} | ${v.storedType || '(empty)'} -> ${v.kind}`, () => {
      const plan = previewKind(v.fileName, v.storedType);
      // the contract lists SVG as its own kind; the framework default has no `eml`/`audio` special cases beyond the table
      expect({ kind: plan.kind, type: plan.type }).toEqual({ kind: v.kind, type: v.forcedType });
    });
  }
});

const DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
const XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
// the first two bytes of every ZIP-based file (docx, xlsx): any bytes would do, these look like the real content
const ZIP_SIGNATURE = new Uint8Array([0x50, 0x4b]);

// the Blob type of a saved copy decides the extension a browser appends to a name without one (doc -> doc.docx)
describe('download type of a saved copy', () => {
  it.each([
    [DOCX, DOCX],
    [XLSX, XLSX],
    ['application/pdf', 'application/pdf'],
    ['image/png', 'image/png'],
    ['application/zip', 'application/zip'],
    ['text/plain', 'text/plain'],
    ['Application/PDF; charset=binary', 'application/pdf'],
  ])('keeps the server type %s as %s', (serverType, saved) => {
    expect(downloadType(serverType)).toBe(saved);
  });

  it.each([
    'text/html',
    'TEXT/HTML; charset=utf-8',
    'application/xhtml+xml',
    'image/svg+xml',
    'text/xml',
    'application/xml',
    'application/atom+xml',
    'text/xsl',
    'text/javascript',
    'application/javascript',
    'application/x-javascript',
    'application/ecmascript',
    'text/ecmascript',
  ])('saves active content %s as a generic copy', (serverType) => {
    expect(downloadType(serverType)).toBe(GENERIC_MEDIA_TYPE);
  });

  it.each([['video/mp4,text/html'], ['video/*'], ['video/'], ['/mp4'], ['pdf'], ['video/ mp4'], ['']])(
    'saves a malformed, listed, wildcard or empty type %s as a generic copy',
    (serverType) => {
      expect(downloadType(serverType)).toBe(GENERIC_MEDIA_TYPE);
    },
  );

  it('saves a copy with no type as a generic copy', () => {
    expect(downloadType()).toBe(GENERIC_MEDIA_TYPE);
  });

  // an axios header value is a string, a list of strings or null; only a single string can keep its type
  it.each([[['application/pdf']], [['application/pdf', 'text/plain']], [null], [false], [42]])('saves a header value %j that is not one string as a generic copy', (header) => {
    expect(downloadType(header)).toBe(GENERIC_MEDIA_TYPE);
  });

  it('types the Blob of a saved copy by the rule', () => {
    expect(downloadBlob(ZIP_SIGNATURE, DOCX).type).toBe(DOCX);
    expect(downloadBlob(ZIP_SIGNATURE, 'text/html').type).toBe(GENERIC_MEDIA_TYPE);
  });

  it('stays generic when no type is given (application code calling it with data only)', () => {
    expect(downloadBlob(new Uint8Array([1])).type).toBe(GENERIC_MEDIA_TYPE);
  });
});
