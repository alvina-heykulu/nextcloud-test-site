# Nextcloud test site

A modified copy of [ateeducacion/nextcloud-playground](https://github.com/ateeducacion/nextcloud-playground)
(AGPL-3.0, upstream commit 7febea8), used as a pretend customer app for automated QA.

Every page load boots a fresh Nextcloud in the visitor's own browser (PHP compiled to WebAssembly).
Nothing is stored on a server, and nothing is shared between visitors.

## Changes from upstream

- The playground toolbar and side panel are hidden (`src/styles/test-site.css`), so only Nextcloud shows.
- The browser tab mirrors Nextcloud's own page title and icon (`src/shell/test-site-title.js`).
- The default blueprint (`assets/blueprints/default.blueprint.json`) seeds a fake company:
  groups Sales, Support and Managers, users Maya Chen, Omar Haddad and Lena Fischer, and
  folders Clients, Projects, Finance and HR.
- Error reporting to the upstream Sentry project is switched off (`playground.config.json`).
- Only Nextcloud 35 is built. The workflow deploys to GitHub Pages only.
- Pages carry `noindex` so search engines skip them.

The full source, including these changes, is this repository, as AGPL-3.0 requires.
