<script lang="ts">
	import LockKeyhole from '@lucide/svelte/icons/lock-keyhole';
	import Lock from '@lucide/svelte/icons/lock';
	import {
		filterPreviewItems,
		previewCategories,
		previewItems,
		type PreviewCategory
	} from '#lib/content/preview.js';
	import PreviewSidebar from './PreviewSidebar.svelte';
	import PreviewItemList from './PreviewItemList.svelte';
	import PreviewItemDetail from './PreviewItemDetail.svelte';
	import { cn } from '#lib/utils.js';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	let category = $state<PreviewCategory>('all');
	let query = $state('');
	let selectedId = $state<string | undefined>(previewItems[0]?.id);

	const counts = Object.fromEntries(
		previewCategories.map((entry) => [entry.id, filterPreviewItems(previewItems, entry.id).length])
	) as Record<PreviewCategory, number>;

	const visibleItems = $derived.by(() => {
		const needle = query.trim().toLowerCase();
		return filterPreviewItems(previewItems, category).filter(
			(item) =>
				!needle ||
				item.name.toLowerCase().includes(needle) ||
				item.subtitle.toLowerCase().includes(needle)
		);
	});

	const selected = $derived(visibleItems.find((item) => item.id === selectedId) ?? visibleItems[0]);

	function selectItem(id: string) {
		selectedId = id;
	}

	function selectCategory(next: PreviewCategory) {
		category = next;
		selectedId = filterPreviewItems(previewItems, next)[0]?.id;
	}
</script>

<section
	aria-label="CachePass vault preview with sample data"
	data-testid="vault-preview"
	class={cn(
		'overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl ring-1 shadow-black/[0.07] ring-black/[0.02] dark:shadow-black/40',
		className
	)}
>
	<!-- App bar -->
	<div class="flex items-center gap-3 border-b bg-muted/40 px-4 py-2.5">
		<span class="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
			<LockKeyhole aria-hidden="true" class="size-3.5 text-brand" />
			vault.example.com
		</span>
		<span
			class="ml-auto hidden items-center gap-1.5 rounded-full border bg-background px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex"
		>
			<span aria-hidden="true" class="size-1.5 rounded-full bg-brand motion-safe:animate-soft-pulse"
			></span>
			unlocked · auto-lock 15:00
		</span>
		<span
			aria-hidden="true"
			class="ml-auto inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-[11px] text-muted-foreground sm:ml-0"
		>
			<Lock class="size-3" />
			Lock
		</span>
	</div>

	<div
		class="grid grid-cols-[minmax(0,1fr)] md:grid-cols-[13rem_minmax(0,1fr)] lg:h-[31rem] lg:grid-cols-[13rem_17rem_minmax(0,1fr)]"
	>
		<div class="min-w-0 border-b bg-sidebar md:row-span-2 md:border-r md:border-b-0 lg:row-span-1">
			<PreviewSidebar active={category} {counts} onselect={selectCategory} />
		</div>
		<div
			class="max-h-80 min-w-0 border-b md:max-h-none lg:overflow-hidden lg:border-r lg:border-b-0"
		>
			<PreviewItemList
				items={visibleItems}
				selectedId={selected?.id}
				bind:query
				onselect={selectItem}
			/>
		</div>
		<div class="min-h-[22rem] min-w-0 md:col-start-2 lg:col-start-3 lg:overflow-y-auto">
			{#if selected}
				{#key selected.id}
					<PreviewItemDetail item={selected} />
				{/key}
			{:else}
				<p class="p-8 text-center text-sm text-muted-foreground">Select an item.</p>
			{/if}
		</div>
	</div>
</section>
