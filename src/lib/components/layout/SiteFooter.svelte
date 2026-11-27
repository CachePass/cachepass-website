<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from '#lib/components/shared/Logo.svelte';
	import RepositoryLink from '#lib/components/shared/RepositoryLink.svelte';
	import { footerGroups } from '#lib/content/pages.js';

	interface Props {
		repositoryUrl: string | undefined;
	}

	let { repositoryUrl }: Props = $props();
</script>

<footer class="border-t bg-muted/30">
	<div class="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
		<div class="max-w-xs">
			<Logo />
			<p class="mt-4 text-sm leading-relaxed text-muted-foreground">
				An open-source, self-hosted, zero-knowledge password manager. Encrypted in your browser;
				stored as ciphertext on your server.
			</p>
			<p class="mt-4 inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
				<span aria-hidden="true" class="size-1.5 rounded-full bg-warning"></span>
				pre-1.0 · not independently audited
			</p>
		</div>

		{#each footerGroups as group (group.title)}
			<nav aria-labelledby="footer-{group.title.toLowerCase()}">
				<h2 id="footer-{group.title.toLowerCase()}" class="text-sm font-semibold">
					{group.title}
				</h2>
				<ul class="mt-4 space-y-2.5 text-sm">
					{#each group.links as page (page.path)}
						<li>
							<a
								href={resolve(page.path)}
								class="text-muted-foreground transition-colors hover:text-foreground"
							>
								{page.label}
							</a>
						</li>
					{/each}
					{#if group.title === 'Project'}
						<li>
							<RepositoryLink
								url={repositoryUrl}
								class="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
							/>
						</li>
					{/if}
				</ul>
			</nav>
		{/each}
	</div>
	<div class="border-t">
		<div
			class="container-site flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
		>
			<p>CachePass contributors. Intended license: AGPL-3.0-only.</p>
			<p>This website sets no cookies and runs no analytics or trackers.</p>
		</div>
	</div>
</footer>
