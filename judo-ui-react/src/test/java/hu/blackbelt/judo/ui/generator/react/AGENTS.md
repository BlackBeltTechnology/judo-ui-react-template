# judo-ui-react unit tests — hu.blackbelt.judo.ui.generator.react

JUnit 5 tests for generator helpers. Run: `mvn test -pl judo-ui-react`.

| File | Purpose |
|---|---|
| `ActorToolchainTemplatesTest.java` | Pins actor frontend without global tooling (TP-62). Renders `actor/README.md.hbs` + `actor/.nvmrc.hbs` with plain Handlebars + `ClassPathTemplateLoader`, `nodeVersion=24.13.1`, `pnpmVersion=10.15.0`. Asserts: `ui-react.yaml` parsed (Jackson YAML), no entry with `setup-node-env.sh` in name/pathExpression/templateName, template gone (on-disk part covered by TP-63 itest); README `./pnpmw -C`, every command `pnpmw run …`, both versions named, no `curl`/`nvm install`/`npm i -g`; `.nvmrc` `v24.13.1`; `package.json.hbs` no `packageManager`. See change: project-local-toolchain |
| `IconImageWidgetTest.java` | Renders `widget-fragments/iconimage.hbs` for a real UI `IconImage`, template name from `UiWidgetHelper.getWidgetTemplate`. Covers icon name, column size, test id, `hiddenBy` guard, no icon modeled. See change: JNG-6480 |
| `MaskEntryTest.java` | Pins `MaskEntry.serialize()` text: attributes sorted, comma separated, relations after them as `rel{…}`, nested to any depth, empty mask gives empty string. |
| `PasswordInputWidgetTest.java` | Renders `widget-fragments/passwordinput.hbs` for UI `PasswordInput`: masked, `autoComplete="new-password"`, `hiddenBy`; container imports `DebouncedTextField` + `InputAdornment`. See change: JNG-6481. |
| `ReactStoredVariableHelperTest.java` | Pins MUI plan resolution from `muiLicensePlan` via `ThreadLocalContextHolder.bindContext` (unbinds `@AfterEach`). Covers pro (any case) / premium / community / empty / unknown / unset → `getMUILicensePlan`, `isMUILicensed`, `isMUILicensePlanPro`, `muiDataGridComponent`, `muiDataGridPropsType`, DataGrid + pickers suffixes, `isUseInlineColumnFilters` gated by license. See change: JNG-6433 |
