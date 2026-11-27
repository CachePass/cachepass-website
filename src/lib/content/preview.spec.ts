import { describe, expect, it } from 'vitest';
import {
	filterPreviewItems,
	previewCategories,
	previewItems,
	sampleCode,
	totpSecondsRemaining
} from './preview.js';

describe('preview sample data', () => {
	it('covers every category shown in the sidebar', () => {
		for (const category of previewCategories) {
			expect(filterPreviewItems(previewItems, category.id).length).toBeGreaterThan(0);
		}
	});

	it('uses only reserved example domains and documentation IP ranges', () => {
		const values = previewItems.flatMap((item) => [
			item.subtitle,
			...item.fields.map((field) => field.value)
		]);
		const hosts = values.flatMap((value) =>
			[...value.matchAll(/(?:https?:\/\/)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)/gi)].map((m) => m[1] ?? '')
		);
		for (const host of hosts) {
			expect(host).toMatch(/(^|\.)example\.(com|org|net)$|^192\.0\.2\.\d+$/);
		}
	});

	it('filters favorites and item types', () => {
		expect(filterPreviewItems(previewItems, 'favorites').every((item) => item.favorite)).toBe(true);
		expect(filterPreviewItems(previewItems, 'card').map((item) => item.name)).toEqual([
			'Travel card'
		]);
		expect(filterPreviewItems(previewItems, 'all')).toHaveLength(previewItems.length);
	});
});

describe('TOTP preview helpers', () => {
	it('counts down within a 30-second step', () => {
		expect(totpSecondsRemaining(0)).toBe(30);
		expect(totpSecondsRemaining(1_000)).toBe(29);
		expect(totpSecondsRemaining(29_999)).toBe(1);
		expect(totpSecondsRemaining(30_000)).toBe(30);
	});

	it('produces a stable, formatted six-digit sample code per step', () => {
		const code = sampleCode('personal-email', 42);
		expect(code).toMatch(/^\d{3} \d{3}$/);
		expect(sampleCode('personal-email', 42)).toBe(code);
		expect(sampleCode('personal-email', 43)).not.toBe(code);
	});
});
