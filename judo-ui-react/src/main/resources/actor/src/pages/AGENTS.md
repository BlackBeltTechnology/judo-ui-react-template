# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/pages`

Generated page components of the React actor: one page per model page, with its view-model context, customization hook type and action types.

| File | Purpose |
| --- | --- |
| `Redirect.tsx.hbs` | Exports `Redirect` and `REDIRECT_HOOK_INTERFACE_KEY`. Calls the `RedirectServiceHook` service once on mount with the search params; shows an error text when it throws. `useEffect` has empty deps. |
| `context.tsx.hbs` | Exports `<Container>ViewModelContext` and `<Container>ViewModel`: `setIsLoading`, `setEditMode`, `refresh`, and `selectionDiff` for selector pages. |
| `customization.ts.hbs` | Exports `<Page>_ACTIONS_HOOK_INTERFACE_KEY` and `<Container>ActionsHook`, the hook type custom code registers to add actions. Empty-dashboard containers get only a placeholder export. |
| `index.tsx.hbs` | Default export: the page component with services, state, actions and `viewModel` provided through the page context. Empty-dashboard containers render a `ComponentProxy` (`DashboardPage`) with an `<h1>Hello!</h1>` fallback. Non-eager inline edit of a draft row calls `alert()` if the table is not creatable. |
| `types.ts.hbs` | Exports `<Container>PageActionsExtended`, which adds optional `post<Action>` callbacks for operation actions, and `<Page>XMIID` constants. |
