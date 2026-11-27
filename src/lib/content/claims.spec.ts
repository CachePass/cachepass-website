// Guard rails for the project's content rules (see CLAUDE.md): no invented links and no
// unverifiable security marketing. These scan the actual source of every page and component.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { allPages } from './pages.js';

const root = path.resolve(import.meta.dirname, '../../..');

function walk(dir: string): string[] {
	return readdirSync(dir).flatMap((entry) => {
		const full = path.join(dir, entry);
		if (statSync(full).isDirectory()) return walk(full);
		return /\.(svelte|ts|txt|html)$/.test(entry) && !/\.spec\.ts$/.test(entry) ? [full] : [];
	});
}

const files = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'static'))].filter(
	(file) => !file.includes(`${path.sep}components${path.sep}ui${path.sep}`)
);
const sources = files.map((file) => ({
	file: path.relative(root, file),
	text: readFileSync(file, 'utf8')
}));

describe('content rules', () => {
	it('scans a meaningful set of files', () => {
		expect(sources.length).toBeGreaterThan(30);
	});

	it.each([
		/military[- ]grade/i,
		/bank[- ]grade/i,
		/unhackable/i,
		/unbreakable/i,
		/100\s*%\s*secure/i,
		/bulletproof/i,
		/trusted by/i,
		/independently audited by/i,
		/certified/i
	])('contains no marketing claim matching %s', (pattern) => {
		const offenders = sources.filter(({ text }) => pattern.test(text)).map(({ file }) => file);
		expect(offenders).toEqual([]);
	});

	it('hard-codes no code-hosting URLs (they must come from PUBLIC_REPOSITORY_URL)', () => {
		const pattern =
			/https?:\/\/(www\.)?(github\.com|gitlab\.com|codeberg\.org|bitbucket\.org|sr\.ht)/i;
		const offenders = sources.filter(({ text }) => pattern.test(text)).map(({ file }) => file);
		expect(offenders).toEqual([]);
	});

	it('says the project has not been independently audited', () => {
		const all = sources.map(({ text }) => text).join('\n');
		expect(all).toMatch(/not (yet )?(been )?independently audited/i);
	});

	it('has a route file for every page in the page list', () => {
		for (const page of allPages) {
			const dir = page.path === '/' ? '' : page.path.slice(1);
			const file = path.join(root, 'src', 'routes', dir, '+page.svelte');
			expect(statSync(file).isFile(), file).toBe(true);
		}
	});
});
