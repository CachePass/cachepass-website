<script lang="ts">
	import VaultPreview from '#lib/components/preview/VaultPreview.svelte';
</script>

<section aria-labelledby="preview-title" class="relative pb-24 sm:pb-32">
	<div class="container-site">
		<div class="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
			<div>
				<p class="font-mono text-xs tracking-[0.14em] text-brand uppercase">Product preview</p>
				<h2 id="preview-title" class="mt-2 text-2xl font-semibold tracking-tight">
					Decrypted on your device, and only there
				</h2>
			</div>
			<p class="max-w-sm text-sm text-muted-foreground sm:text-right">
				An interactive mock-up with fictional sample data. Click around: categories, search and
				reveal all work locally.
			</p>
		</div>
		<VaultPreview />
	</div>
</section>
