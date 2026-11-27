<script lang="ts">
	import Laptop from '@lucide/svelte/icons/laptop';
	import Server from '@lucide/svelte/icons/server';
	import Ban from '@lucide/svelte/icons/ban';
	import Database from '@lucide/svelte/icons/database';
	import Globe from '@lucide/svelte/icons/globe';
	import Cpu from '@lucide/svelte/icons/cpu';
	import { keyHierarchy, neverSent } from '#lib/content/security.js';
	import { cn } from '#lib/utils.js';

	interface Props {
		/** Prefix for element ids, so the diagram can appear more than once per page. */
		id?: string;
		class?: string;
	}

	let { id = 'zk', class: className }: Props = $props();

	type Direction = 'to-server' | 'both';

	const transfers: readonly { label: string; note: string; direction: Direction }[] = [
		{
			label: 'Account password',
			note: 'sign-in only · stored as an Argon2id hash',
			direction: 'to-server'
		},
		{
			label: 'Wrapped vault key + KDF salt',
			note: 'encrypted under your KEK',
			direction: 'both'
		},
		{
			label: 'Item & folder ciphertext',
			note: 'XChaCha20-Poly1305 envelopes',
			direction: 'both'
		}
	];

	const serverTiers = [
		{ icon: Globe, name: 'Caddy', detail: 'TLS · HSTS' },
		{ icon: Server, name: 'API', detail: 'Rust · Axum' },
		{ icon: Database, name: 'PostgreSQL', detail: 'internal network' }
	];

	const stored: readonly string[] = [
		'Item and folder ciphertext',
		'Wrapped vault key, salt, KDF parameters',
		'Argon2id hash of the account password',
		'Hashed session tokens',
		'Metadata: email, item count, sizes, timestamps, IPs'
	];
</script>

