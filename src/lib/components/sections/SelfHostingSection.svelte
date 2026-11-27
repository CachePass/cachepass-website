<script lang="ts">
	import { resolve } from '$app/paths';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import Check from '@lucide/svelte/icons/check';
	import SectionHeading from '#lib/components/shared/SectionHeading.svelte';
	import CodeBlock from '#lib/components/shared/CodeBlock.svelte';
	import { installCommands, requirements } from '#lib/content/self-hosting.js';

	interface Props {
		/** Organisation URL hosting the repositories (from PUBLIC_REPOSITORY_URL). */
		repositoryUrl: string | undefined;
	}

	let { repositoryUrl }: Props = $props();
</script>

<section aria-labelledby="selfhost-title" class="py-24 sm:py-32">
	<div class="container-site grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
		<div>
			<SectionHeading
				id="selfhost-title"
				eyebrow="Self-hosting"
				title="Your server, your database, your rules."
				lede="CachePass ships as a Docker Compose stack: Caddy terminates TLS automatically and serves the web app and the API on one origin, while PostgreSQL stays on an internal network."
			/>
			<ul class="mt-8 space-y-3">
				{#each requirements as requirement (requirement.title)}
					<li class="flex gap-3 text-sm">
						<Check aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-brand" />
						<span>
							<span class="font-medium">{requirement.title}.</span>
							<span class="text-muted-foreground">{requirement.body}</span>
						</span>
					</li>
				{/each}
			</ul>
			<a
				href={resolve('/self-hosting')}
				class="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
			>
				Read the self-hosting guide
				<ArrowRight aria-hidden="true" class="size-3.5" />
			</a>
		</div>
		<div class="min-w-0">
			<CodeBlock lines={installCommands(repositoryUrl)} title="Deploy · cachepass-backend" />
			<p class="mt-3 text-xs text-muted-foreground">
				Repository URLs are placeholders until the repositories are published.
			</p>
		</div>
	</div>
</section>
