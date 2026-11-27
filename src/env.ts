import { defineEnvVars } from '@sveltejs/kit/env';
import { parseOptionalUrl } from '#lib/url.js';

/**
 * Build-time public configuration (see `.env.example`).
 *
 * Every variable is optional and static: its value is validated and inlined when the site is
 * built, which is what a fully prerendered site needs. Unset values stay `undefined`; the UI
 * then hides or replaces the corresponding links instead of inventing a URL.
 */
function optionalUrl(name: string, description: string) {
	return {
		public: true,
		static: true,
		description,
		schema: (value: string | undefined) => parseOptionalUrl(name, value)
	};
}

export const variables = defineEnvVars({
	PUBLIC_SITE_URL: optionalUrl(
		'PUBLIC_SITE_URL',
		'Public origin of the website. Used for canonical URLs, Open Graph URLs and sitemap.xml.'
	),
	PUBLIC_REPOSITORY_URL: optionalUrl(
		'PUBLIC_REPOSITORY_URL',
		'Where the CachePass source code is hosted. Source-code links are hidden when unset.'
	),
	PUBLIC_WEBAPP_URL: optionalUrl(
		'PUBLIC_WEBAPP_URL',
		'A CachePass web app instance. "Open web app" links are hidden when unset.'
	)
});
