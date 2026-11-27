# cachepass-website

Public marketing site for CachePass (open-source, self-hosted, zero-knowledge password manager).
SvelteKit 3 + Svelte 5 runes + TypeScript, Tailwind v4, shadcn-svelte, Bun. Fully prerendered
static site (`adapter-static`).

## Boundaries

- This repo must **not** depend on `cachepass-webapp` or `cachepass-backend` (no imports, no
  shared packages, no build steps reaching into them). It only links to them via configured URLs.
- Product facts come from the CachePass design docs (ARCHITECTURE, CRYPTOGRAPHY, THREAT_MODEL,
  SECURITY). If copy disagrees with them, the docs win: fix the copy, don't embellish.

## Content rules (non-negotiable)

- **No invented links.** Site, repository and web app URLs come only from `PUBLIC_SITE_URL`,
  `PUBLIC_REPOSITORY_URL`, `PUBLIC_WEBAPP_URL` (`src/env.ts` → `src/lib/config.ts`). When unset,
  hide the link or render `RepositoryLink`'s placeholder text. Never hard-code a code-hosting URL.
- **No unverifiable claims:** no testimonials, user counts, logos, certifications, audit badges,
  performance numbers, "military-grade"/"unhackable"/"100% secure" wording.
- Keep the limitations visible: malicious server-delivered code, compromised devices, no
  independent audit yet, lost master password = unrecoverable vault.
- The website itself uses no cookies, analytics, trackers, external fonts or CDNs. Keep it so.
- Preview/sample data must stay obviously fictional (`example.com`/`.org`/`.net`, `192.0.2.x`).

## Code conventions

- Svelte 5 runes only; strict TypeScript; small components in
  `src/lib/components/{layout,sections,preview,shared}`, copy/data in `src/lib/content/`.
- Imports use `#lib/...` subpath imports **with extensions** (`#lib/config.js`,
  `#lib/components/ui/button/index.js`, `.svelte` for components). Not `$lib`.
- Internal links: `href={resolve('/path')}` from `$app/paths`. `Button`'s `href` accepts only
  resolved internal paths. External links: `ExternalLink` (adds `rel="external noopener noreferrer"`).
- Only routes/layout (and `Seo`) import `#lib/config.js`; pass URLs to components as props so
  components stay testable.
- Use `buttonVariants` from `#lib/components/ui/button/variants.js` (typed for ESLint).
- Colours via theme tokens (`text-brand`, `bg-brand-soft`, `text-warning`, shadcn tokens);
  check both light and dark themes and mobile. Motion must be subtle and `motion-safe:`.
- Accessibility: landmarks, one `h1` per page, labelled icon buttons, visible focus, AA contrast.

## Commands

```sh
bun run dev | build | preview
bun run check      # svelte-check, must be 0 errors / 0 warnings
bun run lint       # prettier --check + eslint, must be clean (fix, don't disable rules)
bun run format
bun run test       # vitest (server + browser projects) then playwright e2e
bun run og:generate
```

## Testing requirements

- Every change keeps `check`, `lint`, `test` and `build` green.
- Pure logic (`*.ts`) gets node tests (`*.spec.ts`); components get browser tests
  (`*.svelte.spec.ts`, `await render(...)` from `vitest-browser-svelte`); user-facing flows get
  Playwright tests in `e2e/*.e2e.ts`.
- New pages: add them to `src/lib/content/pages.ts` (drives nav, sitemap and e2e coverage).
- `src/lib/content/claims.spec.ts` guards the content rules; extend it rather than weaken it.

## Git

- Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `chore:` …).
- Never force-push. Don't commit `.env`, `build/`, `.svelte-kit/` or `test-results/`.

## Cleanup

After building/testing: stop dev/preview servers and delete `build/` and `.svelte-kit/output`
(keep `node_modules/`).
