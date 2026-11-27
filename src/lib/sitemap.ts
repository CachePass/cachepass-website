import { joinUrl } from '#lib/url.js';

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

/** Renders a sitemap.xml document listing every path as an absolute URL on `origin`. */
export function buildSitemap(origin: string, paths: readonly string[]): string {
	const unique = [...new Set(paths)];
	const urls = unique
		.map((path) => `\t<url>\n\t\t<loc>${escapeXml(joinUrl(origin, path))}</loc>\n\t</url>`)
		.join('\n');

	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
		urls,
		'</urlset>',
		''
	].join('\n');
}
