import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import RepositoryLink from './RepositoryLink.svelte';

describe('RepositoryLink', () => {
	it('renders non-link placeholder text when no repository URL is configured', async () => {
		const { container } = await render(RepositoryLink, { url: undefined });
		await expect.element(page.getByText('Repository link coming soon')).toBeVisible();
		expect(container.querySelector('a')).toBeNull();
	});

	it('links to the configured URL as an external link', async () => {
		await render(RepositoryLink, {
			url: 'https://code.example.net/cachepass',
			label: 'Source code'
		});
		const link = page.getByRole('link', { name: 'Source code' });
		await expect.element(link).toHaveAttribute('href', 'https://code.example.net/cachepass');
		await expect.element(link).toHaveAttribute('rel', 'external noopener noreferrer');
	});
});
