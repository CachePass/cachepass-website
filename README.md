# cachepass-website

The public website for **CachePass**, an open-source, self-hosted, zero-knowledge password
manager. It explains the product, summarises the security model (including its limits) and
walks operators through self-hosting.

This repository is independent: it does not depend on `cachepass-webapp` or
`cachepass-backend` at build time or at runtime. It only links to them, and only when their
URLs are configured.

> The official source lives at **https://github.com/CachePass** — set
> `PUBLIC_REPOSITORY_URL=https://github.com/CachePass` when building the public site.

## Stack

- [SvelteKit 3](https://svelte.dev/docs/kit) + Svelte 5 (runes) + TypeScript, fully prerendered
  with `@sveltejs/adapter-static`
- Tailwind CSS v4 (`@tailwindcss/vite`) with a `tailwind.config.ts` loaded through `@config`
- shadcn-svelte components (`bits-ui`), Lucide icons, `mode-watcher` for light/dark themes
- Self-hosted fonts: Geist and Geist Mono via `@fontsource-variable/*` (no external requests)
- Vitest (node unit tests + browser component tests) and Playwright end-to-end tests
- [Bun](https://bun.sh) as package manager and script runner

## Development

```sh
bun install
bun run dev            # dev server on http://localhost:5173
```

| Command               | What it does                                               |
| --------------------- | ---------------------------------------------------------- |
| `bun run dev`         | Start the Vite dev server                                  |
| `bun run build`       | Prerender the whole site into `build/`                     |
| `bun run preview`     | Serve the production build on http://localhost:4173        |
| `bun run check`       | `svelte-kit sync` + `svelte-check` (strict TypeScript)     |
| `bun run lint`        | Prettier check + ESLint                                    |
| `bun run format`      | Prettier write                                             |
| `bun run test`        | Vitest (node + browser projects) then Playwright e2e       |
| `bun run test:unit`   | Vitest in watch mode                                       |
| `bun run test:e2e`    | Playwright only (builds and previews the site itself)      |
| `bun run og:generate` | Re-render `static/og-image.png` from its HTML/SVG template |

Playwright and Vitest browser tests use Chromium. If it is not installed yet, run
`bunx playwright install chromium` once.

## Configuration

All configuration is optional and happens at **build time** through public environment
variables, declared and validated in `src/env.ts` (SvelteKit 3's `defineEnvVars`) and read
from `$app/env/public` in `src/lib/config.ts`. Copy `.env.example` to `.env`, or set them in
your host's build settings.

| Variable                | Used for                                                              | When unset                                                                  |
| ----------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL`       | Canonical URLs, `og:url`, `og:image`, sitemap.xml                     | No canonical/OG URL tags; sitemap falls back to `http://localhost:4173`     |
| `PUBLIC_REPOSITORY_URL` | "Source code" links and the `git clone` commands (`<url>/<repo>.git`) | Replaced by the text "Repository link coming soon" / placeholder clone URLs |
| `PUBLIC_WEBAPP_URL`     | "Open web app" buttons                                                | Hidden                                                                      |

Values must be absolute `http(s)` URLs; anything else fails the build. **Set
`PUBLIC_SITE_URL` for every production build**, otherwise the sitemap points at localhost and
social previews have no image. Values are inlined into the HTML, so changing one requires a
rebuild.

## Deployment

The site is a folder of static files. Build it and upload `build/` to any static host
(object storage + CDN, Netlify, Cloudflare Pages, GitHub Pages, nginx, Caddy, …):

```sh
PUBLIC_SITE_URL=https://cachepass.example.org bun run build
# upload ./build
```

- Pages are emitted as `about.html`, `security.html`, … (SvelteKit's default
  `trailingSlash: 'never'`). Configure the host to serve `/about` from `about.html`; most
  static hosts do this automatically.
- `404.html` is a fallback page that renders the "not found" screen; point your host's 404
  handling at it.
- `robots.txt` and `og-image.png` come from `static/`; `sitemap.xml` is prerendered from the
  page list in `src/lib/content/pages.ts`.
- The site sets no cookies and loads nothing from third parties, so no consent banner is
  needed. If you add a Content Security Policy at the host, note that `mode-watcher` injects
  one small inline script to apply the theme before first paint.

## Project structure

```
src/
├── env.ts                      build-time env var declarations (validated, public, static)
├── app.html
├── lib/
│   ├── config.ts               site config wired to $app/env/public
│   ├── site-config.ts          pure config logic (no fabricated URLs)
│   ├── seo.ts · sitemap.ts · url.ts
│   ├── content/                page list, features, security, self-hosting, docs, preview data
│   ├── components/
│   │   ├── layout/             header, mobile nav (sheet), footer, theme toggle, skip link
│   │   ├── sections/           home page sections
│   │   ├── preview/            interactive vault UI preview (sample data)
│   │   ├── shared/             logo, SEO, headings, code block, diagram, links, notices
│   │   └── ui/                 shadcn-svelte components
│   └── assets/favicon.svg
└── routes/                     +layout, home, features, security, self-hosting, docs,
                                about, privacy, license, sitemap.xml, +error
e2e/                            Playwright tests
scripts/generate-og-image.ts    renders static/og-image.png
static/                         robots.txt, og-image.png
tailwind.config.ts              font, motion and width tokens (loaded via @config)
```

## Content rules

Every product claim on this site must match the CachePass design documents
(`ARCHITECTURE.md`, `CRYPTOGRAPHY.md`, `THREAT_MODEL.md`, `SECURITY.md`). No invented URLs,
testimonials, user counts, certifications or performance numbers, and the "not independently
audited" status stays visible until an external review has happened. `src/lib/content/claims.spec.ts`
enforces part of this automatically.

## License

CachePass is intended to be released under **AGPL-3.0-only**. The `LICENSE` file at the root
of each repository is authoritative; add the full AGPL-3.0 text here before publishing if it is
not present yet.
