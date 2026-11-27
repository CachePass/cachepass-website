<script lang="ts">
	import { cn } from '#lib/utils.js';
	import LogoMark from './LogoMark.svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();
</script>

<span class={cn('inline-flex items-center gap-2.5', className)}>
	<LogoMark class="rounded-[8px] ring-1 ring-foreground/10" />
	<span class="text-[1.05rem] font-semibold tracking-tight">CachePass</span>
</span>
