# actor/src/utilities — generated app utility templates

Utility templates of the generated React app (`src/utilities/`). `.hbs` files are rendered, the rest are copied
verbatim (`copy: true` in `ui-react.yaml`). No committed snapshots cover this directory; the gate is `vitest run` +
Vite build in each itest module. Rows below cover edited files only; add a row when touching any other file here.

| File | Purpose |
|---|---|
| `file-handling.tsx.hbs` | `fileHandling()` hook (`FileHandlingHook`): `downloadFile`, `uploadFile`, `exportFile`, `extractFileNameFromToken`. Requested disposition decides: `inline` opens `FilePreview` dialog, else `saveAsDownload(data, fileName, fileType)`. `exportFile` saves with response `content-type`. See change: restore-download-extension (JNG-6457) |
| `file-preview-model.test.ts` | Vitest: shared vectors drive `previewKind`; `downloadType` table (kept/normalised types, active content, malformed/list/wildcard/empty → `application/octet-stream`); `downloadBlob` type incl. no-type compatibility. See change: restore-download-extension (JNG-6457) |
| `file-preview-model.ts` | Pure preview/download model. `previewKind(fileName, fileType)` → `PreviewPlan` allow-list (stored type wins, extension fallback). `downloadType(contentType?)` keeps single well-formed non-active type, else `application/octet-stream`. `downloadBlob(data, contentType?)`, `saveAsDownload(data, filename, contentType?)` (click handler, no href, revoke after 30 s), `toDataUrl`. Without type → generic copy. See change: restore-download-extension (JNG-6457) |
| `file-preview.test.tsx` | Vitest, no DOM: SSR of `TypedPreview` for active/unknown types (no iframe, no script); MUI `Button` stubbed to capture Download `onClick`, `saveAsDownload` mocked, asserts `(blob, fileName, fileType)`. See change: restore-download-extension (JNG-6457) |
| `file-preview.tsx` | `FilePreview` (asks `FILE_PREVIEW_HOOK_INTERFACE_KEY` provider first) and `TypedPreview` (pdf iframe, image/svg `<img>`, video/audio player, text `<pre>`, else "No preview" + Download). `TypedPreviewProps.fileType?` forwarded to Download → `saveAsDownload(blob, fileName, fileType)`. See change: restore-download-extension (JNG-6457) |
