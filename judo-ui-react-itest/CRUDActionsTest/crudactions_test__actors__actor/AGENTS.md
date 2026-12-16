# CRUDActionsTest / crudactions_test__actors__actor — itest (Actor)

Rows cover edited files only.

| File | Purpose |
|---|---|
| `pom.xml` | Actor generation + pnpm build. `maven-antrun-plugin` execs `seed-legacy-installer` (`initialize`: writes unmodified `setup-node-env.sh` + MD5 entry in `target/frontend-react/.generated-files-actor`) and `verify-legacy-installer-deleted` (`process-sources`: fails if file or index entry survives generation, or `README.md` is untracked). TP-63. See change: project-local-toolchain |
