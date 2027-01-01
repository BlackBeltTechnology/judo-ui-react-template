# actor templates — root files of the generated React app

Handlebars templates for the root files of one generated actor frontend. Rows cover edited files only.

| File | Purpose |
|---|---|
| `README.md.hbs` | Generated app README. Setup via project-local `pnpmw` (`./pnpmw -C <path to this module> …` from fullstack project root); names `{{ pnpmVersion }}`/`{{ nodeVersion }}` for other setups. Every command written as `pnpmw …`. No `curl`/`nvm install`/`npm i -g`. Pinned by `ActorToolchainTemplatesTest`. See change: project-local-toolchain |
| `setup-node-env.sh.hbs` | DELETED. Global NVM installer (`curl \| bash`) removed with its `ui-react.yaml` entry; unmodified tracked copies are deleted on regeneration (itest `CRUDActionsTest`). See change: project-local-toolchain |
