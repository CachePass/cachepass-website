import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { mode, setMode } from 'mode-watcher';
import { flushSync } from 'svelte';
import ThemeToggle from './ThemeToggle.svelte';

describe('ThemeToggle', () => {
	it('has an accessible name and toggles between light and dark', async () => {
		setMode('light');
		flushSync();
		await render(ThemeToggle);

		const button = page.getByRole('button', { name: 'Dark theme' });
		await expect.element(button).toHaveAttribute('aria-pressed', 'false');
		await expect.element(button).toHaveAttribute('title', 'Switch to dark theme');

		await button.click();
		await expect.element(button).toHaveAttribute('aria-pressed', 'true');
		expect(mode.current).toBe('dark');
		expect(localStorage.getItem('mode-watcher-mode')).toBe('dark');

		await button.click();
		await expect.element(button).toHaveAttribute('aria-pressed', 'false');
		expect(mode.current).toBe('light');
	});
});
