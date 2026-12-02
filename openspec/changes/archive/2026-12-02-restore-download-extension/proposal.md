# Proposal

JIRA: JNG-6457 · Branch: `feature/JNG-6457_restore_download_extension`

## Why

Since #610 (`c88580c9`, safe inline file preview) a downloaded file whose stored name has no extension comes down as a bare file: a file stored as `doc` with docx content is saved as `doc`, not `doc.docx`. #610 made every download Blob `application/octet-stream`; before it, the Blob carried the server `Content-Type` and every browser appended the matching extension. The generic type was intentional hardening, the lost extension was not (no test, doc or commit mentions it). Verified in Chrome 158, Brave 157, Chromium 156, Firefox 161 and Safari 27.0.1.

## What Changes

- The download Blob is typed with the server `Content-Type` again when that type is one well-formed `type/subtype` and not active content, so browsers append the extension as they did before #610.
- Active content (HTML, XHTML, XML and `+xml` types, SVG, XSL, JavaScript/ECMAScript), a malformed type, a type list (`video/mp4,text/html`), a wildcard and an empty type stay `application/octet-stream`, as #610 made them.
- All three save paths pass the content type: `downloadFile(…, 'attachment')` and `exportFile` in `file-handling.tsx.hbs`, and the "No preview → Download" button of the inline preview.
- `saveAsDownload(data, fileName)` keeps working unchanged for application code (the new content-type argument is optional; without it the Blob stays generic).
- Documentation: the "Every download is a generic copy" sentence in `docs/pages/01_ui_react.adoc` is corrected.
- Not changed: the inline preview classification (`previewKind`), the shared `file-preview-vectors.json` contract, file names that already carry an extension, the upload path.

## Capabilities

### New Capabilities
- `file-download`: how the generated application saves a downloaded or exported file in the browser: the Blob type it uses, which server types are trusted for that, and the resulting file name.

### Modified Capabilities
<!-- none: no existing spec covers download or preview behaviour -->

## Impact

- Templates (copied verbatim, `copy: true` in `ui-react.yaml`): `actor/src/utilities/file-preview-model.ts`, `file-preview.tsx`, `file-preview-model.test.ts`; Handlebars: `actor/src/utilities/file-handling.tsx.hbs`.
- Generated apps of every itest module: `src/utilities/*` change; no committed snapshot covers these files, so the gate is the vitest run (`pnpm run test`) plus the Vite build in each itest.
- Public API: `saveAsDownload` / `downloadBlob` gain an optional trailing parameter; `TypedPreviewProps` gains an optional `fileType`. Source compatible.
- Docs: `docs/pages/01_ui_react.adoc` (file handling section).
- Follow-up outside this repo: the runtime copy in judo-frontend-runtime (`packages/components/src/file-preview`) has the same defect and needs the same fix.
