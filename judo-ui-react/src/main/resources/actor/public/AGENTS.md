# AGENTS.md — `judo-ui-react/src/main/resources/actor/public`

Static web assets under `actor/public` resources: icon set, web app manifest template, tile config and robots file. Binary images are not listed.

| File | Purpose |
| --- | --- |
| `browserconfig.xml` | Windows tile config. Points `square150x150logo` at `/mstile-150x150.png` and sets `TileColor` to `#da532c`. Static, no template placeholders. |
| `manifest.json.hbs` | Handlebars web app manifest. Fills `short_name` from `application.actor.simpleName` and `name` from `application.modelName` and `application.actor.simpleName`. Lists icons `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`. |
| `robots.txt` | Allows all crawlers: `User-agent: *` with an empty `Disallow:` line. |
