import { PUBLIC_REPOSITORY_URL, PUBLIC_SITE_URL, PUBLIC_WEBAPP_URL } from '$app/env/public';
import { createSiteConfig } from '#lib/site-config.js';

/**
 * The site configuration for this build. Values come from build-time environment variables
 * declared in `src/env.ts`; see `.env.example`. Import this only from routes and layout-level
 * components, and pass values down as props so components stay easy to test.
 */
export const siteConfig = createSiteConfig({
	siteUrl: PUBLIC_SITE_URL,
	repositoryUrl: PUBLIC_REPOSITORY_URL,
	webappUrl: PUBLIC_WEBAPP_URL
});
