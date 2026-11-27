<script lang="ts">
	import { resolve } from '$app/paths';
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import StatusNotice from '#lib/components/shared/StatusNotice.svelte';
	import ArchitectureDiagram from '#lib/components/shared/ArchitectureDiagram.svelte';
	import { pages } from '#lib/content/pages.js';
	import {
		principles,
		primitives,
		residualRisks,
		serverSees,
		webControls
	} from '#lib/content/security.js';

	const toc = [
		{ id: 'status', label: 'Status' },
		{ id: 'principles', label: 'Principles' },
		{ id: 'architecture', label: 'Architecture' },
		{ id: 'cryptography', label: 'Cryptography' },
		{ id: 'server-view', label: 'What the server sees' },
		{ id: 'controls', label: 'Account and web controls' },
		{ id: 'limits', label: 'Limits' },
		{ id: 'reporting', label: 'Reporting a vulnerability' }
	];
</script>

<Seo page={pages.security} />

<PageHeader
	eyebrow="Security"
	heading={pages.security.heading}
	lede="CachePass encrypts your vault in the browser so the server stores only ciphertext. This page summarises how, what the server can still see, and what CachePass does not protect against."
/>

<div class="container-site grid gap-12 py-16 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-16">
	<nav aria-label="On this page" class="hidden xl:block">
		<ul class="sticky top-28 space-y-1 border-l text-sm">
			{#each toc as entry (entry.id)}
				<li>
					<a
						href="#{entry.id}"
						class="-ml-px block border-l border-transparent py-1 pl-4 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
					>
						{entry.label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="min-w-0 space-y-20">
		<section id="status" aria-labelledby="status-title">
			<h2 id="status-title" class="text-2xl font-semibold tracking-tight">Status</h2>
			<StatusNotice class="mt-5" linkToSecurity={false} />
			<p class="mt-5 max-w-prose leading-relaxed text-muted-foreground">
				CachePass is pre-1.0 and has <strong class="text-foreground">not</strong> had an independent security
				audit. The cryptography uses audited, widely used RustCrypto libraries and no custom primitives,
				but the way CachePass combines them has not been externally reviewed. An external review is required
				before the project makes any production-assurance claim. During the pre-1.0 phase, only the latest
				commit on the main branch of each repository receives security fixes.
			</p>
		</section>

		<section id="principles" aria-labelledby="principles-title">
			<h2 id="principles-title" class="text-2xl font-semibold tracking-tight">Principles</h2>
			<ol class="mt-6 grid gap-4 sm:grid-cols-2">
				{#each principles as principle, index (principle.title)}
					<li class="rounded-2xl border bg-card p-5">
						<span class="font-mono text-xs text-brand">{String(index + 1).padStart(2, '0')}</span>
						<h3 class="mt-2 font-semibold tracking-tight">{principle.title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
					</li>
				{/each}
			</ol>
		</section>

		<section id="architecture" aria-labelledby="architecture-title">
			<h2 id="architecture-title" class="text-2xl font-semibold tracking-tight">Architecture</h2>
			<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
				When you unlock, the browser fetches your key envelope, checks the KDF parameters against
				fixed bounds, derives the key-encryption key and unwraps the vault key, all inside the
				WebAssembly engine. Items are then synced as ciphertext and decrypted in memory. Nothing
				decrypted is written to localStorage, sessionStorage, IndexedDB, cookies or URLs.
			</p>
			<div class="mt-8">
				<ArchitectureDiagram id="security-zk" />
			</div>
		</section>

		<section id="cryptography" aria-labelledby="cryptography-title">
			<h2 id="cryptography-title" class="text-2xl font-semibold tracking-tight">Cryptography</h2>
			<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
				All primitives come from the RustCrypto crates, compiled to WebAssembly. CachePass does not
				implement any primitive itself. The normative specification is CRYPTOGRAPHY.md; see the
				<a href={resolve('/docs')} class="font-medium text-foreground underline underline-offset-4">
					documentation map
				</a>.
			</p>
			<div class="mt-6 overflow-x-auto rounded-2xl border">
				<table class="w-full min-w-[36rem] text-left text-sm">
					<caption class="sr-only">Cryptographic primitives used by CachePass</caption>
					<thead class="bg-muted/50 text-xs text-muted-foreground">
						<tr>
							<th scope="col" class="px-4 py-3 font-medium">Purpose</th>
							<th scope="col" class="px-4 py-3 font-medium">Algorithm</th>
							<th scope="col" class="px-4 py-3 font-medium">Notes</th>
						</tr>
					</thead>
					<tbody class="divide-y">
						{#each primitives as primitive (primitive.purpose)}
							<tr class="align-top">
								<th scope="row" class="px-4 py-3 font-medium">{primitive.purpose}</th>
								<td class="px-4 py-3 font-mono text-[13px] whitespace-nowrap text-brand">
									{primitive.algorithm}
								</td>
								<td class="px-4 py-3 text-muted-foreground">{primitive.notes}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<div class="mt-8 grid gap-4 md:grid-cols-2">
				<div class="rounded-2xl border bg-card p-5">
					<h3 class="font-semibold tracking-tight">Ciphertexts are bound to their place</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">
						Associated data binds every item and folder ciphertext to its vault id and object id,
						and the wrapped vault key to the vault id and KDF parameters. Moving a ciphertext, or
						downgrading the KDF parameters, makes decryption fail.
					</p>
				</div>
				<div class="rounded-2xl border bg-card p-5">
					<h3 class="font-semibold tracking-tight">Versioned envelopes</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">
						Every ciphertext starts with a version and algorithm byte, followed by a fresh 24-byte
						random nonce. Plaintext is padded to 64-byte blocks so short values don’t reveal their
						exact length. Formats can be upgraded without losing old data.
					</p>
				</div>
			</div>
		</section>

		<section id="server-view" aria-labelledby="server-view-title">
			<h2 id="server-view-title" class="text-2xl font-semibold tracking-tight">
				What the server sees
			</h2>
			<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
				A full compromise of the server or a stolen database dump exposes the following. Vault
				contents stay protected by your master password, subject to the limits below.
			</p>
			<dl class="mt-6 divide-y rounded-2xl border">
				{#each serverSees as row (row.item)}
					<div class="grid gap-1 px-5 py-3.5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-6">
						<dt class="text-sm font-medium">{row.item}</dt>
						<dd class="text-sm text-muted-foreground">{row.form}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<section id="controls" aria-labelledby="controls-title">
			<h2 id="controls-title" class="text-2xl font-semibold tracking-tight">
				Account and web controls
			</h2>
			<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
				These protect your account and the web app. They are separate from vault encryption: the
				account password, sessions and two-factor sign-in decide who may download your ciphertext,
				not who can read it.
			</p>
			<dl class="mt-6 grid gap-4 sm:grid-cols-2">
				{#each webControls as control (control.area)}
					<div class="rounded-2xl border bg-card p-5">
						<dt class="font-mono text-[11px] tracking-[0.12em] text-brand uppercase">
							{control.area}
						</dt>
						<dd class="mt-2 text-sm leading-relaxed text-muted-foreground">{control.control}</dd>
					</div>
				{/each}
			</dl>
		</section>

		<section id="limits" aria-labelledby="limits-title">
			<h2 id="limits-title" class="text-2xl font-semibold tracking-tight">
				Limits: what CachePass does not protect against
			</h2>
			<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
				These residual risks are accepted and documented in the threat model. Please read them
				before trusting CachePass with anything important.
			</p>
			<ol class="mt-6 grid gap-4 md:grid-cols-2">
				{#each residualRisks as risk, index (risk.title)}
					<li class="rounded-2xl border border-warning/25 bg-card p-5">
						<span class="font-mono text-xs text-warning">R{index + 1}</span>
						<h3 class="mt-2 font-semibold tracking-tight">{risk.title}</h3>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{risk.body}</p>
					</li>
				{/each}
			</ol>
			<p class="mt-6 max-w-prose text-sm leading-relaxed text-muted-foreground">
				And above all: <strong class="text-foreground">
					if you lose your master password, your vault cannot be recovered.
				</strong> There is no escrow, recovery key or backdoor. Resetting your account password by email
				gives you back your account, not your data.
			</p>
		</section>

		<section id="reporting" aria-labelledby="reporting-title">
			<h2 id="reporting-title" class="text-2xl font-semibold tracking-tight">
				Reporting a vulnerability
			</h2>
			<div class="mt-4 max-w-prose space-y-4 leading-relaxed text-muted-foreground">
				<p>
					Please <strong class="text-foreground">
						do not open public issues for security problems.
					</strong>
					Until the project publishes a dedicated security contact, report vulnerabilities privately to
					the maintainers of the repository you found the issue in, for example through a private security
					advisory on the hosting platform.
				</p>
				<p>
					Include the affected repository and commit, reproduction steps or a proof of concept, and
					the impact as you understand it.
				</p>
				<p>
					The maintainers aim to acknowledge reports within 7 days and to agree a disclosure
					timeline with you. Coordinated disclosure is appreciated, and reporters who wish to be
					credited will be.
				</p>
			</div>
		</section>
	</div>
</div>
