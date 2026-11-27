<script lang="ts">
	import { resolve } from '$app/paths';
	import TriangleAlert from '@lucide/svelte/icons/triangle-alert';
	import { cn } from '#lib/utils.js';

	interface Props {
		class?: string;
		/** Hide the link to the security page (e.g. when already on it). */
		linkToSecurity?: boolean;
	}

	let { class: className, linkToSecurity = true }: Props = $props();
</script>

<aside
	aria-label="Project status"
	class={cn(
		'flex gap-3 rounded-xl border border-warning/30 bg-warning-soft px-4 py-3.5 text-sm',
		className
	)}
>
	<TriangleAlert aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-warning" />
	<p class="leading-relaxed">
		<strong class="font-semibold">Pre-1.0, not independently audited.</strong>
		<span class="text-muted-foreground">
			The design is documented openly so it can be reviewed, but no external security review has
			happened yet. Don’t store secrets whose compromise you cannot tolerate.
		</span>
		{#if linkToSecurity}
			<a
				href={resolve('/security')}
				class="font-medium whitespace-nowrap text-foreground underline decoration-warning/50 underline-offset-4 hover:decoration-warning"
			>
				Read the security model
			</a>
		{/if}
	</p>
</aside>
