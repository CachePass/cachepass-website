<script lang="ts">
	import { resolve } from '$app/paths';
	import Globe from '@lucide/svelte/icons/globe';
	import Server from '@lucide/svelte/icons/server';
	import Database from '@lucide/svelte/icons/database';
	import AppWindow from '@lucide/svelte/icons/app-window';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import CodeBlock from '#lib/components/shared/CodeBlock.svelte';
	import RepositoryLink from '#lib/components/shared/RepositoryLink.svelte';
	import { siteConfig } from '#lib/config.js';
	import { pages } from '#lib/content/pages.js';
	import { envSettings, installCommands, requirements } from '#lib/content/self-hosting.js';

	const backupCommand = [
		{
			command: 'scripts/backup.sh',
			comment: 'pg_dump (custom format) → ./backups/cachepass-<timestamp>.dump'
		},
		{
			command: 'scripts/restore.sh backups/cachepass-<timestamp>.dump',
			comment: 'replaces the database; stops the API while restoring'
		}
	];
	const secretCommand = [{ command: 'openssl rand -base64 32' }];

	const responsibilities = [
		{
			title: 'You are the party users trust',
			body: 'Whoever controls the server controls the JavaScript and WebAssembly sent to browsers, and could ship code that captures master passwords. Protect the host, the build and the deploy pipeline accordingly.'
		},
		{
			title: 'Keep TLS correct',
			body: 'CachePass must be served over HTTPS. Caddy obtains and renews certificates automatically once DNS points at the server.'
		},
		{
			title: 'Protect server secrets',
			body: 'CACHEPASS_SECRET_KEY, the database password and SMTP credentials live in .env. Never commit it, and restrict who can read it.'
		},
		{
			title: 'Stay up to date',
			body: 'During the pre-1.0 phase only the latest commit on the main branch receives security fixes. Follow the upgrade steps in the backend README.'
		}
	];
</script>

<Seo page={pages.selfHosting} />

<PageHeader
	eyebrow="Self-hosting"
	heading={pages.selfHosting.heading}
	lede="CachePass is designed to be run by you, for you and the people you trust. The stack is a single Docker Compose project on one Linux server."
/>

