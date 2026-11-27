import { expect, test, type Page } from '@playwright/test';
import { allPages, pages } from '../src/lib/content/pages';

// The e2e build uses whatever PUBLIC_* values are in the environment. Assertions about
// "unset" behaviour only run when the corresponding variable is unset.
const env = {
	site: process.env.PUBLIC_SITE_URL?.trim(),
	repository: process.env.PUBLIC_REPOSITORY_URL?.trim(),
	webapp: process.env.PUBLIC_WEBAPP_URL?.trim()
};

function collectErrors(page: Page) {
	const errors: string[] = [];
	page.on('console', (message) => {
		if (message.type() === 'error' || message.type() === 'warning') {
			errors.push(`${message.type()}: ${message.text()}`);
		}
	});
	page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
	page.on('requestfailed', (request) => errors.push(`requestfailed: ${request.url()}`));
	return errors;
}

for (const sitePage of allPages) {
	test(`${sitePage.path} renders with title, a single h1 and no console errors`, async ({
		page
	}) => {
		const errors = collectErrors(page);
		const response = await page.goto(sitePage.path);
		expect(response?.status()).toBe(200);

		const expectedTitle = sitePage.path === '/' ? sitePage.title : `${sitePage.title} · CachePass`;
		await expect(page).toHaveTitle(expectedTitle);
		await expect(page.locator('h1')).toHaveCount(1);
		await expect(page.locator('h1')).toHaveText(sitePage.heading);
		await expect(page.locator('meta[name="description"]')).toHaveAttribute(
			'content',
			sitePage.description
		);
		await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
			'content',
			expectedTitle
		);

		// Landmarks
		await expect(page.getByRole('banner')).toBeVisible();
		await expect(page.getByRole('main')).toBeVisible();
		await expect(page.getByRole('contentinfo')).toBeVisible();

		await page.waitForLoadState('networkidle');
		expect(errors).toEqual([]);
	});
}

test('only same-origin requests are made (no external fonts, CDNs or trackers)', async ({
	page,
	baseURL
}) => {
	const external: string[] = [];
	page.on('request', (request) => {
		const url = new URL(request.url());
		if (url.origin !== new URL(baseURL!).origin && url.protocol !== 'data:') {
			external.push(request.url());
		}
	});
	for (const sitePage of allPages) {
		await page.goto(sitePage.path, { waitUntil: 'networkidle' });
	}
	expect(external).toEqual([]);
	expect(await page.context().cookies()).toEqual([]);
});

test('never renders fabricated repository or web app links', async ({ page }) => {
	test.skip(!!env.repository || !!env.webapp, 'PUBLIC_REPOSITORY_URL / PUBLIC_WEBAPP_URL are set');

	for (const sitePage of allPages) {
		await page.goto(sitePage.path);
		const hrefs = await page
			.locator('a[href]')
			.evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href') ?? ''));
		const external = hrefs.filter((href) => /^https?:\/\//.test(href));
		// The only external link allowed without configuration is the official AGPL text.
		expect(
			external.filter((href) => href !== 'https://www.gnu.org/licenses/agpl-3.0.html')
		).toEqual([]);
		await expect(page.getByRole('link', { name: /open web app/i })).toHaveCount(0);
	}

	await page.goto('/');
	await expect(page.getByText('Repository link coming soon').first()).toBeVisible();
});

test('omits canonical and image URLs when PUBLIC_SITE_URL is unset', async ({ page }) => {
	test.skip(!!env.site, 'PUBLIC_SITE_URL is set');
	await page.goto('/security');
	await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
	await expect(page.locator('meta[property="og:image"]')).toHaveCount(0);
});

test('mobile navigation opens, navigates and closes', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');

	await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
	await page.getByRole('button', { name: 'Open menu' }).click();

	const mobileNav = page.getByRole('navigation', { name: 'Mobile' });
	await expect(mobileNav).toBeVisible();
	await mobileNav.getByRole('link', { name: 'Security' }).click();

	await expect(page).toHaveURL(/\/security$/);
	await expect(page.locator('h1')).toHaveText(pages.security.heading);
	await expect(mobileNav).toBeHidden();
});

test('theme toggle switches themes and persists across reloads', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	const html = page.locator('html');
	await expect(html).not.toHaveClass(/\bdark\b/);

	const toggle = page.getByRole('button', { name: 'Dark theme' });
	await toggle.click();
	await expect(html).toHaveClass(/\bdark\b/);
	await expect(toggle).toHaveAttribute('aria-pressed', 'true');

	await page.reload();
	await expect(page.locator('html')).toHaveClass(/\bdark\b/);

	await page.getByRole('button', { name: 'Dark theme' }).click();
	await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
});

test('respects the system dark preference by default', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/features');
	await expect(page.locator('html')).toHaveClass(/\bdark\b/);
});

test('skip link moves focus to the main content', async ({ page }) => {
	await page.goto('/');
	await page.keyboard.press('Tab');
	const skip = page.getByRole('link', { name: 'Skip to content' });
	await expect(skip).toBeFocused();
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/#main$/);
});

test('vault preview reveals a sample password on request', async ({ page }) => {
	await page.goto('/');
	const preview = page.getByTestId('vault-preview');
	await expect(preview.getByTestId('field-password')).not.toContainText('tide-lantern-orbit-71');
	await preview.getByRole('button', { name: 'Reveal password' }).click();
	await expect(preview.getByTestId('field-password')).toHaveText('tide-lantern-orbit-71');
});

test('robots.txt is served', async ({ request }) => {
	const response = await request.get('/robots.txt');
	expect(response.status()).toBe(200);
	const body = await response.text();
	expect(body).toContain('User-agent: *');
	expect(body).toContain('Allow: /');
});

test('sitemap.xml lists every page with absolute URLs', async ({ request }) => {
	const response = await request.get('/sitemap.xml');
	expect(response.status()).toBe(200);
	expect(response.headers()['content-type']).toContain('xml');

	const xml = await response.text();
	const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1] ?? '');
	const origin = env.site ?? 'http://localhost:4173';
	expect(locs).toHaveLength(allPages.length);
	for (const sitePage of allPages) {
		const expected = sitePage.path === '/' ? `${origin}/` : `${origin}${sitePage.path}`;
		expect(locs).toContain(expected);
	}
});

test('the OG image and favicon assets exist', async ({ request, page }) => {
	const og = await request.get('/og-image.png');
	expect(og.status()).toBe(200);
	expect(og.headers()['content-type']).toContain('image/png');

	await page.goto('/');
	await expect(page.locator('link[rel="icon"]')).toHaveAttribute('type', 'image/svg+xml');
});
