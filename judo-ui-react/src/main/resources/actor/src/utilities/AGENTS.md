# actor/src/utilities — generated app utility templates

Utility templates of the generated React app (`src/utilities/`). Every non-test source is a rendered `.hbs` template,
even without Handlebars expressions (write JSX `sx={ { … } }`, never `{{`); only tests and `file-preview-vectors.json`
are copied verbatim (`copy: true` in `ui-react.yaml`). No committed snapshots cover this directory; the gate is `vitest run` +
Vite build in each itest module. Rows below cover edited files only; add a row when touching any other file here.

| File | Purpose |
|---|---|
| `transfer-id.ts.hbs` | Guarded transfer identity resolution and named control-id builders. Existing emitted strings stay unchanged; accepts unknown inputs without caller casts. |
| `transfer-id.test.ts` | Exact-output contract checks for row actions, controls, profile placement and guarded identity inputs. |
| `error-handling.test.ts` | Pins `useErrorHandler` for status 400: message without validation list, errors without `location`, relation fields. See change: JNG-6532 |
| `error-handling.ts.hbs` | `useErrorHandler`: error → toast, field validation (`setValidation`), fault dialog (422), interceptor. 400 body can be list, object or empty; only list marks fields. See change: JNG-6532 |
| `file-handling.tsx.hbs` | `fileHandling()` hook (`FileHandlingHook`): `downloadFile`, `uploadFile`, `exportFile`, `extractFileNameFromToken`. Requested disposition decides: `inline` opens `FilePreview` dialog, else `saveAsDownload(data, fileName, fileType)`. `exportFile` saves with response `content-type`. See change: restore-download-extension (JNG-6457) |
| `file-preview-hook.ts.hbs` | Public extension point: `FILE_PREVIEW_HOOK_INTERFACE_KEY`, `FilePreviewInput` (`fileName`, unverified `fileType`, `blob`, `height`), `FilePreviewProvider`, `composeFilePreviewProviders`, `safely` (throwing provider = declining). See change: restore-download-extension (JNG-6457) |
| `file-preview-model.test.ts` | Vitest: shared vectors drive `previewKind`; `downloadType` table (kept/normalised types, active content, malformed/list/wildcard/empty → `application/octet-stream`); `downloadBlob` type incl. no-type compatibility. See change: restore-download-extension (JNG-6457) |
| `file-preview-model.ts.hbs` | Preview + download model. Preview: `previewKind(fileName, fileType)` → `PreviewPlan` allow-list (stored type wins, extension fallback), `toDataUrl`. Download: `downloadType(contentType?)` keeps single non-active type (`SINGLE_MEDIA_TYPE`, `ACTIVE_MEDIA_TYPES` + `+xml`), else `application/octet-stream`; `downloadBlob`, `saveAsDownload(data, filename, contentType?)` (click handler, no href, revoke after 30 s). Stays here: moving download into `file-handling` would make it and `file-preview` import each other. See change: restore-download-extension (JNG-6457) |
| `file-preview.test.tsx` | Vitest, no DOM: SSR of `TypedPreview` for active/unknown types (no iframe, no script); MUI `Button` stubbed to capture Download `onClick`, `saveAsDownload` mocked, asserts `(blob, fileName, fileType)`. See change: restore-download-extension (JNG-6457) |
| `file-preview.tsx.hbs` | `FilePreview` (asks `FILE_PREVIEW_HOOK_INTERFACE_KEY` provider first) and `TypedPreview` (pdf iframe, image/svg `<img>`, video/audio player, text `<pre>`, else "No preview" + Download). `TypedPreviewProps.fileType?` forwarded to Download → `saveAsDownload(blob, fileName, fileType)`. See change: restore-download-extension (JNG-6457) |
