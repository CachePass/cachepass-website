import { describe, expect, it } from 'vitest';
import { joinUrl, parseOptionalUrl } from './url.js';

describe('parseOptionalUrl', () => {
	it.each([undefined, '', '   ', '\n\t'])('treats %j as not configured', (value) => {
		expect(parseOptionalUrl('X', value)).toBeUndefined();
	});

	it('normalises valid URLs and strips trailing slashes', () => {
		expect(parseOptionalUrl('X', ' https://cachepass.example.org/ ')).toBe(
			'https://cachepass.example.org'
		);
		expect(parseOptionalUrl('X', 'https://code.example.net/org/repo///')).toBe(
			'https://code.example.net/org/repo'
		);
		expect(parseOptionalUrl('X', 'http://localhost:4173')).toBe('http://localhost:4173');
	});

	it('rejects relative or non-http values so a bad build fails loudly', () => {
		expect(() => parseOptionalUrl('PUBLIC_SITE_URL', 'cachepass.example.org')).toThrow(
			/PUBLIC_SITE_URL must be an absolute/
		);
		expect(() => parseOptionalUrl('X', '/relative/path')).toThrow();
		expect(() => parseOptionalUrl('X', 'javascript:alert(1)')).toThrow(/http or https/);
		expect(() => parseOptionalUrl('X', 'ftp://example.org')).toThrow(/http or https/);
	});

	it('rejects URLs with embedded credentials', () => {
		expect(() => parseOptionalUrl('X', 'https://user:secret@example.org')).toThrow(/credentials/);
	});
});

describe('joinUrl', () => {
	it('joins an origin and a path with exactly one slash', () => {
		expect(joinUrl('https://example.org', '/')).toBe('https://example.org/');
		expect(joinUrl('https://example.org/', '/security')).toBe('https://example.org/security');
		expect(joinUrl('https://example.org/base', 'docs')).toBe('https://example.org/base/docs');
	});
});
