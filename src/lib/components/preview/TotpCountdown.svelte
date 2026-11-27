<script lang="ts">
	import { sampleCode, totpSecondsRemaining } from '#lib/content/preview.js';

	interface Props {
		seed: string;
		period?: number;
		/** Injected clock for tests; defaults to `Date.now`. */
		now?: () => number;
	}

	let { seed, period = 30, now = Date.now }: Props = $props();

	// Render a stable value on the server, then follow the real clock once mounted.
	let currentMs = $state(0);

	$effect(() => {
		currentMs = now();
		const interval = setInterval(() => (currentMs = now()), 1000);
		return () => clearInterval(interval);
	});

	const remaining = $derived(totpSecondsRemaining(currentMs, period));
	const code = $derived(sampleCode(seed, Math.floor(currentMs / 1000 / period)));

	const radius = 9;
	const circumference = 2 * Math.PI * radius;
	const offset = $derived(circumference * (1 - remaining / period));
</script>

<div class="flex items-center gap-3">
	<span
		class="font-mono text-xl font-medium tracking-[0.08em] tabular-nums"
		data-testid="totp-code"
	>
		{code}
	</span>
	<span class="relative inline-flex size-7 items-center justify-center">
		<svg viewBox="0 0 24 24" aria-hidden="true" class="absolute inset-0 -rotate-90">
			<circle cx="12" cy="12" r={radius} fill="none" class="stroke-border" stroke-width="2" />
			<circle
				cx="12"
				cy="12"
				r={radius}
				fill="none"
				stroke-width="2"
				stroke-linecap="round"
				stroke-dasharray={circumference}
				stroke-dashoffset={offset}
				class={remaining <= 5 ? 'stroke-warning' : 'stroke-brand'}
				style="transition: stroke-dashoffset 1s linear"
			/>
		</svg>
		<span class="font-mono text-[10px] tabular-nums" data-testid="totp-remaining">{remaining}</span>
	</span>
	<span class="sr-only">Sample code, {remaining} seconds remaining</span>
</div>