<div class="container-site space-y-24 py-16">
	<section aria-labelledby="requirements-title">
		<h2 id="requirements-title" class="text-2xl font-semibold tracking-tight">What you need</h2>
		<ul class="mt-6 grid gap-4 md:grid-cols-3">
			{#each requirements as requirement, index (requirement.title)}
				<li class="rounded-2xl border bg-card p-5">
					<span class="font-mono text-xs text-brand">{String(index + 1).padStart(2, '0')}</span>
					<h3 class="mt-2 font-semibold tracking-tight">{requirement.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{requirement.body}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section aria-labelledby="topology-title">
		<h2 id="topology-title" class="text-2xl font-semibold tracking-tight">Topology</h2>
		<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
			Caddy is the only service exposed to the internet. It serves the static web app and proxies
			the API on the same origin, which keeps session cookies SameSite=Strict and removes the need
			for CORS. PostgreSQL sits on an internal network with a persistent volume and is never
			published.
		</p>

		<figure class="mt-8" aria-labelledby="topology-caption">
			<div class="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1.4fr_auto_1fr]">
				<div class="rounded-2xl border bg-card p-5">
					<p class="flex items-center gap-2 text-sm font-semibold">
						<Globe aria-hidden="true" class="size-4 text-muted-foreground" /> Internet
					</p>
					<p class="mt-2 font-mono text-[11px] text-muted-foreground">HTTPS · port 443</p>
				</div>
				<ArrowRight
					aria-hidden="true"
					class="size-5 rotate-90 self-center justify-self-center text-brand lg:rotate-0"
				/>
				<div class="rounded-2xl border border-brand/35 bg-brand-soft/60 p-5 dark:bg-brand-soft">
					<p class="flex items-center gap-2 text-sm font-semibold">
						<ShieldCheck aria-hidden="true" class="size-4 text-brand" /> Caddy reverse proxy
					</p>
					<p class="mt-2 font-mono text-[11px] text-muted-foreground">automatic TLS · HSTS</p>
					<ul class="mt-4 grid gap-2 text-sm">
						<li
							class="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2"
						>
							<span class="flex items-center gap-2">
								<AppWindow aria-hidden="true" class="size-3.5 text-muted-foreground" /> Web app
							</span>
							<span class="font-mono text-[11px] text-muted-foreground">
								/* · static files + CSP
							</span>
						</li>
						<li
							class="flex items-center justify-between gap-3 rounded-lg border bg-background px-3 py-2"
						>
							<span class="flex items-center gap-2">
								<Server aria-hidden="true" class="size-3.5 text-muted-foreground" /> API
							</span>
							<span class="font-mono text-[11px] text-muted-foreground">/api/* · Rust · Axum</span>
						</li>
					</ul>
				</div>
				<ArrowRight
					aria-hidden="true"
					class="size-5 rotate-90 self-center justify-self-center text-brand lg:rotate-0"
				/>
				<div class="rounded-2xl border border-dashed bg-card p-5">
					<p class="flex items-center gap-2 text-sm font-semibold">
						<Database aria-hidden="true" class="size-4 text-muted-foreground" /> PostgreSQL
					</p>
					<p class="mt-2 font-mono text-[11px] text-muted-foreground">
						internal network only · persistent volume · no published port
					</p>
				</div>
			</div>
			<figcaption id="topology-caption" class="mt-4 text-xs text-muted-foreground">
				Default single-origin deployment: one domain serves both the web app and the API.
			</figcaption>
		</figure>
	</section>

	<section
		aria-labelledby="install-title"
		class="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-14"
	>
		<div>
			<h2 id="install-title" class="text-2xl font-semibold tracking-tight">Install</h2>
			<ol class="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
				<li>
					<span class="font-medium text-foreground">1. Clone both repositories</span> side by side: the
					backend holds the Compose file and Caddy configuration; the web app is built into a local container
					image.
				</li>
				<li>
					<span class="font-medium text-foreground">2. Create your configuration</span> by copying
					<code class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground">.env.example</code>
					to
					<code class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground">.env</code> and filling
					in the values below.
				</li>
				<li>
					<span class="font-medium text-foreground">
						3. Build the web app image and start the stack.
					</span>
					Caddy requests a certificate for your domain on first start.
				</li>
			</ol>
			<p class="mt-6 text-sm">
				<RepositoryLink
					url={siteConfig.repositoryUrl}
					label="Browse the repositories"
					class="inline-flex items-center gap-1 font-medium text-brand underline-offset-4 hover:underline"
				/>
			</p>
		</div>
		<div class="min-w-0">
			<CodeBlock
				lines={installCommands(siteConfig.repositoryUrl)}
				title="Deploy · run on your server"
			/>
			<p class="mt-3 text-xs text-muted-foreground">
				Replace the placeholder repository URLs once the repositories are published.
			</p>
		</div>
	</section>

	<section aria-labelledby="config-title">
		<h2 id="config-title" class="text-2xl font-semibold tracking-tight">Configure</h2>
		<p class="mt-3 max-w-prose leading-relaxed text-muted-foreground">
			Set at least these values in <code
				class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground"
			>
				.env
			</code>. The backend’s
			<code class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground">.env.example</code>
			documents every option.
		</p>
		<div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
			<dl class="divide-y rounded-2xl border">
				{#each envSettings as setting (setting.name)}
					<div class="grid gap-1 px-5 py-3.5 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-6">
						<dt class="font-mono text-[13px] font-medium">{setting.name}</dt>
						<dd class="text-sm text-muted-foreground">{setting.purpose}</dd>
					</div>
				{/each}
			</dl>
			<div class="min-w-0">
				<CodeBlock lines={secretCommand} title="Generate CACHEPASS_SECRET_KEY" />
			</div>
		</div>
	</section>

	<section
		aria-labelledby="backup-title"
		class="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.2fr)] lg:gap-14"
	>
		<div>
			<h2 id="backup-title" class="text-2xl font-semibold tracking-tight">Back up</h2>
			<div class="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
				<p>
					Dump the database regularly with <code
						class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground"
					>
						pg_dump
					</code>
					through the Compose
					<code class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground">db</code> service, and
					store the dump somewhere other than the server.
				</p>
				<p>
					Keep a secure copy of your <code
						class="rounded bg-muted px-1 py-0.5 text-[13px] text-foreground"
					>
						.env
					</code>
					too: CACHEPASS_SECRET_KEY encrypts account two-factor secrets at rest.
				</p>
				<p>
					Backups contain vault ciphertext, password hashes and metadata. Protect them like the
					server itself. Deleted accounts remain in older backups until those rotate out.
				</p>
				<p>The backend README has the full backup, restore and upgrade procedures.</p>
			</div>
		</div>
		<div class="min-w-0">
			<CodeBlock lines={backupCommand} title="Back up and restore the database" />
		</div>
	</section>

	<section aria-labelledby="operator-title">
		<h2 id="operator-title" class="text-2xl font-semibold tracking-tight">
			Your responsibilities as operator
		</h2>
		<ul class="mt-6 grid gap-4 md:grid-cols-2">
			{#each responsibilities as item (item.title)}
				<li class="rounded-2xl border bg-card p-5">
					<h3 class="font-semibold tracking-tight">{item.title}</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
				</li>
			{/each}
		</ul>
		<p class="mt-6 text-sm text-muted-foreground">
			Read the
			<a
				href={resolve('/security')}
				class="font-medium text-foreground underline underline-offset-4"
			>
				security model
			</a>
			for the full list of residual risks.
		</p>
	</section>
</div>
