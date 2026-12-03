---
name: judo-react-template-rules
description: >-
  Coding rules for judo-ui-react-template (Java helpers + Handlebars templates that generate a React/TypeScript app), collected from PR reviews, the JNG-6411 branches and operator corrections. Use before writing, changing or reviewing templates, helpers, itest snapshots or PRs in that repo, and run its pre-DONE check before reporting done. TypeScript inside `.hbs` follows the judo-coding-rules of judo-frontend-runtime (sections 1-4); this file adds what is specific to a generator.
---

# Judo React template rules

The generated code ends up in every customer app, and customers override parts of it. A shortcut in a template is copied into hundreds of files and cannot be fixed by the app. Each rule below names the finding it comes from: `R#<pr>` is a review comment on a PR of this repo, `B` is the audit of the JNG-6411 branches (2026-12-03, counts are added lines vs `origin/develop`), `S` is a correction from the operator during agent work.

TypeScript written in `.hbs` files follows sections 1-4 of `judo-coding-rules` in judo-frontend-runtime (`.agents/skills/judo-coding-rules/SKILL.md` there): no `any`, no `as` except `as const`, typed declarations, no explicit `undefined`, Map instead of per-row lookup. Read it too.

## 1. Types in templates: fix the helper, not the call site

- B: 20 added `as any` / `as unknown as` and 18 `any`, nearly all around `resolveTransferId(x as any)`. The cause is one helper whose parameter does not accept the typed row. Make the helper generic (or give it a `Pick<...>` parameter) and remove every cast at its callers.
- A cast duplicated in `EagerTable` and `LazyTable` is two bugs. Fix both in the same commit.

## 2. Test ids

- **Only through the named builders in `actor/src/utilities/transfer-id.ts.hbs`** (`buildFieldTestId`, `buildRowTestId`, `buildCellTestId`, `buildFilterPanel*TestId`, ...). B: 11 added `` `${build...TestId(...)}::remove` `` suffixes and 21 `buildFieldTestId(id, 'button::clear-all')` role literals. Both spread the `::` grammar to call sites. A new role gets a new named builder plus a case in `transfer-id.test.ts`.
- **No literal `data-testid="..."`** in a template (B: `drawer-profile`, `bottom-profile`).
- **The value must match the runtime contract.** Compare with `@judo/test-ids` in judo-frontend-runtime before you add or rename one (S: `<id>::grid` emitted without the `table::` prefix; header ids built from the grid `field` instead of `attributeType.name`).
- Java side: ids come from `UiGeneralHelper.getElementId` / `UiActionsHelper.sanitizeTestId`. Each of those helpers needs a unit test (B: `sanitizeTestId` has none).

## 3. One place for shared generated code

- R#590: "This calculation is a duplicate so u should put this into the new component" (SingleRelationInput, Tags). B: the `TestIdRow` / `TestIdCell` / `TestIdFilterPanel` block is copied into both `EagerTable.tsx.hbs` and `LazyTable.tsx.hbs`. Shared logic goes into one component, utility or fragment that both templates use.
- Logic that decides *what* to emit belongs in a Java helper (unit-testable), not in nested Handlebars blocks.

## 4. Render paths and hooks

- B: `TestIdCell` runs `data.indexOf(cellProps.row)` for every cell, inside `useMemo(() => memo(...), [data, ...])`. That is O(rows) per cell, and every data change creates a new component type, so the grid remounts all cells. Use the `rowId` / `params.id` that MUI hands you, or a `Map` built once per data change, and keep slot components stable.
- R#591: "Missing memo and/or useCallback dep array empty." Every `useMemo` / `useCallback` / `useEffect` lists its real dependencies.
- R#592: a state update that depends on the previous state uses the functional form (`setConfig((prev) => ...)`), not the closed-over value.

## 5. Text, locales, theme

