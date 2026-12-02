# Design

## Context

See proposal.md (Why). Current state after #610 (`c88580c9`):

- `actor/src/utilities/file-preview-model.ts` (copied verbatim, `copy: true`) owns `downloadBlob(data)` → `new Blob([data], { type: 'application/octet-stream' })` and `saveAsDownload(data, filename)` (object URL, `<a download>` clicked and removed, revoke after 30 s).
- Three callers, none passes a type:
  - `file-handling.tsx.hbs` `downloadFile(…, 'attachment')` — has `fileType = response.headers['content-type']` in scope;
  - `file-handling.tsx.hbs` `exportFile(response)` — table export (`ExportAction.fragment.hbs`);
  - `file-preview.tsx` `TypedPreview` "No preview → Download" button — receives only `plan`, not the raw type.
- The server (osgi-filestore `DownloadServlet`) sends the stored MIME type (`fileStoreService.getMimeType`) as `Content-Type`; it is the uploader's claim.
- Browser behaviour (measured, 5 browsers, see proposal): the browser appends the MIME type's preferred extension only when the `download` name has no dot; names with a dot are kept. Firefox does not append `.txt` for `text/plain`.
- `file-preview-vectors.json` is a contract shared byte-identically with judo-frontend-runtime; it covers preview classification only.
- Tests run with vitest (`pnpm run test`, node environment, no DOM) in every itest module; utilities have no committed snapshots.

## Goals / Non-Goals

**Goals:**
- One pure, unit-testable decision "server type → Blob type for a saved copy", used by all three save paths.
- Keep every #610 protection: no rendered link, revoked URL, generic copy for active content.

**Non-Goals:**
- Appending an extension in our own code (option C) — HTML/SVG files stored without an extension stay bare, as decided.
- Changing preview classification (`previewKind`), the shared vectors file, the upload path or the server.
- The judo-frontend-runtime copy (separate repo; tracked as follow-up under JNG-6457).
- Rewording the other #610 doc sentence ("never by the type the uploader claimed") — out of the agreed scope.

## Decisions

### D1 — Denylist of active types on top of a strict syntax check (not an allow-list)

`downloadType(contentType?: string): string`, exported from `file-preview-model.ts`:

1. `s = (contentType ?? '').split(';')[0].trim().toLowerCase()`
2. `s` must match `^[a-z0-9][a-z0-9!#$&^_.+-]*\/[a-z0-9][a-z0-9!#$&^_.+-]*$` (RFC 6838 restricted-name chars). This rejects empty, `pdf`, `video/`, `video/*`, `video/mp4,text/html`, spaces.
3. `s` must not be active content: `text/html`, `application/xhtml+xml`, `image/svg+xml`, `text/xml`, `application/xml`, any `…+xml`, `text/xsl`, `text/javascript`, `application/javascript`, `application/x-javascript`, `application/ecmascript`, `text/ecmascript`.
4. Pass → `s`; otherwise → `application/octet-stream`.

Why a denylist: the saved copy must keep business types the framework cannot enumerate (docx, xlsx, odt, dwg, …), which is exactly what was lost. The #610 risk was a Blob URL *rendering* on the app origin; only the listed types render as active documents. The allow-list in `previewKind` answers a different question (what can we display safely) and is far too narrow for downloads.

Alternatives: (a) restore the raw server type unconditionally — the old pre-#610 code; rejected, it re-opens type-list / HTML tricks the #610 vectors guard against. (b) allow-list of known document types — rejected, every unknown business format would lose its extension again. (c) append the extension ourselves (MIME→extension map) — rejected by the user in favour of A; would also need a map to maintain.

### D2 — Optional trailing parameter, generic by default

`downloadBlob(data, contentType?)` and `saveAsDownload(data, filename, contentType?)`. Omitted → `application/octet-stream`, so existing application code (and its behaviour) is unchanged. The type goes through `downloadType` inside `downloadBlob`, so no caller can bypass the check.

### D3 — Preview dialog passes the raw type down

`TypedPreviewProps` gains optional `fileType?: string`; `FilePreview` forwards its `fileType`; the "Download" button calls `saveAsDownload(blob, fileName, fileType)`. `plan.type` is not used: for the `download` kind it is always empty, which is precisely the case (docx, zip …) that needs the type.

