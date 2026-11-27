<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
	<title>{page.status === 404 ? 'Page not found' : 'Error'} · CachePass</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="container-site flex flex-col items-start py-28 sm:py-36">
	<p class="font-mono text-xs tracking-[0.14em] text-brand uppercase">Error {page.status}</p>
	<h1 class="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
		{page.status === 404 ? 'This page doesn’t exist.' : 'Something went wrong.'}
	</h1>
	<p class="mt-4 max-w-xl text-muted-foreground">
		{page.status === 404
			? 'The address may be mistyped, or the page may have moved.'
			: (page.error?.message ?? 'An unexpected error occurred.')}
	</p>
	<Button href={resolve('/')} class="mt-8">Back to the home page</Button>
</section>
