# AGENTS.md — `judo-diff-checker-maven-plugin/src/main/java/hu/blackbelt/judo/diffchecker`

Java package of the `checkDiffs` Maven plugin that fails the build when a source file differs from its snapshot.

| File | Purpose |
| --- | --- |
| `DiffCheckerMojo.java` | `checkDiffs` mojo, `VERIFY` phase. Compares each `sources` file with `<source>` + `snapshotPostfix` in `snapshotDirectory`. Missing snapshot: created when `createSnapshotIfNotExists`, else error. `forceSnapshotOverwrite` rewrites it. A difference prints a unified diff to `System.out` and throws `MojoExecutionException`. `sourceDirectory` and `snapshotDirectory` are required. |
