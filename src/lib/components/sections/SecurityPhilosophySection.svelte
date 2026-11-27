<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import SectionHeading from '#lib/components/shared/SectionHeading.svelte';
	import { principles } from '#lib/content/security.js';
</script>

<section aria-labelledby="philosophy-title" class="border-y bg-muted/30 py-24 sm:py-32">
	<div class="container-site grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
		<div class="lg:sticky lg:top-28 lg:self-start">
			<SectionHeading
				id="philosophy-title"
				eyebrow="Security philosophy"
				title="Assume the server is curious. Then design so it can’t learn anything."
				lede="CachePass treats its own backend as untrusted storage. The guarantees come from cryptography in your browser, not from promises about who runs the server."
			/>
			<a
				href={resolve('/security')}
				class="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
			>
				The full security model
				<ArrowRight aria-hidden="true" class="size-3.5" />
			</a>
		</div>
		<ol class="grid gap-4 sm:grid-cols-2">
			{#each principles as principle, index (principle.title)}
				<li class="rounded-2xl border bg-card p-6">
					<span class="font-mono text-xs text-brand">{String(index + 1).padStart(2, '0')}</span>
					<h3 class="mt-3 text-lg font-semibold tracking-tight">{principle.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>
