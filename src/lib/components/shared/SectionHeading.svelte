<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.js';

	interface Props {
		id: string;
		eyebrow: string;
		title: string;
		lede?: string;
		align?: 'start' | 'center';
		class?: string;
		children?: Snippet;
	}

	let { id, eyebrow, title, lede, align = 'start', class: className, children }: Props = $props();
</script>

<div class={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
	<p class="font-mono text-xs tracking-[0.14em] text-brand uppercase">{eyebrow}</p>
	<h2 {id} class="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
		{title}
	</h2>
	{#if lede}
		<p class="mt-4 text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
			{lede}
		</p>
	{/if}
	{@render children?.()}
</div>