- **No English literal in generated UI**, not even as a prop default (B: `refreshTitle = 'Refresh'`). Use `t('judo.<area>.<key>', { defaultValue: '...' })`.
- **A new key goes into all three locale files**: `actor/public/i18n/system_default.json.hbs`, `system_en-US.json.hbs`, `system_hu-HU.json.hbs` (R#610: "Hungarian apps show them in English").
- **Project texts are not hardcoded into the template.** What an app ships as its own JSON or config stays there (S: "ne hardcodolj bele olyant amit react template is importált be külön json fileként").
- **Colours from the theme** (`theme.palette.*`), no hex (B: `color="#ddd"`). No `style={{ ... }}` literals.

## 6. The generated app's public surface is an API

Customer apps override templates and call the generated `components-api`, hooks and Pandino interface keys. A change there breaks them silently.

- **Change it only additively.** A new parameter goes last and is optional. B: `openFilterDialog(id, filterOptions, filters?)` became `openFilterDialog(id, tableTestId, filterOptions, filters?)`, which breaks every caller in an app. Do not remove or rename an exported function, type, hook return field or `*_INTERFACE_KEY`.
- **Do not delete an override hook or customisation point** to make a fix easier (S: an hbs override, its snapshot and its guard test were deleted to build a native viewer the operator did not want).
- Name every such change under "Behaviour changes" in the PR description.

## 7. Parity with the runtime

- **Copy the exact value, not a lookalike.** Read the setting from the other side ("csak hasonló de nem azonos", S). A parity claim needs both apps running side by side (:8281 React, :5391 runtime) at the same widths.
- **No per-case or per-project fix.** A fix must work in every generated app (S: "nem hardcodolt igaz? azaz más projektnél nem okoz bajt majd").
- **No new switch or mode flag** to keep old and new behaviour side by side (S: `reactLook`, `--react-i18n`: "felesleges komplexitás"). Pick one behaviour.

## 8. Tests and snapshots

- **Every new public static helper gets a unit test** in `judo-ui-react/src/test/java/...`. Assert the behaviour (inputs, edge cases), not only that a string appears in the generated file.
- **Security- or contract-relevant output gets a render test** in the generated app (R#610: a `file-preview.test.tsx` asserting the no-preview path and no `<iframe>`).
- **Snapshots:** after a template change, run the itest module, then copy only the affected files from `target/frontend-react/` to `src/test/resources/snapshots/frontend-react/`. Commit them separately (`JNG-xxxx test(react): refresh itest snapshots for <what>`). Every changed snapshot line must trace to a template change in the same PR. If unrelated files change, the worktree had stale output: `mvn clean` and rebuild (S: #605 itest failed on old generated files).
- Never delete a snapshot to make the diff check pass.

## 9. Comments in templates

- A comment in an `.hbs` file ends up in every generated app. Keep only comments that explain *why* to an app developer (R#590: "remove the comments from the hbs files", but "This comment is okay" for an explanatory one).
- No `ponytail:` markers in templates (B: `FilterDialog.tsx.hbs:83`). A `TODO` names its ticket.

## 10. Commits, branches, PRs

- **Every commit subject starts with `JNG-xxxx `** (AGENTS.md; B: 12 of 44 commits on the JNG-6411 branch have none).
- **Work goes to the feature branch, never to `develop`** (S). One topic per commit; snapshot refresh separate.
- **Small PRs.** A reviewer refused a 300-file PR: "akkor elotte kotelezoen review-zhatod magad" (S). Review your own diff before asking a human.
- **No noise:** no whitespace-only hunks, reordering or unrelated files (S: "a reviewer nagyon érzékeny"). Do not bundle `.planning/**`, editor config or unrelated features (R#583, R#593).
- **Docs point at things that exist.** A header or `_doc` link must name a file or change a reviewer can open (R#610). Archive an OpenSpec change when it is done (R#579).
- Never post to a PR (comment, thread reply, review, resolution) without the operator's approval of the exact text.

## 11. Gates

```sh
# generator + its unit tests; per-run version so parallel runs do not overwrite each other's jar in ~/.m2
mvn -B clean install -pl judo-ui-react -am -Drevision=1.0.0-<change>-SNAPSHOT
# the itest module the change touches: Biome, snapshot diff, Vite build
mvn -B clean install -pl judo-ui-react-itest/<Module>/<module>__<actor> -am -Drevision=1.0.0-<change>-SNAPSHOT   # e.g. ActionGroupTest/action_group_test__god
```

A full `mvn clean install` takes over 15 minutes; run it once at the end, not while iterating (S). To see the change in the :8281 app, build it with the same version without editing its pom: `./judo.sh build -f -q -ma "-Djudo-ui-react-template-version=1.0.0-<change>-SNAPSHOT"`.

## 12. Before you report DONE

Run these from the repo root and paste the output. `B=origin/develop`.

```sh
d() { git diff $B...HEAD -U0 -- "$@"; }
# 1. judo-coding-rules section 6 type checks, on TS inside templates too
d '*.hbs' '*.ts' '*.tsx' | rg '^\+[^+].*(:\s*any\b|as any\b|<any>|as unknown as)'                       # must print nothing
d '*.hbs' '*.ts' '*.tsx' | rg -P '^\+(?!\+)(?!\s*(import|export)\b[^=]*\bas\b)(?!\s*(//|\*|\{\{!)).*\bas (?!const\b)[\w{(\[]'   # must print nothing
# 2. test ids only through named builders
d '*.hbs' | rg '^\+[^+].*(\}::[a-z-]+`|build\w*TestId\([^)]*'"'"'[a-z-]+::|data-testid="[^"{]+")'          # must print nothing
# 3. per-row lookups in render paths
d '*.hbs' | rg '^\+[^+].*(\.indexOf\(|\.filter\(.*\.(indexOf|includes)\()'                                 # each hit: not in a per-row/per-cell path, or say why
# 4. text and theme
d '*.hbs' | rg "^\+[^+].*(\w+ = '[A-Z][a-z]+( [a-z]+)*',|#[0-9a-fA-F]{3,6}\b|style=\{\{)"                 # must print nothing
# 5. locale keys added to all three files
for f in default en-US hu-HU; do echo "$f: $(d "*system_$f.json.hbs" | rg '^\+[^+]' | wc -l)"; done            # the three counts must match
# 6. public surface: removed or changed exports / signatures (each hit needs a "Behaviour changes" line)
git diff $B...HEAD -- '*components-api*' '*.hbs' | rg '^-\s*(export |\w+: \()'
# 7. new public helpers and their tests
d '*.java' | rg -o 'public static \S+ (\w+)\(' -r '$1' | while read m; do rg -q "$m\(" judo-ui-react/src/test || echo "no test: $m"; done   # must print nothing
# 8. markers, commits, noise
d '*.hbs' | rg '^\+[^+].*(ponytail:|TODO(?!\(JNG-))' -P                                                    # must print nothing
git log --format=%s $B..HEAD | rg -v '^JNG-[0-9]+ '                                                         # must print nothing
[ "$(git diff $B...HEAD --numstat | wc -l)" = "$(git diff -w --ignore-blank-lines $B...HEAD --numstat | wc -l)" ] || echo "whitespace-only files"
# 9. gates (section 11), every rc must be 0
```

If a rule cannot be met, stop and ask (`QUESTION`). Do not cast or hardcode around it.
