# file-download Specification

## Purpose
Defines how a generated application saves a downloaded or exported file in the browser: which content type the saved copy carries, when the server-declared type is trusted for that, and what file name the user gets.

## Requirements

### Requirement: Saved copy keeps a safe server content type

When the generated application saves a downloaded or exported file, the saved copy SHALL carry the server-declared content type if that type is a single well-formed `type/subtype` (parameters such as `charset` ignored, case-insensitive) and is not active content. Browsers then name a file that has no extension after its type, as they did before #610.

#### Scenario: Word document stored without an extension

- **WHEN** a file stored as `doc` is downloaded with server content type `application/vnd.openxmlformats-officedocument.wordprocessingml.document`
- **THEN** the saved copy carries that content type
- **AND** the browser saves it as `doc.docx`

#### Scenario: Spreadsheet, PDF, image and archive stored without an extension

- **WHEN** files stored as `sheet`, `report`, `pic` and `zipped` are downloaded with server content types `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`, `application/pdf`, `image/png` and `application/zip`
- **THEN** they are saved as `sheet.xlsx`, `report.pdf`, `pic.png` and `zipped.zip`

#### Scenario: Content type with parameters and upper case

- **WHEN** the server content type is `Application/PDF; charset=binary`
- **THEN** the saved copy carries `application/pdf`

#### Scenario: Table export

- **WHEN** a table export is saved
- **THEN** the saved copy carries the export response's content type under the same rule

### Requirement: Active or unclear content is saved as a generic copy

The saved copy SHALL carry `application/octet-stream` when the server content type is empty, missing, malformed, a list of types, contains a wildcard, or is active content: HTML, XHTML, XML and any `+xml` type, SVG, XSL, JavaScript or ECMAScript. Such a file name is not given an extension by the browser.

#### Scenario: HTML stored without an extension

- **WHEN** a file stored as `page` is downloaded with server content type `text/html`
- **THEN** the saved copy carries `application/octet-stream`
- **AND** the browser saves it as `page`

#### Scenario: SVG and XML types

- **WHEN** the server content type is `image/svg+xml`, `application/xml`, `text/xml` or `application/atom+xml`
- **THEN** the saved copy carries `application/octet-stream`

#### Scenario: Script types

- **WHEN** the server content type is `text/javascript`, `application/javascript` or `application/ecmascript`
- **THEN** the saved copy carries `application/octet-stream`

#### Scenario: Type list, wildcard, malformed or empty type

- **WHEN** the server content type is `video/mp4,text/html`, `video/*`, `video/`, `pdf` or empty
- **THEN** the saved copy carries `application/octet-stream`

### Requirement: Saving never renders the file

Saving a file SHALL only start a download: the generated application SHALL NOT place a link to the saved copy in the page, and SHALL release the temporary object URL after the download has started.

#### Scenario: Saving a downloadable PDF

- **WHEN** a PDF is saved through a download action
- **THEN** the browser downloads it without opening it in a tab or frame
- **AND** no link to the saved copy remains in the page

### Requirement: Existing file names are kept

A file name that already contains a dot SHALL be passed to the browser unchanged, whatever the content type.

#### Scenario: Name already has the right extension

- **WHEN** a file stored as `typed.docx` is downloaded with the docx content type
- **THEN** it is saved as `typed.docx`

#### Scenario: Name with an unrelated suffix

- **WHEN** a file stored as `v1.final` is downloaded with the docx content type
- **THEN** it is saved as `v1.final`

### Requirement: Download from the preview dialog

The "Download" action that the inline preview offers for a file it cannot show SHALL save the file under the same content-type rule as a direct download.

#### Scenario: Word document opened with View

- **WHEN** a file stored as `doc` with the docx content type is opened with View and the user chooses Download in the "No preview" message
- **THEN** the browser saves it as `doc.docx`

#### Scenario: HTML opened with View

- **WHEN** a file stored as `page` with content type `text/html` is opened with View and the user chooses Download
- **THEN** the saved copy carries `application/octet-stream`

### Requirement: Saving from application code stays compatible

Application code that saves a file without passing a content type SHALL keep getting a generic copy (`application/octet-stream`).

#### Scenario: Custom code calls the save utility with data and name only

- **WHEN** application code saves bytes under the name `out` without a content type
- **THEN** the saved copy carries `application/octet-stream`
