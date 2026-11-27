import { siteConfig } from '#lib/config.js';
import { allPages } from '#lib/content/pages.js';
import { buildSitemap } from '#lib/sitemap.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () =>
	new Response(
		buildSitemap(
			siteConfig.sitemapOrigin,
			allPages.map((page) => page.path)
		),
		{ headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
	);
