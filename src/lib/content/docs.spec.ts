import { describe, expect, it } from 'vitest';
import { docGroups, docUrl } from './docs';

describe('docUrl', () => {
	it('builds file and directory links from the configured organisation URL', () => {
		expect(docUrl('https://git.example.org/CachePass', 'cachepass-docs', 'docs/SECURITY.md')).toBe(
			'https://git.example.org/CachePass/cachepass-docs/blob/main/docs/SECURITY.md'
		);
		expect(docUrl('https://git.example.org/CachePass', 'cachepass-backend', 'migrations/')).toBe(
			'https://git.example.org/CachePass/cachepass-backend/tree/main/migrations'
		);
	});

	it('never guesses a link when the URL is not configured', () => {
		expect(docUrl(undefined, 'cachepass-docs', 'docs/SECURITY.md')).toBeUndefined();
	});

	it('assigns every group to a repository', () => {
		for (const group of docGroups)
			expect(group.repository).toMatch(/^cachepass-(docs|backend|webapp|website)$/);
	});
});
