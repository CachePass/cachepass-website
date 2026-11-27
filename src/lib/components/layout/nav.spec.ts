import { describe, expect, it } from 'vitest';
import { isActivePath } from './nav.js';

describe('isActivePath', () => {
	it('matches the home page only exactly', () => {
		expect(isActivePath('/', '/')).toBe(true);
		expect(isActivePath('/security', '/')).toBe(false);
	});

	it('matches a section and its sub-paths, ignoring trailing slashes', () => {
		expect(isActivePath('/security', '/security')).toBe(true);
		expect(isActivePath('/security/', '/security')).toBe(true);
		expect(isActivePath('/security/details', '/security')).toBe(true);
	});

	it('does not match look-alike prefixes', () => {
		expect(isActivePath('/self-hosting', '/self')).toBe(false);
		expect(isActivePath('/docs-old', '/docs')).toBe(false);
	});
});
