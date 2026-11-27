<script lang="ts">
	import Seo from '#lib/components/shared/Seo.svelte';
	import PageHeader from '#lib/components/shared/PageHeader.svelte';
	import ExternalLink from '#lib/components/shared/ExternalLink.svelte';
	import { pages } from '#lib/content/pages.js';
	import { repositories } from '#lib/content/technology.js';
</script>

<Seo page={pages.license} />

<PageHeader
	eyebrow="License"
	heading={pages.license.heading}
	lede="CachePass is intended to be released under the GNU Affero General Public License, version 3 only."
>
	<p
		class="mt-6 inline-flex items-center gap-2 rounded-lg border bg-background/70 px-3 py-1.5 font-mono text-sm"
	>
		<span class="text-muted-foreground">SPDX</span>
		<span class="text-brand">AGPL-3.0-only</span>
	</p>
</PageHeader>

<div class="container-site py-16">
	<article
		class="prose-cachepass prose max-w-prose prose-headings:tracking-tight prose-h2:text-2xl prose-code:before:content-none prose-code:after:content-none"
	>
		<h2>The license file is authoritative</h2>
		<p>
			Each CachePass repository carries its own <code>LICENSE</code> file. That file, not this page, is
			what governs your use of the code in that repository:
		</p>
		<ul>
			{#each repositories as repository (repository.name)}
				<li><code>{repository.name}/LICENSE</code></li>
			{/each}
		</ul>

		<h2>What AGPL-3.0 means in short</h2>
		<p>This summary is for orientation only and is not legal advice.</p>
		<ul>
			<li>You may use, study, modify and share CachePass, including commercially.</li>
			<li>
				If you distribute CachePass or a modified version, you must make the corresponding source
				available under the same license.
			</li>
			<li>
				If you modify CachePass and let people interact with your modified version over a network,
				for example by running it as a service for others, you must offer those users the
				corresponding source of your version (section 13 of the license).
			</li>
			<li>The software comes without any warranty, to the extent permitted by law.</li>
		</ul>
		<p>
			Read the full text of the
			<ExternalLink
				href="https://www.gnu.org/licenses/agpl-3.0.html"
				showIcon
				class="inline-flex items-center gap-0.5"
			>
				GNU Affero General Public License v3.0
			</ExternalLink>.
		</p>

		<h2>Third-party components on this website</h2>
		<p>
			This website is built with open-source components that keep their own licenses, including:
		</p>
		<ul>
			<li>Geist and Geist Mono typefaces: SIL Open Font License 1.1</li>
			<li>Lucide icons: ISC License</li>
			<li>Svelte, SvelteKit, Tailwind CSS, bits-ui and mode-watcher: MIT License</li>
		</ul>
	</article>
</div>
