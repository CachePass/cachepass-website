<script lang="ts">
	import SectionHeading from '#lib/components/shared/SectionHeading.svelte';
	import { technology } from '#lib/content/technology.js';
</script>

<section aria-labelledby="technology-title" class="border-y bg-muted/30 py-24 sm:py-32">
	<div class="container-site">
		<SectionHeading
			id="technology-title"
			eyebrow="Technology"
			title="A small stack of well-understood parts."
			lede="Established cryptographic libraries, memory-safe Rust where it matters and a static front end. No custom primitives, no invented protocols."
		/>
		<dl
			class="mt-14 grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-2 lg:grid-cols-3"
		>
			{#each technology as entry (entry.layer)}
				<div class="bg-card p-6">
					<dt>
						<span class="font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
							{entry.layer}
						</span>
						<span class="mt-2 block font-semibold tracking-tight">{entry.stack}</span>
					</dt>
					<dd class="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.role}</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>
