# CRUDActionsTest / crudactions_test__actors__actor — itest (Actor)

Rows cover edited files only.

| File | Purpose |
|---|---|
| `pom.xml` | Actor generation + pnpm build. `maven-antrun-plugin` execs `seed-legacy-installer` (`initialize`: only when no previous `.generated-files-actor` exists; writes unmodified `setup-node-env.sh` + MD5 entry in `target/frontend-react/.generated-files-actor`) and `verify-legacy-installer-deleted` (`generate-sources`, right after the generator, before the frontend plugin so a pnpm failure cannot hide it: fails if file or index entry survives generation, or `README.md` is untracked). TP-63. See change: project-local-toolchain |
