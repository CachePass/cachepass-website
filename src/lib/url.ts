/**
 * Validates an optional, build-time URL setting.
 *
 * - `undefined`, empty or whitespace-only values mean "not configured" and return `undefined`.
 * - Anything else must be an absolute `http:` or `https:` URL; otherwise an error is thrown so
 *   a misconfigured build fails loudly instead of shipping a broken link.
 * - Trailing slashes are removed so paths can be appended safely.
 */
export function parseOptionalUrl(name: string, value: string | undefined): string | undefined {
	const trimmed = value?.trim();
	if (!trimmed) return undefined;

	let url: URL;
	try {
		url = new URL(trimmed);
	} catch {
		throw new Error(`${name} must be an absolute http(s) URL (received "${trimmed}")`);
	}

	if (url.protocol !== 'https:' && url.protocol !== 'http:') {
		throw new Error(`${name} must use http or https (received "${url.protocol}")`);
	}
	if (url.username || url.password) {
		throw new Error(`${name} must not contain credentials`);
	}

	return url.href.replace(/\/+$/, '');
}

/** Joins an origin (or origin + base path) and an absolute site path. */
export function joinUrl(origin: string, path: string): string {
	const base = origin.replace(/\/+$/, '');
	if (path === '/' || path === '') return `${base}/`;
	return `${base}/${path.replace(/^\/+/, '')}`;
}
