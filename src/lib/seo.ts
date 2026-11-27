import { absoluteSiteUrl, type SiteConfig } from '#lib/site-config.js';

export const OG_IMAGE_PATH = '/og-image.png';
export const OG_IMAGE_ALT = 'CachePass: open-source, self-hosted, zero-knowledge password manager';

export interface PageSeoInput {
	/** Short page title; the site name is appended automatically (except on the home page). */
	title: string;
	description: string;
	/** Site path of the page, e.g. `/security`. */
	path: string;
}

export interface PageMeta {
	title: string;
	description: string;
	/** Present only when PUBLIC_SITE_URL is configured. */
	canonical: string | undefined;
	/** Absolute OG image URL; present only when PUBLIC_SITE_URL is configured. */
	image: string | undefined;
	imageAlt: string;
	siteName: string;
}

export function buildPageMeta(
	input: PageSeoInput,
	config: Pick<SiteConfig, 'name' | 'siteUrl'>
): PageMeta {
	const title = input.path === '/' ? input.title : `${input.title} · ${config.name}`;
	return {
		title,
		description: input.description,
		canonical: absoluteSiteUrl(config, input.path),
		image: absoluteSiteUrl(config, OG_IMAGE_PATH),
		imageAlt: OG_IMAGE_ALT,
		siteName: config.name
	};
}
