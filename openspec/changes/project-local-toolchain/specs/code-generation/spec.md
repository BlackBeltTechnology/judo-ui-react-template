## MODIFIED Requirements

### Requirement: Template registry SHALL map templates to output files

Each entry in `ui-react.yaml` SHALL define a template name, a `pathExpression` (SpEL) for the output file path, and optionally a `factoryExpression` for generating multiple files from a collection.

#### Scenario: Static file generation
- **GIVEN** a template entry with a literal `pathExpression` (e.g., `"'package.json'"`)
- **WHEN** the generator processes the entry
- **THEN** exactly one output file is produced at the specified path

#### Scenario: Factory-based file generation
- **GIVEN** a template entry with a `factoryExpression` (e.g., `#getPagesForRouting(#application)`)
- **WHEN** the generator processes the entry
- **THEN** one output file is produced for each element in the collection returned by the factory expression

#### Scenario: Copy mode
- **GIVEN** a template entry with `copy: true`
- **WHEN** the generator processes the entry
- **THEN** the file is copied verbatim without Handlebars processing

#### Scenario: Removed template is not registered
- **GIVEN** the `actor/setup-node-env.sh` template has been removed
- **WHEN** `ui-react.yaml` is inspected
- **THEN** it has no entry for `setup-node-env.sh` and the template file does not exist on the classpath
