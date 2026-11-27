<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import SectionHeading from '#lib/components/shared/SectionHeading.svelte';
	import { highlightFeatures } from '#lib/content/features.js';
</script>

<section aria-labelledby="features-title" class="py-24 sm:py-32">
	<div class="container-site">
		<div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
			<SectionHeading
				id="features-title"
				eyebrow="Features"
				title="The everyday tools, built on the same encrypted core."
				lede="Everything below works on decrypted data in your browser, never on the server."
			/>
			<a
				href={resolve('/features')}
				class="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
			>
				All features
				<ArrowRight aria-hidden="true" class="size-3.5" />
			</a>
		</div>

		<ul
			class="mt-14 grid overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3"
			style="gap: 1px"
		>
			{#each highlightFeatures as feature (feature.title)}
				<li class="bg-card p-6 transition-colors hover:bg-muted/40">
					<span
						aria-hidden="true"
						class="flex size-9 items-center justify-center rounded-lg border bg-background text-brand"
					>
						<feature.icon class="size-4" />
					</span>
					<h3 class="mt-4 font-semibold tracking-tight">{feature.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>
