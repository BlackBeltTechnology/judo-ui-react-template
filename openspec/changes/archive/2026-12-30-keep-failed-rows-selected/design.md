## Decisions

- **The rows are tracked in `useCRUDDialog`, not in `CRUDDialog`.** Escape is handled outside the dialog content, so only the hook can report the same result for every way of closing.
- **A row leaves the list when it succeeds.** The rest is reported as failed.
- **Closing does not stop the run.** That is unchanged, so the hook reports the result only when the last row of the run is finished. An earlier result would keep rows selected that succeed later.
- **Clear counts as failed only when the `set` request fails.** After a successful request the relation is empty, even if the refresh fails.
