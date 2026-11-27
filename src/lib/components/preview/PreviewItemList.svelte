<script lang="ts">
	import Search from '@lucide/svelte/icons/search';
	import Star from '@lucide/svelte/icons/star';
	import type { PreviewItem } from '#lib/content/preview.js';
	import { categoryIcons } from './icons.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		items: readonly PreviewItem[];
		selectedId: string | undefined;
		query: string;
		onselect: (id: string) => void;
	}

	let { items, selectedId, query = $bindable(), onselect }: Props = $props();
</script>

<div class="flex h-full flex-col">
	<div class="border-b p-3">
		<label class="relative block">
			<span class="sr-only">Search sample vault</span>
			<Search
				aria-hidden="true"
				class="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
			/>
			<input
				type="search"
				bind:value={query}
				placeholder="Search vault"
				autocomplete="off"
				spellcheck="false"
				class="h-8 w-full rounded-md border bg-background pr-2 pl-8 text-[13px] placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-0"
			/>
		</label>
	</div>
	{#if items.length === 0}
		<p class="p-6 text-center text-[13px] text-muted-foreground">No matching items.</p>
	{:else}
		<ul class="flex-1 overflow-y-auto p-1.5" aria-label="Items">
			{#each items as item (item.id)}
				{@const Icon = categoryIcons[item.type]}
				{@const selected = item.id === selectedId}
				<li>
					<button
						type="button"
						aria-pressed={selected}
						onclick={() => onselect(item.id)}
						class={cn(
							'flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors',
							selected ? 'bg-brand-soft' : 'hover:bg-muted'
						)}
					>
						<span
							aria-hidden="true"
							class={cn(
								'flex size-8 shrink-0 items-center justify-center rounded-md border',
								selected ? 'border-brand/40 bg-background text-brand' : 'bg-muted/60'
							)}
						>
							<Icon class="size-3.5" />
						</span>
						<span class="min-w-0 flex-1">
							<span class="block truncate text-[13px] font-medium">{item.name}</span>
							<span class="block truncate text-xs text-muted-foreground">{item.subtitle}</span>
						</span>
						{#if item.favorite}
							<Star aria-hidden="true" class="size-3 shrink-0 fill-current text-warning" />
							<span class="sr-only">(favorite)</span>
						{/if}
					</button>
				</li>
			{/each}
		</ul>
	{/if}
</div>
