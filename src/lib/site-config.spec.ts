import { describe, expect, it } from 'vitest';
import {
	FALLBACK_SITE_ORIGIN,
	REPOSITORY_PLACEHOLDER,
	absoluteSiteUrl,
	createSiteConfig
} from './site-config.js';

describe('createSiteConfig', () => {
	it('never fabricates URLs when nothing is configured', () => {
		const config = createSiteConfig({});

		expect(config.siteUrl).toBeUndefined();
		expect(config.repositoryUrl).toBeUndefined();
		expect(config.webappUrl).toBeUndefined();
		// Only the sitemap gets a (documented) local fallback.
		expect(config.sitemapOrigin).toBe(FALLBACK_SITE_ORIGIN);
		expect(JSON.stringify(config)).not.toMatch(/github|gitlab|codeberg|bitbucket/i);
	});

	it('treats empty strings (e.g. blank lines in .env) as unset', () => {
		const config = createSiteConfig({ siteUrl: '', repositoryUrl: ' ', webappUrl: '' });
		expect(config.siteUrl).toBeUndefined();
		expect(config.repositoryUrl).toBeUndefined();
		expect(config.webappUrl).toBeUndefined();
	});

	it('uses configured values verbatim (normalised)', () => {
		const config = createSiteConfig({
			siteUrl: 'https://cachepass.example.org/',
			repositoryUrl: 'https://code.example.net/cachepass',
			webappUrl: 'https://vault.example.com'
		});

		expect(config.siteUrl).toBe('https://cachepass.example.org');
		expect(config.repositoryUrl).toBe('https://code.example.net/cachepass');
		expect(config.webappUrl).toBe('https://vault.example.com');
		expect(config.sitemapOrigin).toBe('https://cachepass.example.org');
	});

	it('states the intended license', () => {
		expect(createSiteConfig({}).license).toBe('AGPL-3.0-only');
	});

	it('exposes the placeholder text used instead of a repository link', () => {
		expect(REPOSITORY_PLACEHOLDER).toBe('Repository link coming soon');
	});
});

describe('absoluteSiteUrl', () => {
	it('is undefined without a site URL', () => {
		expect(absoluteSiteUrl({ siteUrl: undefined }, '/security')).toBeUndefined();
	});

	it('builds absolute URLs from the configured origin', () => {
		expect(absoluteSiteUrl({ siteUrl: 'https://cachepass.example.org' }, '/security')).toBe(
			'https://cachepass.example.org/security'
		);
		expect(absoluteSiteUrl({ siteUrl: 'https://cachepass.example.org' }, '/')).toBe(
			'https://cachepass.example.org/'
		);
	});
});
