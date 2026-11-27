import { describe, expect, it } from 'vitest';
import { buildPageMeta, OG_IMAGE_PATH } from './seo.js';

const unset = { name: 'CachePass', siteUrl: undefined };
const set = { name: 'CachePass', siteUrl: 'https://cachepass.example.org' };

describe('buildPageMeta', () => {
	it('appends the site name on sub-pages but not on the home page', () => {
		expect(
			buildPageMeta({ title: 'Security model', description: 'd', path: '/security' }, unset).title
		).toBe('Security model · CachePass');
		expect(
			buildPageMeta({ title: 'CachePass · Home', description: 'd', path: '/' }, unset).title
		).toBe('CachePass · Home');
	});

	it('omits canonical and image URLs when PUBLIC_SITE_URL is unset', () => {
		const meta = buildPageMeta({ title: 'Docs', description: 'd', path: '/docs' }, unset);
		expect(meta.canonical).toBeUndefined();
		expect(meta.image).toBeUndefined();
	});

	it('emits absolute canonical and image URLs when PUBLIC_SITE_URL is set', () => {
		const meta = buildPageMeta({ title: 'Docs', description: 'd', path: '/docs' }, set);
		expect(meta.canonical).toBe('https://cachepass.example.org/docs');
		expect(meta.image).toBe(`https://cachepass.example.org${OG_IMAGE_PATH}`);
	});
});
