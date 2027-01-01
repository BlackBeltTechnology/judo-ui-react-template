# judo-ui-react resources — template registry

| File | Purpose |
|---|---|
| `fragment.header.hbs` | Partial `{{> fragment.header.hbs }}`: `GENERATED SOURCE` comment block with factory expression (default `<actor>`), path expression, template name and file; base URL only with `isDebugPrint`. Writes `//` comments, so include only in TS/JS output. |
| `ui-react.yaml` | Template registry (template → output path). `actor/setup-node-env.sh` entry removed: generated actor has no global installer. See change: project-local-toolchain. `actor/src/utilities/error-handling.test.ts` entry added with `copy: true`. See change: JNG-6531, JNG-6532 |
