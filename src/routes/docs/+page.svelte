<script lang="ts">
	import FileText from '@lucide/svelte/icons/file-text';
	import FolderTree from '@lucide/svelte/icons/folder-tree';
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import ExternalLink from '#lib/components/shared/ExternalLink.svelte';
	import RepositoryLink from '#lib/components/shared/RepositoryLink.svelte';
	import { siteConfig } from '#lib/config.js';
	import { docGroups, docUrl } from '#lib/content/docs.js';
	import { pages } from '#lib/content/pages.js';
</script>

<Seo page={pages.docs} />

<PageHeader
	eyebrow="Documentation"
	heading={pages.docs.heading}
	lede="CachePass documentation lives with the code it describes. This page is a map: what each document covers and which repository it belongs to."
>
	<p class="mt-6 text-sm text-muted-foreground">
		<RepositoryLink
			url={siteConfig.repositoryUrl}
			label="Open the source code"
			class="inline-flex items-center gap-1 font-medium text-brand underline-offset-4 hover:underline"
		/>
	</p>
</PageHeader>

<div class="container-site space-y-16 py-16">
	{#each docGroups as group (group.id)}
		<section
			aria-labelledby="{group.id}-title"
			class="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16"
		>
			<div>
				<h2 id="{group.id}-title" class="text-xl font-semibold tracking-tight">{group.title}</h2>
				<p class="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-brand">
					<FolderTree aria-hidden="true" class="size-3.5" />
					{group.repository}
				</p>
				<p class="mt-3 text-sm leading-relaxed text-muted-foreground">{group.intro}</p>
			</div>
			<ul class="grid gap-3 sm:grid-cols-2">
				{#each group.entries as entry (entry.path)}
					{@const url = docUrl(siteConfig.repositoryUrl, group.repository, entry.path)}
					<li class="rounded-2xl border bg-card p-5">
						<p class="flex items-center gap-2 font-mono text-xs text-muted-foreground">
							<FileText aria-hidden="true" class="size-3.5" />
							{#if url}
								<ExternalLink
									href={url}
									showIcon
									class="inline-flex items-center gap-1 text-brand underline-offset-4 hover:underline"
									aria-label={`${entry.title}: open ${entry.path} in ${group.repository}`}
								>
									{entry.path}
								</ExternalLink>
							{:else}
								{entry.path}
							{/if}
						</p>
						<h3 class="mt-2 font-semibold tracking-tight">{entry.title}</h3>
						<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>
					</li>
				{/each}
			</ul>
		</section>
	{/each}

	<aside
		aria-label="About these links"
		class="rounded-2xl border border-dashed p-6 text-sm leading-relaxed text-muted-foreground"
	>
		{#if siteConfig.repositoryUrl}
			Paths are relative to the root of each repository and open the file on the source host.
		{:else}
			Paths are relative to the root of each repository. File links appear when the site is built
			with <code>PUBLIC_REPOSITORY_URL</code>; until then, this site deliberately does not guess
			their addresses.
		{/if}
	</aside>
</div>
