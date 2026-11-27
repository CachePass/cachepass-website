<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import StatusNotice from '#lib/components/shared/StatusNotice.svelte';
	import { pages } from '#lib/content/pages.js';

	const values = [
		{
			title: 'Verifiable over impressive',
			body: 'Claims on this site should be checkable against a document, and documents against code. When CachePass cannot back something up, it does not say it.'
		},
		{
			title: 'Ownership through self-hosting',
			body: 'Running your own instance means your ciphertext sits on hardware you choose, and you decide who operates the code your browser runs.'
		},
		{
			title: 'Boring cryptography',
			body: 'Well-studied primitives from established libraries, a written specification, pinned test vectors and versioned formats. No novel constructions.'
		},
		{
			title: 'A small surface',
			body: 'A static web app, one API service and one database. Fewer moving parts are easier to understand, review and keep patched.'
		}
	];

	const roadmap = [
		'An external security review before any production-assurance claim',
		'Reproducible builds with published hashes, so delivered code can be checked',
		'Vault key rotation when the master password changes',
		'A browser extension or desktop client with signed code'
	];
</script>

<Seo page={pages.about} />

<PageHeader
	eyebrow="About"
	heading={pages.about.heading}
	lede="CachePass is an open-source password manager for people who want to run their own and understand what it does."
/>

<div class="container-site grid gap-16 py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
	<div class="space-y-14">
		<section aria-labelledby="why-title">
			<h2 id="why-title" class="text-2xl font-semibold tracking-tight">Why CachePass exists</h2>
			<div class="mt-4 max-w-prose space-y-4 leading-relaxed text-muted-foreground">
				<p>
					A password manager holds the keys to everything else. That makes it worth being able to
					read how it works, run it yourself and check that it behaves as described.
				</p>
				<p>
					CachePass encrypts your vault in the browser with a key derived from a master password the
					server never sees, and stores only ciphertext on a server you operate. It separates
					signing in from unlocking, so an account reset can never become a vault reset.
				</p>
				<p>
					It is equally explicit about what it cannot do. Browser-based cryptography cannot defend
					against the party that serves the code, or against a compromised device. Those limits are
					written down rather than left for users to discover.
				</p>
			</div>
		</section>

		<section aria-labelledby="values-title">
			<h2 id="values-title" class="text-2xl font-semibold tracking-tight">Principles</h2>
			<ul class="mt-6 grid gap-4 sm:grid-cols-2">
				{#each values as value (value.title)}
					<li class="rounded-2xl border bg-card p-5">
						<h3 class="font-semibold tracking-tight">{value.title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{value.body}</p>
					</li>
				{/each}
			</ul>
		</section>
	</div>

	<div class="space-y-10">
		<section aria-labelledby="status-title">
			<h2 id="status-title" class="text-xl font-semibold tracking-tight">Project status</h2>
			<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
				CachePass is at version 0.1: functional, documented, and changing. Treat it as software to
				evaluate, not yet as software to bet on.
			</p>
			<StatusNotice class="mt-5" />
		</section>

		<section aria-labelledby="roadmap-title">
			<h2 id="roadmap-title" class="text-xl font-semibold tracking-tight">Planned next</h2>
			<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
				Items the design documents name as future work. No dates are promised.
			</p>
			<ul class="mt-4 space-y-2.5 text-sm">
				{#each roadmap as item (item)}
					<li class="flex gap-3">
						<span aria-hidden="true" class="mt-2 size-1.5 shrink-0 rounded-full bg-brand"></span>
						{item}
					</li>
				{/each}
			</ul>
		</section>

		<section aria-labelledby="involved-title">
			<h2 id="involved-title" class="text-xl font-semibold tracking-tight">Get involved</h2>
			<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
				Read the <a
					href={resolve('/docs')}
					class="font-medium text-foreground underline underline-offset-4"
				>
					documentation
				</a>, try a
				<a
					href={resolve('/self-hosting')}
					class="font-medium text-foreground underline underline-offset-4"
				>
					self-hosted instance
				</a>, and report security issues privately as described on the
				<a
					href={resolve('/security')}
					class="font-medium text-foreground underline underline-offset-4"
				>
					security page
				</a>.
			</p>
		</section>
	</div>
</div>
