<script lang="ts">
	import { siteConfig } from '#lib/config.js';
	import { buildPageMeta } from '#lib/seo.js';
	import type { SitePage } from '#lib/content/pages.js';

	interface Props {
		page: Pick<SitePage, 'title' | 'description' | 'path'>;
	}

	let { page }: Props = $props();

	const meta = $derived(buildPageMeta(page, siteConfig));
</script>

<svelte:head>
	<title>{meta.title}</title>
	<meta name="description" content={meta.description} />
	{#if meta.canonical}
		<link rel="canonical" href={meta.canonical} />
		<meta property="og:url" content={meta.canonical} />
	{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={meta.siteName} />
	<meta property="og:title" content={meta.title} />
	<meta property="og:description" content={meta.description} />
	<meta property="og:locale" content="en" />
	{#if meta.image}
		<meta property="og:image" content={meta.image} />
		<meta property="og:image:type" content="image/png" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content={meta.imageAlt} />
		<meta name="twitter:image" content={meta.image} />
		<meta name="twitter:image:alt" content={meta.imageAlt} />
	{/if}
	<meta name="twitter:card" content={meta.image ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={meta.title} />
	<meta name="twitter:description" content={meta.description} />
</svelte:head>
