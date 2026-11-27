<script lang="ts">
	import { resolve } from '$app/paths';
	import Code from '@lucide/svelte/icons/code';
	import { Button } from '#lib/components/ui/button/index.js';
	import { buttonVariants } from '#lib/components/ui/button/variants.js';
	import ExternalLink from '#lib/components/shared/ExternalLink.svelte';
	import Logo from '#lib/components/shared/Logo.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import MobileNav from './MobileNav.svelte';
	import { primaryNav } from '#lib/content/pages.js';
	import { isActivePath } from './nav.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		currentPath: string;
		repositoryUrl: string | undefined;
		webappUrl: string | undefined;
	}

	let { currentPath, repositoryUrl, webappUrl }: Props = $props();
</script>

<header
	class="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/70"
>
	<div class="container-site flex h-16 items-center gap-6">
		<a href={resolve('/')} class="-m-1 rounded-lg p-1" aria-label="CachePass home">
			<Logo />
		</a>

		<nav aria-label="Main" class="hidden md:block">
			<ul class="flex items-center gap-0.5">
				{#each primaryNav as page (page.path)}
					{@const active = isActivePath(currentPath, page.path)}
					<li>
						<a
							href={resolve(page.path)}
							aria-current={active ? 'page' : undefined}
							class={cn(
								'rounded-md px-3 py-2 text-sm transition-colors hover:text-foreground',
								active ? 'font-medium text-foreground' : 'text-muted-foreground'
							)}
						>
							{page.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>

		<div class="ml-auto flex items-center gap-1.5">
			{#if repositoryUrl}
				<ExternalLink
					href={repositoryUrl}
					aria-label="Source code repository"
					title="Source code"
					class={cn(
						buttonVariants({ variant: 'ghost', size: 'icon' }),
						'hidden text-muted-foreground sm:inline-flex'
					)}
				>
					<Code aria-hidden="true" class="size-4" />
				</ExternalLink>
			{/if}
			<ThemeToggle class="hidden md:inline-flex" />
			{#if webappUrl}
				<ExternalLink
					href={webappUrl}
					class={cn(buttonVariants({ size: 'default' }), 'hidden px-3 sm:inline-flex')}
				>
					Open web app
				</ExternalLink>
			{:else}
				<Button href={resolve('/self-hosting')} class="hidden px-3 sm:inline-flex">
					Self-host
				</Button>
			{/if}
			<MobileNav {currentPath} {repositoryUrl} {webappUrl} class="md:hidden" />
		</div>
	</div>
</header>
