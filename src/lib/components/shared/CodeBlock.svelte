<script lang="ts" module>
	export interface CodeLine {
		command: string;
		comment?: string;
	}
</script>

<script lang="ts">
	import Copy from '@lucide/svelte/icons/copy';
	import Check from '@lucide/svelte/icons/check';
	import { cn } from '#lib/utils.js';

	interface Props {
		lines: readonly CodeLine[];
		title?: string;
		/** Show a `$` prompt before each command. */
		prompt?: boolean;
		class?: string;
	}

	let { lines, title = 'shell', prompt = true, class: className }: Props = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function copy() {
		const text = lines.map((line) => line.command).join('\n');
		try {
			await navigator.clipboard.writeText(text);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => (copied = false), 2000);
		} catch {
			copied = false;
		}
	}

	$effect(() => () => clearTimeout(timer));
</script>

<figure
	class={cn(
		'overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm shadow-black/5',
		className
	)}
>
	<figcaption
		class="flex items-center justify-between gap-3 border-b bg-muted/50 px-4 py-2 font-mono text-xs text-muted-foreground"
	>
		<span>{title}</span>
		<button
			type="button"
			onclick={copy}
			class="inline-flex items-center gap-1.5 rounded-md px-2 py-1 transition-colors hover:bg-accent hover:text-foreground"
			aria-label={copied ? 'Commands copied' : 'Copy commands'}
		>
			{#if copied}
				<Check aria-hidden="true" class="size-3.5 text-brand" />
				<span aria-hidden="true">Copied</span>
			{:else}
				<Copy aria-hidden="true" class="size-3.5" />
				<span aria-hidden="true">Copy</span>
			{/if}
		</button>
	</figcaption>
	<pre class="overflow-x-auto p-4 text-[13px] leading-6"><code
			>{#each lines as line, index (index)}{#if line.comment}<span
						class="block whitespace-pre text-muted-foreground select-none"># {line.comment}</span
					>{/if}<span class="block whitespace-pre"
					>{#if prompt}<span class="text-muted-foreground select-none" aria-hidden="true"
							>$ </span>{/if}{line.command}</span
				>{/each}</code
		></pre>
	<span class="sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
</figure>
