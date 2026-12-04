# Vasilkoff Tools

Standalone, static Astro + React tools extracted from Vasilkoff.com. Uses the original Mulish typography, burgundy palette, shared CSS, logo, and light/dark themes. No backend or environment secrets are required.

Production: https://vasilkoff-tools.web.app

Custom domain / canonical URLs: https://tools.vasilkoff.com

## Develop and verify

```sh
npm ci
npm run dev
npm run build
npm run preview -- --host 127.0.0.1 --port 4325
npm test
```

The browser smoke test uses installed Google Chrome. Override `TEST_BASE_URL` to test another preview or production URL. It covers all six tools, PAD specification loading, XML downloads, canonical URLs, theme persistence, mobile layouts, and browser errors.

## Deploy

```sh
npm run build
direnv exec . firebase deploy --only hosting --project vasilkoff-tools
```

Firebase credentials are scoped to this checkout by `.envrc` and kept in ignored `.direnv/`. Never commit credentials or Firebase deployment caches.

## Routes

- `/rich-text2md`
- `/html2md`
- `/md2html`
- `/markdown-table-generator`
- `/timezone-availability` (including shared `?timezones=` URLs)
- `/pad-make`
- `/pad-make/pad-specification`

The homepage links to every tool. Each page is prerendered with a self-canonical URL, metadata, and the original explanatory content. React hydrates the interactive tools in the browser. Main-site service and blog links point back to vasilkoff.com.

The original vasilkoff.com routes remain available while the tools custom domain finishes DNS/TLS provisioning. Once HTTPS works on tools.vasilkoff.com, the main site can redirect those routes and update its developer-tool links.
