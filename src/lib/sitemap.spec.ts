import { describe, expect, it } from 'vitest';
import { buildSitemap } from './sitemap.js';
import { allPages } from './content/pages.js';
import { FALLBACK_SITE_ORIGIN } from './site-config.js';

const locs = (xml: string) => [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

describe('buildSitemap', () => {
	it('renders a valid urlset with absolute URLs', () => {
		const xml = buildSitemap('https://cachepass.example.org', ['/', '/security']);
		expect(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')).toBe(true);
		expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
		expect(locs(xml)).toEqual([
			'https://cachepass.example.org/',
			'https://cachepass.example.org/security'
		]);
	});

	it('lists every site page exactly once', () => {
		const paths = allPages.map((page) => page.path);
		const xml = buildSitemap(FALLBACK_SITE_ORIGIN, [...paths, '/security']);
		expect(locs(xml)).toEqual(
			paths.map((path) => `${FALLBACK_SITE_ORIGIN}${path === '/' ? '/' : path}`)
		);
		expect(paths).toHaveLength(8);
	});

	it('escapes XML special characters', () => {
		const xml = buildSitemap('https://example.org', ['/a&b']);
		expect(xml).toContain('<loc>https://example.org/a&amp;b</loc>');
	});
});
