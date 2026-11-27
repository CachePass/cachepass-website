import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import VaultPreview from './VaultPreview.svelte';
import TotpCountdown from './TotpCountdown.svelte';

describe('VaultPreview', () => {
	it('shows the vault sidebar categories', async () => {
		await render(VaultPreview);
		const categories = page.getByRole('group', { name: 'Vault categories' });
		for (const label of [
			'All items',
			'Favorites',
			'Logins',
			'Notes',
			'Cards',
			'Identities',
			'SSH keys'
		]) {
			await expect
				.element(categories.getByRole('button', { name: new RegExp(`^${label} \\d+$`) }))
				.toBeVisible();
		}
	});

	it('masks the password until it is revealed', async () => {
		const { container } = await render(VaultPreview);
		await expect.element(page.getByRole('heading', { name: /^Personal email/ })).toBeVisible();

		const password = page.getByTestId('field-password');
		await expect.poll(() => password.element().textContent.trim()).toMatch(/^•{10,}$/);
		expect(container.textContent).not.toContain('tide-lantern-orbit-71');

		await page.getByRole('button', { name: 'Reveal password' }).click();
		await expect.element(password).toHaveTextContent('tide-lantern-orbit-71');

		await page.getByRole('button', { name: 'Hide password' }).click();
		await expect.poll(() => password.element().textContent.trim()).toMatch(/^•{10,}$/);
	});

	it('filters by category and by local search', async () => {
		await render(VaultPreview);
		const items = page.getByRole('list', { name: 'Items' });

		await page.getByRole('button', { name: /^Cards/ }).click();
		await expect.element(items.getByRole('button', { name: /Travel card/ })).toBeVisible();
		expect(items.getByRole('button').all()).toHaveLength(1);
		await expect.element(page.getByRole('heading', { name: /^Travel card/ })).toBeVisible();

		await page.getByRole('button', { name: /^All items/ }).click();
		await page.getByRole('searchbox', { name: 'Search sample vault' }).fill('staging');
		await expect.element(items.getByRole('button', { name: /Staging server/ })).toBeVisible();
		expect(items.getByRole('button').all()).toHaveLength(1);
	});
});

describe('TotpCountdown', () => {
	it('shows a formatted sample code and the seconds left in the step', async () => {
		await render(TotpCountdown, { seed: 'personal-email', now: () => 1_000_000_007_000 });
		await expect
			.poll(() => page.getByTestId('totp-code').element().textContent.trim())
			.toMatch(/^\d{3} \d{3}$/);
		// 1_000_000_007 s % 30 = 17 → 13 s remaining
		await expect.element(page.getByTestId('totp-remaining')).toHaveTextContent('13');
	});
});
