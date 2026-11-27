<script lang="ts">
	import { REPOSITORY_PLACEHOLDER } from '#lib/site-config.js';
	import { cn } from '#lib/utils.js';
	import ExternalLink from './ExternalLink.svelte';

	interface Props {
		/** Configured repository URL; when absent a non-link placeholder is rendered. */
		url: string | undefined;
		label?: string;
		class?: string;
		placeholderClass?: string;
		showIcon?: boolean;
	}

	let {
		url,
		label = 'Source code',
		class: className,
		placeholderClass,
		showIcon = true
	}: Props = $props();
</script>

{#if url}
	<ExternalLink href={url} class={className} {showIcon}>{label}</ExternalLink>
{:else}
	<span data-placeholder="repository" class={cn('text-muted-foreground', placeholderClass)}>
		{REPOSITORY_PLACEHOLDER}
	</span>
{/if}
