<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		eyebrow: string;
		heading: string;
		lede?: string;
		children?: Snippet;
	}

	let { eyebrow, heading, lede, children }: Props = $props();
</script>

<header class="relative overflow-hidden border-b border-border/70">
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_65%)] opacity-50"
	></div>
	<div class="relative container-site py-16 sm:py-20">
		<p class="font-mono text-xs tracking-[0.14em] text-brand uppercase">{eyebrow}</p>
		<h1
			class="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance motion-safe:animate-fade-up sm:text-5xl"
		>
			{heading}
		</h1>
		{#if lede}
			<p class="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
				{lede}
			</p>
		{/if}
		{@render children?.()}
	</div>
</header>
