<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import CircleDashed from '@lucide/svelte/icons/circle-dashed';
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import { featureGroups, notYet } from '#lib/content/features.js';
	import { pages } from '#lib/content/pages.js';
</script>

<Seo page={pages.features} />

<PageHeader
	eyebrow="Features"
	heading={pages.features.heading}
	lede="CachePass covers the day-to-day work of a password manager. Every feature operates on data decrypted in your browser; the server only ever syncs ciphertext."
>
	<nav aria-label="On this page" class="mt-8 flex flex-wrap gap-2">
		{#each featureGroups as group (group.id)}
			<a
				href="#{group.id}"
				class="rounded-full border bg-background/70 px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
			>
				{group.title}
			</a>
		{/each}
	</nav>
</PageHeader>

<div class="container-site divide-y">
	{#each featureGroups as group (group.id)}
		<section
			id={group.id}
			aria-labelledby="{group.id}-title"
			class="grid gap-8 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16"
		>
			<div>
				<h2 id="{group.id}-title" class="text-2xl font-semibold tracking-tight">{group.title}</h2>
				<p class="mt-3 text-sm leading-relaxed text-muted-foreground">{group.intro}</p>
			</div>
			<ul class="grid gap-4 sm:grid-cols-2">
				{#each group.features as feature (feature.title)}
					<li class="rounded-2xl border bg-card p-5">
						<span
							aria-hidden="true"
							class="flex size-9 items-center justify-center rounded-lg border bg-background text-brand"
						>
							<feature.icon class="size-4" />
						</span>
						<h3 class="mt-4 font-semibold tracking-tight">{feature.title}</h3>
						<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
							{feature.description}
						</p>
						{#if feature.detail}
							<p class="mt-3 font-mono text-[11px] text-muted-foreground">{feature.detail}</p>
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/each}

	<section
		aria-labelledby="not-yet-title"
		class="grid gap-8 py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16"
	>
		<div>
			<h2 id="not-yet-title" class="text-2xl font-semibold tracking-tight">Not yet</h2>
			<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
				CachePass is pre-1.0. These are known gaps, listed so you can decide whether it fits your
				needs today.
			</p>
		</div>
		<ul class="space-y-3">
			{#each notYet as gap (gap)}
				<li class="flex gap-3 rounded-xl border border-dashed p-4 text-sm">
					<CircleDashed aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-muted-foreground" />
					{gap}
				</li>
			{/each}
		</ul>
	</section>
</div>

<section class="border-t bg-muted/30">
	<div
		class="container-site flex flex-col items-start gap-4 py-14 sm:flex-row sm:items-center sm:justify-between"
	>
		<p class="max-w-xl text-lg font-medium tracking-tight">
			Curious how the encryption behind these features works?
		</p>
		<a
			href={resolve('/security')}
			class="inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
		>
			Read the security model
			<ArrowRight aria-hidden="true" class="size-3.5" />
		</a>
	</div>
</section>