{#snippet arrow(direction: Direction)}
	<!-- Horizontal when the zones sit side by side, vertical when they stack. -->
	<svg
		viewBox="0 0 56 12"
		aria-hidden="true"
		class="hidden h-4 w-20 shrink-0 text-brand lg:block"
		fill="none"
	>
		<line
			x1={direction === 'both' ? 6 : 2}
			y1="6"
			x2="50"
			y2="6"
			stroke="currentColor"
			stroke-width="1.75"
			stroke-dasharray="4 5"
			class="motion-safe:animate-dash-flow"
		/>
		<path
			d="M48 1.5 54 6l-6 4.5"
			stroke="currentColor"
			stroke-width="1.75"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		{#if direction === 'both'}
			<path
				d="M8 1.5 2 6l6 4.5"
				stroke="currentColor"
				stroke-width="1.75"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		{/if}
	</svg>
	<svg
		viewBox="0 0 12 40"
		aria-hidden="true"
		class="h-10 w-3 shrink-0 text-brand lg:hidden"
		fill="none"
	>
		<line
			x1="6"
			y1={direction === 'both' ? 6 : 2}
			x2="6"
			y2="34"
			stroke="currentColor"
			stroke-width="1.75"
			stroke-dasharray="4 5"
			class="motion-safe:animate-dash-flow"
		/>
		<path
			d="M1.5 32 6 38l4.5-6"
			stroke="currentColor"
			stroke-width="1.75"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		{#if direction === 'both'}
			<path
				d="M1.5 8 6 2l4.5 6"
				stroke="currentColor"
				stroke-width="1.75"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		{/if}
	</svg>
{/snippet}

<figure aria-labelledby="{id}-caption" class={cn('w-full', className)}>
	<div class="grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,16rem)_minmax(0,1fr)] lg:gap-0">
		<!-- Browser: the trusted zone -->
		<section
			aria-labelledby="{id}-browser"
			class="relative rounded-2xl border border-brand/35 bg-brand-soft/60 p-5 sm:p-6 dark:bg-brand-soft"
		>
			<div class="flex flex-wrap items-center justify-between gap-2">
				<h3 id="{id}-browser" class="flex items-center gap-2 text-sm font-semibold">
					<Laptop aria-hidden="true" class="size-4 text-brand" />
					Your browser
				</h3>
				<span class="font-mono text-[11px] tracking-wider text-brand uppercase">
					keys live here
				</span>
			</div>

			<ol class="mt-5" aria-label="Key derivation and encryption steps">
				{#each keyHierarchy as step, index (step.label)}
					<li class="relative flex gap-3 pb-4 last:pb-0">
						{#if index < keyHierarchy.length - 1}
							<span aria-hidden="true" class="absolute top-6 bottom-0 left-[11px] w-px bg-brand/30"
							></span>
						{/if}
						<span
							aria-hidden="true"
							class="relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-background font-mono text-[10px] text-brand"
						>
							{index + 1}
						</span>
						<div class="min-w-0 pt-0.5">
							<p class="text-sm leading-tight font-medium">{step.label}</p>
							<p class="mt-1 font-mono text-[11px] leading-snug text-muted-foreground">
								{step.detail}
							</p>
						</div>
					</li>
				{/each}
			</ol>

			<p
				class="mt-5 flex items-start gap-2 rounded-lg border border-dashed border-brand/35 bg-background/60 px-3 py-2 text-xs text-muted-foreground"
			>
				<Cpu aria-hidden="true" class="mt-px size-3.5 shrink-0 text-brand" />
				Runs in the Rust → WebAssembly engine. The vault key stays in WASM memory and is never exported
				to JavaScript or browser storage.
			</p>
		</section>

		<!-- The network boundary -->
		<section
			aria-labelledby="{id}-wire"
			class="relative flex flex-col justify-center gap-4 px-1 py-4 lg:px-5 lg:py-6"
		>
			<h3
				id="{id}-wire"
				class="text-center font-mono text-[11px] tracking-wider text-muted-foreground uppercase"
			>
				Over HTTPS
			</h3>
			<ul class="flex flex-col gap-3">
				{#each transfers as transfer (transfer.label)}
					<li class="flex flex-col items-center gap-2 text-center">
						{@render arrow(transfer.direction)}
						<div>
							<p class="text-sm leading-tight font-medium">{transfer.label}</p>
							<p class="mt-0.5 font-mono text-[11px] text-muted-foreground">
								{transfer.note}
							</p>
						</div>
					</li>
				{/each}
			</ul>
			<div class="rounded-xl border border-destructive/30 bg-destructive/5 p-3">
				<p class="flex items-center gap-1.5 text-xs font-semibold text-destructive">
					<Ban aria-hidden="true" class="size-3.5" />
					Never sent
				</p>
				<ul class="mt-2 space-y-1 text-xs text-muted-foreground">
					{#each neverSent as secret (secret)}
						<li>{secret}</li>
					{/each}
				</ul>
			</div>
		</section>

		<!-- Server: untrusted storage -->
		<section aria-labelledby="{id}-server" class="rounded-2xl border bg-card p-5 sm:p-6">
			<div class="flex flex-wrap items-center justify-between gap-2">
				<h3 id="{id}-server" class="flex items-center gap-2 text-sm font-semibold">
					<Server aria-hidden="true" class="size-4 text-muted-foreground" />
					Your server
				</h3>
				<span class="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
					stores ciphertext
				</span>
			</div>

			<ol class="mt-5 grid gap-2" aria-label="Server components">
				{#each serverTiers as tier, index (tier.name)}
					<li class="flex items-center justify-between rounded-lg border bg-background px-3 py-2">
						<span class="flex items-center gap-2 text-sm font-medium">
							<tier.icon aria-hidden="true" class="size-3.5 text-muted-foreground" />
							{tier.name}
						</span>
						<span class="font-mono text-[11px] text-muted-foreground">{tier.detail}</span>
					</li>
					{#if index < serverTiers.length - 1}
						<li aria-hidden="true" class="mx-auto h-2.5 w-px bg-foreground/20"></li>
					{/if}
				{/each}
			</ol>

			<p class="mt-5 text-xs font-semibold">Stored</p>
			<ul class="mt-2 space-y-1.5 text-xs text-muted-foreground">
				{#each stored as entry (entry)}
					<li class="flex gap-2">
						<span aria-hidden="true" class="mt-1.5 size-1 shrink-0 rounded-full bg-border"></span>
						{entry}
					</li>
				{/each}
			</ul>
			<p class="mt-4 border-t pt-3 text-xs text-muted-foreground">
				Cannot decrypt items, and cannot recover a lost master password.
			</p>
		</section>
	</div>
	<figcaption id="{id}-caption" class="mt-4 text-center text-xs text-muted-foreground">
		What stays in the browser and what reaches the server. Encryption and decryption happen only on
		your device.
	</figcaption>
</figure>
