<script lang="ts">
	import './layout.css';
	import { ModeWatcher } from 'mode-watcher';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import SkipLink from '#lib/components/layout/SkipLink.svelte';
	import SiteHeader from '#lib/components/layout/SiteHeader.svelte';
	import SiteFooter from '#lib/components/layout/SiteFooter.svelte';
	import { siteConfig } from '#lib/config.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<meta name="color-scheme" content="light dark" />
</svelte:head>

<ModeWatcher themeColors={{ light: '#fbfcfc', dark: '#0f1514' }} />
<SkipLink />

<div class="flex min-h-dvh flex-col">
	<SiteHeader
		currentPath={page.url.pathname}
		repositoryUrl={siteConfig.repositoryUrl}
		webappUrl={siteConfig.webappUrl}
	/>
	<main id="main" tabindex="-1" class="flex-1 focus:outline-none">
		{@render children()}
	</main>
	<SiteFooter repositoryUrl={siteConfig.repositoryUrl} />
</div>
