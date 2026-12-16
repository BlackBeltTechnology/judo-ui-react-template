## Tasks for judo-ui-react-template

Part of feature: **project-local-toolchain**

## 1. judo-ui-react-template (rank 6)

### 1.1 Tests first
- [x] 1.1.1 Add unit test: actor frontend renders without global tooling — copy harness glue from `judo-ui-react/src/test/java/hu/blackbelt/judo/ui/generator/react/ReactStoredVariableHelperTest.java`; Triple: `ui-react.yaml` and an actor rendered with `nodeVersion=24.13.1`, `pnpmVersion=10.15.0` / inspect registry, README, `.nvmrc`, `package.json` / no `setup-node-env.sh` entry; README commands all `pnpmw …`, names `10.15.0` and `24.13.1`, no `curl`/`nvm install`/`npm i -g`; `.nvmrc` = `v24.13.1`; no `packageManager` field (test-plan #TP-62). Verify it fails on the current template.
- [x] 1.1.2 Add itest test: untouched installer is deleted on regeneration — copy harness glue from `judo-ui-react-itest/pom.xml` (generation into `target/`); Triple: one actor dir seeded with an unmodified `setup-node-env.sh` and its entry in `.generated-files-<actor>` / generate / file deleted and the entry gone (test-plan #TP-63). Verify it fails on the current template.

### 1.2 Implementation (D9)
- [x] 1.2.1 Remove the `actor/setup-node-env.sh` entry from `ui-react.yaml` (registry change, separate task). Verify TP-62's registry assertion passes.
- [x] 1.2.2 Delete `actor/setup-node-env.sh.hbs`. Verify the module builds (`./mvnw clean install -pl judo-ui-react`).
- [x] 1.2.3 Rewrite `actor/README.md.hbs`: setup via the project's `pnpmw` (`./pnpmw -C <path to this module> …` from the fullstack project root), versions `{{pnpmVersion}}`/`{{nodeVersion}}` for other setups, every command and the CI section as `pnpmw …`. Verify TP-62 passes.
- [x] 1.2.4 Confirm `package.json.hbs` carries no `packageManager` and `.nvmrc.hbs` stays `v{{ nodeVersion }}`. Verify TP-62 passes fully and TP-63 passes; `./mvnw clean install` green, existing itest snapshots unchanged except the README.
- [x] 1.2.5 Update the module's `openspec/specs` deltas (`application-structure`, `code-generation`, `integration-testing`) and the directory `AGENTS.md` rows for the changed files. Verify `openspec validate` in the module passes.

