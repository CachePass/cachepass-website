<script lang="ts">
	import { resolve } from '$app/paths';
	import BookOpen from '@lucide/svelte/icons/book-open';
	import ShieldAlert from '@lucide/svelte/icons/shield-alert';
	import GitPullRequest from '@lucide/svelte/icons/git-pull-request';
	import SectionHeading from '#lib/components/shared/SectionHeading.svelte';
	import RepositoryLink from '#lib/components/shared/RepositoryLink.svelte';
	import { repositories } from '#lib/content/technology.js';

	interface Props {
		repositoryUrl: string | undefined;
	}

	let { repositoryUrl }: Props = $props();
</script>

<section aria-labelledby="contribute-title" class="py-24 sm:py-32">
	<div class="container-site">
		<div class="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
			<div>
				<SectionHeading
					id="contribute-title"
					eyebrow="Open source"
					title="Read it, run it, question it."
					lede="CachePass is intended to be released under AGPL-3.0-only. The design documents are part of the project, so you can check the claims on this page against the code."
				/>
				<ul class="mt-8 space-y-5 text-sm">
					<li class="flex gap-3">
						<BookOpen aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-brand" />
						<span>
							<span class="font-medium">Review the design.</span>
							<span class="text-muted-foreground">
								The cryptography specification and threat model are written to be challenged.
							</span>
							<a
								href={resolve('/docs')}
								class="font-medium text-foreground underline underline-offset-4"
							>
								Documentation
							</a>
						</span>
					</li>
					<li class="flex gap-3">
						<ShieldAlert aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-brand" />
						<span>
							<span class="font-medium">Report vulnerabilities privately.</span>
							<span class="text-muted-foreground">
								Please don’t open public issues for security problems.
							</span>
							<a
								href={resolve('/security')}
								class="font-medium text-foreground underline underline-offset-4"
							>
								How to report
							</a>
						</span>
					</li>
					<li class="flex gap-3">
						<GitPullRequest aria-hidden="true" class="mt-0.5 size-4 shrink-0 text-brand" />
						<span>
							<span class="font-medium">Contribute code and docs.</span>
							<span class="text-muted-foreground">
								Three independent repositories, each with its own tests and README.
							</span>
						</span>
					</li>
				</ul>
			</div>

			<ul class="grid gap-3 self-start">
				{#each repositories as repository (repository.name)}
					<li class="rounded-2xl border bg-card p-5">
						<div class="flex flex-wrap items-baseline justify-between gap-2">
							<h3 class="font-mono text-sm font-medium">{repository.name}</h3>
							<span class="font-mono text-[11px] text-muted-foreground">{repository.stack}</span>
						</div>
						<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{repository.summary}</p>
					</li>
				{/each}
				<li class="px-1 pt-1 text-sm">
					<RepositoryLink
						url={repositoryUrl}
						label="View the repositories"
						class="inline-flex items-center gap-1 font-medium text-brand underline-offset-4 hover:underline"
					/>
				</li>
			</ul>
		</div>
	</div>
</section>
