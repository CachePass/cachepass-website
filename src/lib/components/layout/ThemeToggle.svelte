<script lang="ts">
	import Sun from '@lucide/svelte/icons/sun';
	import Moon from '@lucide/svelte/icons/moon';
	import { mode, toggleMode } from 'mode-watcher';
	import { buttonVariants } from '#lib/components/ui/button/variants.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const isDark = $derived(mode.current === 'dark');
</script>

<!-- Icons switch via the `dark` class so server and client render the same markup. -->
<button
	type="button"
	onclick={toggleMode}
	aria-label="Dark theme"
	aria-pressed={isDark}
	title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
	data-testid="theme-toggle"
	class={cn(buttonVariants({ variant: 'ghost', size: 'icon' }), 'text-muted-foreground', className)}
>
	<Sun
		aria-hidden="true"
		class="size-4 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90"
	/>
	<Moon
		aria-hidden="true"
		class="absolute size-4 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0"
	/>
</button>
