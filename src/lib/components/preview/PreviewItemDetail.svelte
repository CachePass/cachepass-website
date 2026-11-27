<script lang="ts">
	import Eye from '@lucide/svelte/icons/eye';
	import EyeOff from '@lucide/svelte/icons/eye-off';
	import Star from '@lucide/svelte/icons/star';
	import Folder from '@lucide/svelte/icons/folder';
	import LockKeyhole from '@lucide/svelte/icons/lock-keyhole';
	import type { PreviewItem } from '#lib/content/preview.js';
	import { categoryIcons, typeLabels } from './icons.js';
	import TotpCountdown from './TotpCountdown.svelte';
	import { cn } from '#lib/utils.js';

	interface Props {
		item: PreviewItem;
	}

	let { item }: Props = $props();

	// The parent re-creates this component per item (`{#key}`), so secrets are masked again
	// whenever another item is selected.
	let revealed = $state<Record<string, boolean>>({});

	const Icon = $derived(categoryIcons[item.type]);
	const mask = (value: string) => '•'.repeat(Math.min(Math.max(value.length, 10), 18));
</script>

<article aria-labelledby="preview-item-title" class="flex h-full flex-col">
	<header class="flex items-start gap-3.5 border-b p-5">
		<span
			aria-hidden="true"
			class="flex size-11 shrink-0 items-center justify-center rounded-lg border border-brand/30 bg-brand-soft text-brand"
		>
			<Icon class="size-5" />
		</span>
		<div class="min-w-0 flex-1">
			<h3 id="preview-item-title" class="flex items-center gap-2 text-base font-semibold">
				<span class="truncate">{item.name}</span>
				{#if item.favorite}
					<Star aria-hidden="true" class="size-3.5 shrink-0 fill-current text-warning" />
					<span class="sr-only">(favorite)</span>
				{/if}
			</h3>
			<p class="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
				<span>{typeLabels[item.type]}</span>
				<span class="inline-flex items-center gap-1">
					<Folder aria-hidden="true" class="size-3" />
					{item.folder}
				</span>
			</p>
		</div>
	</header>

	<dl class="flex-1 divide-y px-5">
		{#each item.fields as field (field.label)}
			{@const shown = !field.secret || revealed[field.label]}
			<div class="flex items-center gap-3 py-3.5">
				<div class="min-w-0 flex-1">
					<dt class="text-[11px] tracking-wide text-muted-foreground uppercase">{field.label}</dt>
					<dd
						class={cn(
							'mt-1 truncate text-sm',
							field.mono && 'font-mono text-[13px]',
							!shown && 'tracking-[0.2em] text-muted-foreground'
						)}
						data-testid="field-{field.label.toLowerCase().replaceAll(' ', '-')}"
					>
						{shown ? field.value : mask(field.value)}
					</dd>
				</div>
				{#if field.secret}
					<button
						type="button"
						aria-pressed={!!revealed[field.label]}
						aria-label={`${revealed[field.label] ? 'Hide' : 'Reveal'} ${field.label.toLowerCase()}`}
						onclick={() => (revealed = { ...revealed, [field.label]: !revealed[field.label] })}
						class="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
					>
						{#if revealed[field.label]}
							<EyeOff aria-hidden="true" class="size-4" />
						{:else}
							<Eye aria-hidden="true" class="size-4" />
						{/if}
					</button>
				{/if}
			</div>
		{/each}
		{#if item.totp}
			<div class="py-3.5">
				<dt class="text-[11px] tracking-wide text-muted-foreground uppercase">
					One-time code (TOTP)
				</dt>
				<dd class="mt-1.5">
					<TotpCountdown seed={item.id} />
				</dd>
			</div>
		{/if}
	</dl>

	<footer
		class="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 font-mono text-[11px] text-muted-foreground"
	>
		<span>Updated {item.updated}</span>
		<span class="inline-flex items-center gap-1.5">
			<LockKeyhole aria-hidden="true" class="size-3 text-brand" />
			XChaCha20-Poly1305
		</span>
	</footer>
</article>
