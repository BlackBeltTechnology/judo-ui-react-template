## ADDED Requirements

### Requirement: Actor toolchain templates SHALL be unit-tested

`ActorToolchainTemplatesTest` in `judo-ui-react` SHALL render the actor README and `.nvmrc` with fixed `nodeVersion` and `pnpmVersion` values and SHALL inspect the template registry and `package.json.hbs`.

#### Scenario: Registry and package.json
- **WHEN** `ui-react.yaml` and `package.json.hbs` are inspected
- **THEN** the registry has no `setup-node-env` entry, the template is gone, and `package.json.hbs` has no `packageManager`

#### Scenario: Rendered README and .nvmrc
- **WHEN** the README is rendered with `nodeVersion=24.13.1` and `pnpmVersion=10.15.0`
- **THEN** every command is a `pnpmw …` command, both versions are named, no global install step appears, and `.nvmrc` renders as `v24.13.1`

### Requirement: Untouched legacy installer SHALL be deleted on regeneration

The `CRUDActionsTest` actor module SHALL seed its generation target with an unmodified `setup-node-env.sh` tracked in `.generated-files-<actor>` before generation, and SHALL fail the build if the file or its index entry survives generation.

#### Scenario: Seeded installer is removed
- **GIVEN** the generation target holds an unmodified `setup-node-env.sh` listed in `.generated-files-actor`
- **WHEN** the UI generation runs
- **THEN** `setup-node-env.sh` no longer exists and its entry is gone from `.generated-files-actor`
- **AND** `README.md` is generated and tracked
