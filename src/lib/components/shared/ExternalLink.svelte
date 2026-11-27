<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';

	interface Props extends Omit<HTMLAnchorAttributes, 'href' | 'rel' | 'target'> {
		/** Absolute URL from configuration. Never pass a guessed or hard-coded URL. */
		href: string;
		/** Show a small "leaves this site" arrow after the label. */
		showIcon?: boolean;
		children: Snippet;
	}

	let { href, showIcon = false, children, ...rest }: Props = $props();
</script>

<a {href} rel="external noopener noreferrer" {...rest}>
	{@render children()}
	{#if showIcon}
		<ArrowUpRight aria-hidden="true" class="size-3.5 shrink-0 opacity-70" />
	{/if}
</a>
