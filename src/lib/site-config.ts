import { joinUrl, parseOptionalUrl } from '#lib/url.js';

/** Origin used for sitemap.xml when PUBLIC_SITE_URL is not configured (local preview). */
export const FALLBACK_SITE_ORIGIN = 'http://localhost:4173';

/** Text shown wherever a source-code link would go while no repository URL is configured. */
export const REPOSITORY_PLACEHOLDER = 'Repository link coming soon';

export interface RawSiteEnv {
	siteUrl?: string | undefined;
	repositoryUrl?: string | undefined;
	webappUrl?: string | undefined;
}

export interface SiteConfig {
	name: string;
	tagline: string;
	description: string;
	license: string;
	/** Public origin of this website, if configured. */
	siteUrl: string | undefined;
	/** Source-code hosting location, if configured. */
	repositoryUrl: string | undefined;
	/** A CachePass web app instance, if configured. */
	webappUrl: string | undefined;
	/** Origin used for absolute URLs in sitemap.xml (falls back to local preview). */
	sitemapOrigin: string;
}

/**
 * Builds the site configuration from (possibly unset) build-time values.
 * Never fabricates a URL: anything not provided stays `undefined`.
 */
export function createSiteConfig(env: RawSiteEnv): SiteConfig {
	const siteUrl = parseOptionalUrl('PUBLIC_SITE_URL', env.siteUrl);

	return {
		name: 'CachePass',
		tagline: 'Open-source, self-hosted, zero-knowledge password manager',
		description:
			'CachePass is an open-source, self-hosted password manager. Your vault is encrypted in the browser with Argon2id and XChaCha20-Poly1305; the server only ever stores ciphertext.',
		license: 'AGPL-3.0-only',
		siteUrl,
		repositoryUrl: parseOptionalUrl('PUBLIC_REPOSITORY_URL', env.repositoryUrl),
		webappUrl: parseOptionalUrl('PUBLIC_WEBAPP_URL', env.webappUrl),
		sitemapOrigin: siteUrl ?? FALLBACK_SITE_ORIGIN
	};
}

/** Absolute URL for a site path, or `undefined` when the public site URL is unknown. */
export function absoluteSiteUrl(config: Pick<SiteConfig, 'siteUrl'>, path: string) {
	return config.siteUrl ? joinUrl(config.siteUrl, path) : undefined;
}
