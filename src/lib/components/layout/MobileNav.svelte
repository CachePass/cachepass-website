<script lang="ts">
	import { resolve } from '$app/paths';
	import Menu from '@lucide/svelte/icons/menu';
	import * as Sheet from '#lib/components/ui/sheet/index.js';
	import { buttonVariants } from '#lib/components/ui/button/variants.js';
	import ExternalLink from '#lib/components/shared/ExternalLink.svelte';
	import RepositoryLink from '#lib/components/shared/RepositoryLink.svelte';
	import Logo from '#lib/components/shared/Logo.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import { allPages, pages, primaryNav } from '#lib/content/pages.js';
	import { isActivePath } from './nav.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		currentPath: string;
		repositoryUrl: string | undefined;
		webappUrl: string | undefined;
		class?: string;
	}

	let { currentPath, repositoryUrl, webappUrl, class: className }: Props = $props();

	let open = $state(false);

	const secondary = allPages.filter((page) => page === pages.privacy || page === pages.license);
	const close = () => (open = false);
</script>

<Sheet.Root bind:open>
	<Sheet.Trigger
		aria-label="Open menu"
		data-testid="mobile-menu-trigger"
		class={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), className)}
	>
		<Menu aria-hidden="true" class="size-5" />
	</Sheet.Trigger>
	<Sheet.Content side="right" class="w-[86vw] max-w-sm gap-0 p-0">
		<Sheet.Header class="border-b px-5 py-4">
			<Sheet.Title>
				<Logo />
			</Sheet.Title>
			<Sheet.Description class="sr-only">Site navigation</Sheet.Description>
		</Sheet.Header>
		<nav aria-label="Mobile" class="flex-1 overflow-y-auto px-3 py-4">
			<ul class="space-y-1">
				{#each [pages.home, ...primaryNav] as page (page.path)}
					{@const active = isActivePath(currentPath, page.path)}
					<li>
						<a
							href={resolve(page.path)}
							onclick={close}
							aria-current={active ? 'page' : undefined}
							class={cn(
								'flex items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors hover:bg-accent',
								active ? 'bg-accent text-foreground' : 'text-muted-foreground'
							)}
						>
							{page.label}
						</a>
					</li>
				{/each}
			</ul>
			<ul class="mt-4 space-y-1 border-t pt-4">
				{#each secondary as page (page.path)}
					<li>
						<a
							href={resolve(page.path)}
							onclick={close}
							class="flex rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
						>
							{page.label}
						</a>
					</li>
				{/each}
				<li class="px-3 py-2 text-sm">
					<RepositoryLink
						url={repositoryUrl}
						class="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
					/>
				</li>
			</ul>
		</nav>
		<div class="flex items-center justify-between gap-3 border-t px-5 py-4">
			<span class="text-sm text-muted-foreground">Theme</span>
			<ThemeToggle />
		</div>
		{#if webappUrl}
			<div class="border-t px-5 py-4">
				<ExternalLink
					href={webappUrl}
					showIcon
					class={cn(buttonVariants({ size: 'lg' }), 'w-full')}
				>
					Open web app
				</ExternalLink>
			</div>
		{/if}
	</Sheet.Content>
</Sheet.Root>
