<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import { Button } from '#lib/components/ui/button/index.js';
	import { buttonVariants } from '#lib/components/ui/button/variants.js';
	import ExternalLink from '#lib/components/shared/ExternalLink.svelte';
	import RepositoryLink from '#lib/components/shared/RepositoryLink.svelte';
	import { pages } from '#lib/content/pages.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		repositoryUrl: string | undefined;
		webappUrl: string | undefined;
	}

	let { repositoryUrl, webappUrl }: Props = $props();

	const pipeline = ['master password', 'Argon2id', 'HKDF-SHA-256', 'XChaCha20-Poly1305'];
</script>

<section aria-labelledby="hero-title" class="relative overflow-hidden">
	<div aria-hidden="true" class="pointer-events-none absolute inset-0">
		<div
			class="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_75%)] opacity-60"
		></div>
		<div
			class="absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl dark:bg-brand/[0.07]"
		></div>
	</div>

	<div class="relative container-site pt-20 pb-14 text-center sm:pt-28 sm:pb-20">
		<a
			href={resolve('/security')}
			class="group inline-flex items-center gap-2 rounded-full border bg-background/70 py-1 pr-3 pl-1 text-xs text-muted-foreground backdrop-blur transition-colors hover:text-foreground motion-safe:animate-fade-up"
		>
			<span class="rounded-full bg-warning-soft px-2 py-0.5 font-mono text-[10px] text-warning">
				v0.1
			</span>
			Pre-1.0 and not yet independently audited
			<ArrowRight
				aria-hidden="true"
				class="size-3 transition-transform group-hover:translate-x-0.5"
			/>
		</a>

		<h1
			id="hero-title"
			class="mx-auto mt-7 max-w-4xl text-4xl font-semibold tracking-[-0.035em] text-balance motion-safe:animate-fade-up motion-safe:[animation-delay:60ms] sm:text-6xl"
		>
			{pages.home.heading}
		</h1>
		<p
			class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground motion-safe:animate-fade-up motion-safe:[animation-delay:120ms]"
		>
			CachePass is an open-source, self-hosted, zero-knowledge password manager. Your master
			password and vault key never reach the server; it stores ciphertext it cannot read.
		</p>

		<div
			class="mt-9 flex flex-col items-center justify-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:180ms] sm:flex-row"
		>
			<Button href={resolve('/self-hosting')} size="lg" class="h-10 px-4">
				Self-host CachePass
				<ArrowRight aria-hidden="true" />
			</Button>
			<Button href={resolve('/security')} variant="outline" size="lg" class="h-10 px-4">
				Read the security model
			</Button>
			{#if webappUrl}
				<ExternalLink
					href={webappUrl}
					showIcon
					class={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'h-10 px-4')}
				>
					Open web app
				</ExternalLink>
			{/if}
		</div>
		<p class="mt-5 text-sm">
			<RepositoryLink
				url={repositoryUrl}
				label="Browse the source code"
				class="inline-flex items-center gap-1 text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
			/>
		</p>

		<ol
			aria-label="How your vault key is derived"
			class="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-2 gap-y-2 font-mono text-[11px] text-muted-foreground sm:text-xs"
		>
			{#each pipeline as step, index (step)}
				<li class="flex items-center gap-2">
					<span class="rounded-md border bg-background/70 px-2 py-1">{step}</span>
					{#if index < pipeline.length - 1}
						<span aria-hidden="true" class="text-brand">→</span>
					{/if}
				</li>
			{/each}
		</ol>
	</div>
</section>
