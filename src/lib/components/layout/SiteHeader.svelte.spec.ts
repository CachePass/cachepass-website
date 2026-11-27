import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import SiteHeader from './SiteHeader.svelte';
import { primaryNav } from '#lib/content/pages.js';

describe('SiteHeader', () => {
	afterEach(async () => {
		await page.viewport(1280, 800);
	});

	it('links every primary page and marks the current one', async () => {
		await page.viewport(1280, 800);
		await render(SiteHeader, {
			currentPath: '/security',
			repositoryUrl: undefined,
			webappUrl: undefined
		});

		const nav = page.getByRole('navigation', { name: 'Main' });
		for (const item of primaryNav) {
			await expect
				.element(nav.getByRole('link', { name: item.label }))
				.toHaveAttribute('href', item.path);
		}
		await expect
			.element(nav.getByRole('link', { name: 'Security' }))
			.toHaveAttribute('aria-current', 'page');
		await expect
			.element(nav.getByRole('link', { name: 'Features' }))
			.not.toHaveAttribute('aria-current');
	});

	it('renders no repository or web app links when they are not configured', async () => {
		await page.viewport(1280, 800);
		const { container } = await render(SiteHeader, {
			currentPath: '/',
			repositoryUrl: undefined,
			webappUrl: undefined
		});

		expect(page.getByRole('link', { name: 'Source code repository' }).query()).toBeNull();
		expect(page.getByRole('link', { name: 'Open web app' }).query()).toBeNull();
		await expect.element(page.getByRole('link', { name: 'Self-host' })).toBeVisible();
		const external = [...container.querySelectorAll('a')].filter((a) =>
			/^https?:/.test(a.getAttribute('href') ?? '')
		);
		expect(external).toHaveLength(0);
	});

	it('uses the configured URLs verbatim when provided', async () => {
		await page.viewport(1280, 800);
		await render(SiteHeader, {
			currentPath: '/',
			repositoryUrl: 'https://code.example.net/cachepass',
			webappUrl: 'https://vault.example.com'
		});

		await expect
			.element(page.getByRole('link', { name: 'Source code repository' }))
			.toHaveAttribute('href', 'https://code.example.net/cachepass');
		const webapp = page.getByRole('link', { name: 'Open web app' });
		await expect.element(webapp).toHaveAttribute('href', 'https://vault.example.com');
		await expect.element(webapp).toHaveAttribute('rel', 'external noopener noreferrer');
	});

	it('opens the mobile navigation sheet from the menu button', async () => {
		await page.viewport(390, 800);
		await render(SiteHeader, { currentPath: '/', repositoryUrl: undefined, webappUrl: undefined });

		const trigger = page.getByRole('button', { name: 'Open menu' });
		await expect.element(trigger).toBeVisible();
		await trigger.click();

		const mobileNav = page.getByRole('navigation', { name: 'Mobile' });
		await expect.element(mobileNav).toBeVisible();
		await expect.element(mobileNav.getByRole('link', { name: 'Self-hosting' })).toBeVisible();
		await expect.element(page.getByText('Repository link coming soon')).toBeVisible();

		await page.getByRole('button', { name: 'Close' }).click();
		await expect.element(mobileNav).not.toBeInTheDocument();
	});
});
