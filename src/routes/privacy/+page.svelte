<script lang="ts">
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import { pages } from '#lib/content/pages.js';

	// From ARCHITECTURE.md §6. Keep in sync with the backend migrations.
	const instanceData = [
		{
			table: 'users',
			purpose: 'Your account and verification state',
			content: 'email address; Argon2id hash of the account password'
		},
		{
			table: 'vaults',
			purpose: 'One vault per account, revision counter, KDF parameters',
			content: 'wrapped (encrypted) vault key only'
		},
		{
			table: 'vault_items',
			purpose: 'Your items, their revision and trash state',
			content: 'ciphertext only'
		},
		{ table: 'folders', purpose: 'Your folders and their revision', content: 'ciphertext only' },
		{
			table: 'vault_tombstones',
			purpose: 'Ids of permanently deleted objects, for sync',
			content: 'ids only'
		},
		{
			table: 'sessions',
			purpose: 'Signed-in sessions, expiry, device link',
			content: 'hashed session tokens'
		},
		{
			table: 'devices',
			purpose: 'Browsers and devices you used',
			content: 'label, user agent, last seen'
		},
		{
			table: 'email_verification_tokens, password_reset_tokens',
			purpose: 'Single-use, expiring email links',
			content: 'hashed tokens'
		},
		{
			table: 'mfa_methods',
			purpose: 'Two-factor sign-in',
			content: 'TOTP secret encrypted with the server key; hashed recovery codes'
		},
		{ table: 'audit_logs', purpose: 'Security events on your account', content: 'event metadata' }
	];
</script>

<Seo page={pages.privacy} />

<PageHeader
	eyebrow="Privacy"
	heading={pages.privacy.heading}
	lede="Two separate things: this website, which collects nothing, and a self-hosted CachePass instance, which stores what it needs to sync your encrypted vault."
>
	<p class="mt-6 font-mono text-xs text-muted-foreground">Last updated: 27 November 2026</p>
</PageHeader>

<div class="container-site py-16">
	<article
		class="prose-cachepass prose max-w-prose prose-headings:tracking-tight prose-h2:text-2xl prose-code:before:content-none prose-code:after:content-none"
	>
		<h2 id="website">This website</h2>
		<p>
			<strong>This website uses no cookies, no analytics and no trackers.</strong> It has no forms, no
			accounts and no third-party scripts. Every file it needs, including fonts and images, is served
			from the website’s own origin, so visiting it does not contact any other service.
		</p>
		<p>
			If you use the theme switch, your choice (light, dark or system) is saved in your browser’s
			<code>localStorage</code> under the key <code>mode-watcher-mode</code>. It stays on your
			device, is never sent anywhere, and you can clear it at any time through your browser
			settings.
		</p>
		<p>
			Like any website, the service that hosts these static files may record standard request data,
			such as IP addresses, user agents and requested URLs, in its server logs. That processing is
			done by the hosting provider under its own terms; the website code adds nothing to it.
		</p>
		<p>
			Links to source code or to a CachePass web app take you to other sites, which have their own
			policies.
		</p>

		<h2 id="instance">A self-hosted CachePass instance</h2>
		<p>
			CachePass is self-hosted software. Whoever runs an instance, whether that is you, your
			organisation or someone you trust, decides how it is operated and is responsible for the data
			it holds. The CachePass project does not operate your instance and has no access to it.
		</p>
		<p>
			By design, an instance <strong>
				never receives your master password, your vault key or any decrypted vault data
			</strong>. Items, folder names and the vault key are encrypted in your browser before upload.
		</p>
		<h3>What an instance stores</h3>
	</article>

	<div class="mt-6 max-w-4xl overflow-x-auto rounded-2xl border">
		<table class="w-full min-w-[40rem] text-left text-sm">
			<caption class="sr-only">Data stored by a self-hosted CachePass instance</caption>
			<thead class="bg-muted/50 text-xs text-muted-foreground">
				<tr>
					<th scope="col" class="px-4 py-3 font-medium">Table</th>
					<th scope="col" class="px-4 py-3 font-medium">Purpose</th>
					<th scope="col" class="px-4 py-3 font-medium">Sensitive content</th>
				</tr>
			</thead>
			<tbody class="divide-y">
				{#each instanceData as row (row.table)}
					<tr class="align-top">
						<th scope="row" class="px-4 py-3 font-mono text-[12px] font-medium">{row.table}</th>
						<td class="px-4 py-3 text-muted-foreground">{row.purpose}</td>
						<td class="px-4 py-3 text-muted-foreground">{row.content}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>

	<article
		class="prose-cachepass prose mt-10 max-w-prose prose-headings:tracking-tight prose-h2:text-2xl prose-code:before:content-none prose-code:after:content-none"
	>
		<p>
			Item type, name, folder and favorite flag are inside the item ciphertext, so the server cannot
			read, filter or search them. The operator can, however, see metadata: your email address, the
			number of items, their approximate sizes, timestamps, IP addresses, user agents and the
			security events in the audit log.
		</p>
		<h3>Email</h3>
		<p>
			An instance sends account verification and password-reset emails through the SMTP provider its
			operator configures. That provider processes your email address and the message.
		</p>
		<h3>Cookies in the web app</h3>
		<p>
			The CachePass web app (not this website) uses strictly necessary cookies for signed-in
			sessions and CSRF protection. They are HttpOnly, Secure and SameSite=Strict. The web app
			contains no analytics or third-party scripts and stores no decrypted data or keys in browser
			storage; only non-sensitive interface preferences are kept locally.
		</p>
		<h3>Deleting your account</h3>
		<p>
			Deleting an account removes its vault, items, folders, key envelope, sessions and tokens in
			one transaction. Database backups taken earlier still contain that ciphertext until they are
			rotated out by the operator.
		</p>

		<h2 id="changes">Changes</h2>
		<p>
			Changes to this policy are made in the website’s source repository and are visible in its
			history. The date above shows the latest revision.
		</p>
	</article>
</div>
