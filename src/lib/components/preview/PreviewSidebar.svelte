<script lang="ts">
	import Folder from '@lucide/svelte/icons/folder';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import { previewCategories, previewFolders, type PreviewCategory } from '#lib/content/preview.js';
	import { categoryIcons } from './icons.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		active: PreviewCategory;
		counts: Record<PreviewCategory, number>;
		onselect: (category: PreviewCategory) => void;
	}

	let { active, counts, onselect }: Props = $props();
</script>

<div class="flex h-full flex-col gap-5 p-3">
	<div role="group" aria-label="Vault categories">
		<p class="px-2 pb-1.5 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
			Vault
		</p>
		<ul class="flex gap-1 overflow-x-auto md:flex-col md:overflow-visible">
			{#each previewCategories as category (category.id)}
				{@const Icon = categoryIcons[category.id]}
				{@const selected = active === category.id}
				<li class="shrink-0">
					<button
						type="button"
						aria-pressed={selected}
						onclick={() => onselect(category.id)}
						class={cn(
							'flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left text-[13px] transition-colors',
							selected
								? 'bg-background text-foreground shadow-sm ring-1 ring-border'
								: 'text-muted-foreground hover:bg-background/60 hover:text-foreground'
						)}
					>
						<Icon aria-hidden="true" class={cn('size-3.5', selected && 'text-brand')} />
						<span class="whitespace-nowrap">{category.label}</span>
						<span class="ml-auto pl-2 font-mono text-[10px] text-muted-foreground tabular-nums">
							{counts[category.id]}
						</span>
					</button>
				</li>
			{/each}
		</ul>
	</div>

	<div class="hidden md:block" aria-hidden="true">
		<p class="px-2 pb-1.5 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
			Folders
		</p>
		<ul class="space-y-0.5">
			{#each previewFolders as folder (folder)}
				<li class="flex items-center gap-2.5 px-2 py-1.5 text-[13px] text-muted-foreground">
					<Folder class="size-3.5" />
					{folder}
				</li>
			{/each}
		</ul>
	</div>

	<div class="mt-auto hidden md:block" aria-hidden="true">
		<p class="flex items-center gap-2.5 px-2 py-1.5 text-[13px] text-muted-foreground">
			<Trash2 class="size-3.5" />
			Trash
		</p>
	</div>
</div>
