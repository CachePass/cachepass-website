<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import SectionHeading from '#lib/components/shared/SectionHeading.svelte';
	import ArchitectureDiagram from '#lib/components/shared/ArchitectureDiagram.svelte';

	const notes = [
		{
			title: 'Derived locally',
			body: 'Argon2id stretches your master password with 64 MiB of memory and a per-vault salt, so every offline guess is expensive. HKDF then derives the key that wraps your vault key.'
		},
		{
			title: 'Bound to its place',
			body: 'Each ciphertext’s associated data binds it to its vault and item id. A server that swaps ciphertexts between items or vaults just makes decryption fail.'
		},
		{
			title: 'Opaque to the server',
			body: 'Item type, name, folder and favorite flag are inside the ciphertext, padded to 64-byte blocks. The server cannot search, filter or read them.'
		}
	];
</script>

<section aria-labelledby="architecture-title" class="border-y bg-muted/30 py-24 sm:py-32">
	<div class="container-site">
		<SectionHeading
			id="architecture-title"
			eyebrow="Zero-knowledge architecture"
			title="What stays in your browser, and what the server gets."
			lede="Unlocking happens entirely on your device. The server hands back an encrypted vault key and encrypted items; only your master password can turn them into anything useful."
			align="center"
		/>

		<div class="mt-14">
			<ArchitectureDiagram id="home-zk" />
		</div>

		<ul class="mt-14 grid gap-8 md:grid-cols-3">
			{#each notes as note (note.title)}
				<li>
					<h3 class="font-semibold tracking-tight">{note.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{note.body}</p>
				</li>
			{/each}
		</ul>

		<p class="mt-12 text-center text-sm text-muted-foreground">
			The server can still see metadata such as your email address, item count and timestamps, and
			it controls the code your browser runs.
			<a
				href={resolve('/security')}
				class="inline-flex items-center gap-1 font-medium text-brand underline-offset-4 hover:underline"
			>
				Read about the limits
				<ArrowRight aria-hidden="true" class="size-3.5" />
			</a>
		</p>
	</div>
</section>