### D4 — Tests live in the template's own test file, not in the shared vectors

A `downloadType` table and `downloadBlob(...).type` checks are added to `file-preview-model.test.ts` (Blob exists in node; no DOM needed). The shared `file-preview-vectors.json` stays untouched so the byte-identical contract with judo-frontend-runtime is not broken by a one-sided edit; when the runtime gets the same fix, the table can be promoted to a shared vector file there.

Browser naming (`doc` → `doc.docx`) is browser behaviour, not our code: it is verified manually (task list) with the same five-browser harness used for the analysis, not in CI.

### D5 — Review follow-up: template convention and a readable `file-preview-model`

Review of PR #612 found the code hard to read and #610's files outside the template convention.

**Convention.** Every non-test source in `actor/src/utilities/` is a rendered `.hbs` template, even without Handlebars expressions (`helper.ts.hbs`, `tokens.ts.hbs`); only tests and static assets are `copy: true`. #610 added three exceptions. They become templates:

| Now (`copy: true`) | Becomes |
|---|---|
| `file-preview-model.ts` | `file-preview-model.ts.hbs` |
| `file-preview.tsx` | `file-preview.tsx.hbs` (5× `sx={{ … }}` → `sx={ { … } }`, as in `file-handling.tsx.hbs`) |
| `file-preview-hook.ts` | `file-preview-hook.ts.hbs` |

`ui-react.yaml`: `templateName` gets `.hbs`, `copy: true` is removed; generated paths stay the same. Test files and `file-preview-vectors.json` stay `copy: true`.

**No new module.** `saveAsDownload` is the download function (used by `downloadFile` attachment, `exportFile` and the preview's "No preview → Download" button). It stays in `file-preview-model`: moving it to `file-handling.tsx.hbs` would make `file-handling` and `file-preview` import each other.

**Minimal diff.** Only the download part of `file-preview-model.ts.hbs` changes: `SINGLE_MEDIA_TYPE`, `ACTIVE_MEDIA_TYPES` `Set` plus `+xml` (`isActiveMediaType`, readable instead of one long regex), `downloadType`, and the optional `contentType` of `downloadBlob` / `saveAsDownload` (its doc: "generically typed" → "typed by `downloadType`"). The preview part, `toDataUrl` and all #610 comments stay byte-identical to develop. `file-preview-hook.ts.hbs` is a pure rename. `file-preview.tsx.hbs` changes only by the `{ { … } }` escaping, the `fileType` prop / forwarding and the header line that said "generic download". No process comments (change ids) are added.

Alternatives: a separate `file-download` module (rejected in review, no new module); leaving #610's files as `copy: true` (rejected, breaks the convention).

## Risks / Trade-offs

- [The server type is the uploader's claim; a file can be given any non-active type] → The worst outcome is a misleading extension (`page` with HTML bytes claimed as `application/pdf` → `page.pdf`). The browser only downloads, never renders it; the OS opens it with the claimed type's application. Same exposure as before #610 and as naming the file `page.pdf` at upload.
- [A claimed executable type (`application/x-msdownload`) yields `setup.exe`] → The uploader could already name the file `setup.exe`; browsers apply their dangerous-download warnings and quarantine. Not added to the denylist, to keep the rule about rendering, not file type policy.
- [Windows and mobile browsers untested] → Chrome on Windows uses the same naming logic; add a Windows Chrome/Edge check to the manual verification if a machine is available.
- [Firefox keeps `notes` without `.txt` for `text/plain`] → Pre-#610 behaviour too; accepted.
- [HTML/SVG/XML files stored without an extension stay bare] → Deliberate (no option C); documented.
- [D5: a `{{` left in a `.hbs` file breaks generation or changes output] → All five `sx={{` are rewritten; generation of every itest module plus `tsc` / Vite build catches any leftover.
- [D5: judo-frontend-runtime keeps a copy of these files] → Generated output stays the same apart from formatting (Biome normalises `{ {`); the runtime copy is a follow-up anyway.

## Migration Plan

No data or API migration. Ship with the next template release; regenerate applications. Rollback = revert the commit (downloads become generic again, no other effect).

## Open Questions

- None blocking. The judo-frontend-runtime follow-up (same fix + shared vector) is tracked under JNG-6457.
