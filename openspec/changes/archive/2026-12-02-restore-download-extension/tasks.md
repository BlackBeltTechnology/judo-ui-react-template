# Tasks

Test-first: in each group, write the failing test, watch it fail, then implement. No commit until the user says so.

## 1. Content-type rule for saved copies (`file-preview-model.ts`)

- [x] 1.1 Add a `downloadType` table to `actor/src/utilities/file-preview-model.test.ts` covering every scenario in `specs/file-download/spec.md`: docx, xlsx, pdf, png, zip, `Application/PDF; charset=binary` → normalised type; `text/html`, `application/xhtml+xml`, `image/svg+xml`, `text/xml`, `application/xml`, `application/atom+xml`, `text/xsl`, `text/javascript`, `application/javascript`, `application/x-javascript`, `application/ecmascript`, `text/ecmascript`, `video/mp4,text/html`, `video/*`, `video/`, `pdf`, `''`, `undefined` → `application/octet-stream`. Verify: the test fails (`downloadType` does not exist yet).
- [x] 1.2 Add `downloadBlob` checks to the same file: `downloadBlob(bytes, DOCX).type === DOCX`, `downloadBlob(bytes, 'text/html').type === 'application/octet-stream'`, `downloadBlob(bytes).type === 'application/octet-stream'` (compatibility requirement). Verify: fails before 1.3.
- [x] 1.3 Implement `downloadType(contentType?)` per design D1 and the optional `contentType` parameter on `downloadBlob` and `saveAsDownload` per D2 (type always routed through `downloadType`); update the header/JSDoc comments that say every download is generic. Verify: 1.1 and 1.2 pass, and the existing vectors test (`file-preview-vectors.json`, unchanged) still passes.

## 2. Pass the server type on every save path

- [x] 2.1 `actor/src/utilities/file-handling.tsx.hbs`: `downloadFile` attachment branch calls `saveAsDownload(response.data, fileName, fileType)`; `exportFile` calls `saveAsDownload(response.data, fileName, response.headers['content-type'])`. Verify: generated `src/utilities/file-handling.tsx` in `judo-ui-react-itest/ActionGroupTest/action_group_test__god/target/frontend-react/` shows both calls after a build, and its `pnpm run build` (tsc + Vite) succeeds.
- [x] 2.2 Add a render test case to `actor/src/utilities/file-preview.test.tsx` that `TypedPreview` accepts an optional `fileType` and still renders "no preview" + Download for `doc` / docx. Verify: fails to type-check before 2.3.
- [x] 2.3 `actor/src/utilities/file-preview.tsx`: add optional `fileType` to `TypedPreviewProps`, forward it from `FilePreview`, and call `saveAsDownload(blob, fileName, fileType)` in the Download button (design D3). Verify: 2.2 and the existing TypedPreview tests pass.

## 3. Documentation

- [x] 3.1 `docs/pages/01_ui_react.adoc`, section "Safe preview and opening custom formats": replace "Every download is a generic copy" with the rule (server type kept unless active content or malformed; HTML/XML/SVG/JS saved as a generic copy; names with an extension unchanged) and mention the optional `contentType` argument of `saveAsDownload`. Verify: the section matches `specs/file-download/spec.md` and the `docs` module builds (`mvn -pl docs package`).
- [x] 3.2 Closeout: scaffold `judo-ui-react/src/main/resources/actor/src/utilities/AGENTS.md` with rows for `file-preview-model.ts`, `file-preview.tsx`, `file-handling.tsx.hbs` (purpose, exports, `See change: restore-download-extension`). Verify: `kb_search --doc-type agents "saveAsDownload"` returns the row.

## 4. Integration verification

- [x] 4.1 Run `mvn clean install -pl judo-ui-react-itest/ActionGroupTest/action_group_test__god -am` (generation, Biome format, vitest, Vite build, diff checker). Verify: BUILD SUCCESS and the vitest report lists the new `downloadType` / `downloadBlob` / `TypedPreview` cases.
- [x] 4.2 Run the full `mvn clean install` (all itest modules). Verify: BUILD SUCCESS, no snapshot diff (utilities have no committed snapshots; any diff is unexpected and must be explained).
- [x] 4.3 Manual browser check with the five-browser harness (Chrome, Brave, Chromium, Firefox, Safari) using the generated `saveAsDownload`: `doc`/docx → `doc.docx`, `report`/pdf → `report.pdf`, `page`/html → `page`, `vec`/svg → `vec`, `typed.docx` unchanged. Verify: results match the spec scenarios; record the table in the PR description.
  - Result 2026-12-02 (generated `saveAsDownload` bundled with the app's esbuild; Chrome 158, Brave 157, Chromium 156, Firefox 161, Safari 27.0.1): `doc`→`doc.docx`, `sheet`→`sheet.xlsx`, `report`→`report.pdf`, `pic`→`pic.png`, `zipped`→`zipped.zip`, `notes`→`notes.txt` (Firefox: `notes`, as before #610); `page` (html), `vec` (svg), `feed` (atom+xml), `script` (js), `listed` (`video/mp4,text/html`), `empty`, `custom` (no type) stay bare; `typed.docx`, `v1.final` unchanged. 0 mismatches. Paste into the PR description.

## 5. Review follow-up (design D5)

- [x] 5.1 Rename `file-preview-model.ts`, `file-preview.tsx`, `file-preview-hook.ts` to `.hbs` (git mv), rewrite the five `sx={{ … }}` in `file-preview.tsx.hbs` to `sx={ { … } }`, and in `ui-react.yaml` point the three `templateName`s at `.hbs` and drop `copy: true`. Verify: `grep -c '{{'` is 0 in the three files and a regenerated itest app contains the three files at the same paths.
- [x] 5.2 Download part of `file-preview-model.ts.hbs` only, per D5 (minimal diff): `SINGLE_MEDIA_TYPE`, `ACTIVE_MEDIA_TYPES` + `isActiveMediaType`, `downloadType`, optional `contentType`; preview part, `toDataUrl` and #610 comments byte-identical to develop. Verify: the existing 69 `file-preview-model.test.ts` cases pass unchanged; `git diff origin/develop` touches only the download part.
- [x] 5.3 No comment changes beyond what became wrong: `file-preview-hook.ts.hbs` identical to develop, `file-preview.tsx.hbs` only the "generic download" header line. Verify: `git diff origin/develop` of the hook file is a pure rename.
- [x] 5.4 Update `utilities/AGENTS.md` rows (new `.hbs` names, D5) and run `mvn clean install`. Verify: BUILD SUCCESS for all 13 itest modules, 155 vitest cases green in ActionGroupTest God, no snapshot diff.
- [x] 5.5 Commit as a second commit on PR #612 (only after the user says so) and push.

## Workflow follow-up

- Open the PR `JNG-6457 Restore extension of downloaded files without one` from `feature/JNG-6457_restore_download_extension` once the user approves the commit.
- File the judo-frontend-runtime follow-up (same fix in `packages/components/src/file-preview`, promote the `downloadType` table to a shared vector file) under JNG-6457.
- Archive the change after merge.
