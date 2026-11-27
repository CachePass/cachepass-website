<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/cachepass-logo-dark.png">
    <img src=".github/assets/cachepass-logo-light.png" alt="CachePass" width="340">
  </picture>
</p>

<h3 align="center">CachePass Website</h3>

<p align="center">
  The public product site for CachePass — what it is, how its security model works<br>
  (including its limits) and how to self-host it.
</p>

<p align="center">
  <a href="LICENSE"><img alt="License: AGPL-3.0-only" src="https://img.shields.io/badge/license-AGPL--3.0--only-1f3a5f"></a>
  <img alt="SvelteKit 3, fully prerendered" src="https://img.shields.io/badge/SvelteKit%203-prerendered-ff3e00">
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind%20CSS-v4-0ea5e9">
  <img alt="No cookies, no trackers" src="https://img.shields.io/badge/cookies%20%26%20trackers-none-2f855a">
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#configuration">Configuration</a> ·
  <a href="#deployment">Deployment</a> ·
  <a href="#content-principles">Content principles</a>
</p>

---

## Overview

A fast, fully prerendered SvelteKit site with pages for the product, features,
security model, self-hosting, documentation, project background, privacy and
licensing. It includes an interactive preview of the vault interface built from
real components with clearly fictional sample data.

This repository is independent: it does not depend on
[cachepass-webapp](https://github.com/CachePass/cachepass-webapp) or
[cachepass-backend](https://github.com/CachePass/cachepass-backend) at build time or
at runtime, and only links to them when their URLs are configured.

**Highlights**

- Static HTML for every page, a generated `sitemap.xml`, `robots.txt`, Open Graph
  metadata and a social preview image
- Light and dark themes, responsive layout, semantic landmarks and keyboard-friendly
  navigation, with motion that respects `prefers-reduced-motion`
- Self-hosted fonts and no third-party requests — the site sets no cookies and loads
  no analytics

## Tech stack

| Layer      | Choice                                                                          |
| ---------- | ------------------------------------------------------------------------------- |
| Framework  | [SvelteKit 3](https://svelte.dev/docs/kit), Svelte 5 runes, TypeScript (strict) |
| Output     | `@sveltejs/adapter-static`, every route prerendered                             |
| Styling    | Tailwind CSS v4, shadcn-svelte (`bits-ui`), Lucide icons                        |
| Typography | Geist and Geist Mono via `@fontsource-variable` (self-hosted)                   |
| Testing    | Vitest (node + browser component tests), Playwright end-to-end                  |
| Tooling    | [Bun](https://bun.sh), Prettier, type-aware ESLint                              |

## Getting started

```sh
bun install
bun run dev            # http://localhost:5173
```

Browser tests use Chromium; install it once with `bunx playwright install chromium`.

| Command               | Purpose                                                    |
| --------------------- | ---------------------------------------------------------- |
| `bun run dev`         | Start the development server                               |
| `bun run build`       | Prerender the whole site into `build/`                     |
| `bun run preview`     | Serve the production build on http://localhost:4173        |
| `bun run check`       | `svelte-check` with strict TypeScript                      |
| `bun run lint`        | Prettier check and ESLint                                  |
| `bun run format`      | Format with Prettier                                       |
| `bun run test`        | Vitest (node and browser projects), then Playwright        |
| `bun run test:e2e`    | Playwright only (builds and previews the site itself)      |
| `bun run og:generate` | Re-render `static/og-image.png` from its HTML/SVG template |

## Configuration

All configuration is optional and happens at **build time** through public
environment variables, declared and validated in `src/env.ts`. Copy `.env.example` to
`.env`, or set them in your host's build settings.

| Variable                | Used for                                                             | When unset                                                                        |
| ----------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL`       | Canonical URLs, `og:url`, `og:image`, `sitemap.xml`                  | No canonical / Open Graph URL tags; sitemap falls back to `http://localhost:4173` |
| `PUBLIC_REPOSITORY_URL` | Source-code links, `git clone` commands and documentation file links | Text "Repository link coming soon", placeholder clone URLs, plain file paths      |
| `PUBLIC_WEBAPP_URL`     | "Open web app" buttons                                               | Hidden                                                                            |

Values must be absolute `http(s)` URLs; anything else fails the build. For the
official site, build with:

```sh
PUBLIC_SITE_URL=https://<your-site-domain> \
PUBLIC_REPOSITORY_URL=https://github.com/CachePass \
bun run build
```

## Deployment

The site is a folder of static files — upload `build/` to any static host (object
storage with a CDN, Netlify, Cloudflare Pages, GitHub Pages, nginx, Caddy, …).

- Pages are emitted as `about.html`, `security.html`, …; configure the host to serve
  `/about` from `about.html` (most static hosts do this automatically).
- Point the host's 404 handling at `404.html`.
- `robots.txt` and `og-image.png` come from `static/`; `sitemap.xml` is prerendered
  from the page list in `src/lib/content/pages.ts`.
- If you add a Content Security Policy at the host, allow the single small inline
  script that `mode-watcher` uses to apply the theme before first paint.

## Project structure

```
src/
├── env.ts                  build-time environment variable declarations
├── lib/
│   ├── config.ts           site configuration from public env vars
│   ├── content/            page list, features, security, self-hosting, docs, preview data
│   ├── components/
│   │   ├── layout/         header, mobile navigation, footer, theme toggle, skip link
│   │   ├── sections/       home page sections
│   │   ├── preview/        interactive vault interface preview
│   │   ├── shared/         logo, SEO, headings, code blocks, diagram, links, notices
│   │   └── ui/             shadcn-svelte components
│   └── seo.ts · sitemap.ts · url.ts · site-config.ts
└── routes/                 home, features, security, self-hosting, docs, about,
                            privacy, license, sitemap.xml, error page
e2e/                        Playwright tests
static/                     robots.txt, og-image.png
```

## Content principles

Every product claim must match the CachePass
[design documents](https://github.com/CachePass/cachepass-docs). The site never
invents URLs, testimonials, user counts, certifications or performance numbers, and
the "not independently audited" status stays visible until an external review has
taken place. `src/lib/content/claims.spec.ts` enforces part of this automatically.

## Related repositories

| Repository                                                          | Role                                                                    |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [cachepass-webapp](https://github.com/CachePass/cachepass-webapp)   | Client application and vault cryptography                               |
| [cachepass-backend](https://github.com/CachePass/cachepass-backend) | API, database and deployment                                            |
| [cachepass-docs](https://github.com/CachePass/cachepass-docs)       | Architecture, cryptography specification, threat model, security policy |

## License

Licensed under the [GNU Affero General Public License v3.0 only](LICENSE).
