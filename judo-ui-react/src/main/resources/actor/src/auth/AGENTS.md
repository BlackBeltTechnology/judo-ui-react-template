# AGENTS.md — `judo-ui-react/src/main/resources/actor/src/auth`

Handlebars templates for OIDC login in the generated React app: the `Auth` gate, principal context, the axios token interceptor, the access-filter proxy and the error box. `principal-context.tsx.hbs` is wholly gated by `application.authentication`; `index.tsx.hbs` and `axiosInterceptor.ts.hbs` have no such condition, and `Auth.tsx.hbs` branches on `supportGuestAccess`.

| File | Purpose |
| --- | --- |
| `Auth.tsx.hbs` | Exports `Auth` and `GUEST_PAGE_INTERFACE_KEY`. Without `supportGuestAccess` it calls `signinRedirect()` when logged out and on `addAccessTokenExpired` asks a confirm and reloads if accepted. Logged-out users see `Unable to log in` unless guest access is on, then a `GuestPage` proxy with a login button. |
| `AuthErrorBox.tsx.hbs` | Exports `AuthErrorBox({ title, message })` and `AuthErrorBoxProps`. Logout and reload buttons render only with `application.authentication`. `doLogout` is memoized on `isAuthenticated` only. |
| `AuthProxyComponent.tsx.hbs` | Exports `AuthProxyComponent`. With authentication it renders the best service for `filter`, passing it `children` and the other props; with no match it renders the children. Uses `!` on the `FRAMEWORK_SERVICE_UTILS` lookups. Without authentication it renders the children. |
| `axiosInterceptor.ts.hbs` | Exports `storeMeta`, `storageKey`, `clearSecurityStorage`, `userStore`, `getUser` and the three axios interceptors. Adds `Authorization: Bearer` except for URLs ending `~meta`. The empty `catch` swallows errors. A 401 clears storage and reloads. `getItem` ignores its key argument. |
| `constants.ts.hbs` | Exports `appBaseUri`, built from `<base href>` and `endWithSlash`. `document.querySelector('base')!` throws at import if no `<base>` element exists. Exports `ACCESS_FILTER_COMPONENT_INTERFACE_KEY` and `AccessFilterComponentProps` only with authentication. |
| `index.tsx.hbs` | Barrel with `export *` from the six auth modules. Not conditional on `application.authentication`, so it always emits all six. |
| `principal-context.tsx.hbs` | With authentication: exports `PrincipalProvider`, `usePrincipal`, `PrincipalContext` and `RestErrorData`. Loads the principal when `isAuthenticated`. On 403 it reads `response.data.code` without a null check. Without authentication exports only `default {}`. |
